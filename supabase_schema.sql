-- =====================================================================
-- TOOLZHUB - SUPABASE SCHEMA INITIALIZATION
-- Designed to support: User Onboarding, Reselling (Loggsplug sync),
-- automated Telegram alerts, and safe, index-optimized SEO structures.
-- =====================================================================

-- Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES TABLE (Linked with Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username VARCHAR(100) UNIQUE NOT NULL,
    full_name VARCHAR(150),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50),
    balance_ngn NUMERIC(12, 2) DEFAULT 0.00 NOT NULL,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Index user queries
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);
CREATE INDEX IF NOT EXISTS idx_profiles_phone ON public.profiles(phone);

-- 2. PRODUCTS TABLE (SEO optimized + Loggsplug original links)
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    loggsplug_id VARCHAR(100) UNIQUE, -- ID from wholesale source
    title TEXT NOT NULL,
    category VARCHAR(50) CHECK (category IN ('social', 'proxy', 'vpn', 'tutorials', 'bundles')) NOT NULL,
    seo_friendly_title VARCHAR(255) NOT NULL, -- Quells bad SEO keyword filters
    original_price NUMERIC(12, 2) NOT NULL, -- Raw price in NGN
    retail_price NUMERIC(12, 2) NOT NULL, -- Wholesaler price + 50% profit margin
    stock INT DEFAULT 0 NOT NULL,
    description TEXT,
    tags TEXT[],
    status VARCHAR(20) DEFAULT 'In stock' CHECK (status IN ('In stock', 'Out of stock')) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category);
CREATE INDEX IF NOT EXISTS idx_products_seo_title ON public.products(seo_friendly_title);

-- 3. ORDERS TABLE
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    buyer_email VARCHAR(255) NOT NULL,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    product_title TEXT NOT NULL,
    quantity INT DEFAULT 1 NOT NULL,
    unit_price NUMERIC(12, 2) NOT NULL,
    total_price NUMERIC(12, 2) NOT NULL,
    delivery_status VARCHAR(20) DEFAULT 'Pending' CHECK (delivery_status IN ('Completed', 'Pending', 'Failed')) NOT NULL,
    log_data TEXT[], -- Handled as text lines representing decrypted accounts logs/proxies
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_orders_user_id ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_buyer_email ON public.orders(buyer_email);

-- 4. PAYMENT HISTORY (Wallet top-ups)
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    gateway VARCHAR(50) NOT NULL, -- 'SprintPay', 'Bank Transfer', 'Card', 'USDT'
    amount NUMERIC(12, 2) NOT NULL,
    status VARCHAR(20) DEFAULT 'Pending' CHECK (status IN ('Success', 'Pending', 'Failed')) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_payments_user_id ON public.payments(user_id);

-- 5. CONFIGURATION TABLE (Telegram Webhook & Partner APIs)
CREATE TABLE IF NOT EXISTS public.toolzhub_config (
    id INT PRIMARY KEY DEFAULT 1, -- Single row configuration
    loggsplug_api_key TEXT,
    loggsplug_endpoint TEXT DEFAULT 'https://api.loggsplug.online/v1' NOT NULL,
    profit_margin_percent NUMERIC(5, 2) DEFAULT 50.00 NOT NULL,
    telegram_bot_token TEXT,
    telegram_chat_id VARCHAR(100),
    notify_sales BOOLEAN DEFAULT TRUE NOT NULL,
    notify_registrations BOOLEAN DEFAULT TRUE NOT NULL,
    notify_deposits BOOLEAN DEFAULT TRUE NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT single_row CHECK (id = 1)
);

-- =====================================================================
-- ROW LEVEL SECURITY (RLS) FOR SUPABASE PRIVACY & HIGH RIGIDITY
-- =====================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY; -- Read-only by public, write by Admin/Sync

-- Read Products (Open to public)
CREATE POLICY "Products are viewable by everyone" ON public.products
    FOR SELECT USING (true);

-- Profiles Policies
CREATE POLICY "Users can view their own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

-- Orders Policies
CREATE POLICY "Users can view their own orders" ON public.orders
    FOR SELECT USING (auth.uid() = user_id);

-- Payments Policies
CREATE POLICY "Users can view their own payment attempts" ON public.payments
    FOR SELECT USING (auth.uid() = user_id);

-- =====================================================================
-- TRIGGER FUNCTIONS FOR REAL-TIME DEPOSIT SYNC
-- =====================================================================

-- Automatically update wallet balance when payment is approved
CREATE OR REPLACE FUNCTION public.process_wallet_top_up()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'Success' AND OLD.status = 'Pending' THEN
        UPDATE public.profiles
        SET balance_ngn = balance_ngn + NEW.amount,
            updated_at = timezone('utc'::text, now())
        WHERE id = NEW.user_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER trg_wallet_top_up
    AFTER UPDATE OF status ON public.payments
    FOR EACH ROW
    WHEN (NEW.status = 'Success' AND OLD.status = 'Pending')
    EXECUTE FUNCTION public.process_wallet_top_up();

-- Profile auto-creation on Auth Sign Up (Professional Onboarding)
CREATE OR REPLACE FUNCTION public.handle_new_user_signup()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, username, full_name, email, phone, balance_ngn, avatar_url)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1)),
        NEW.raw_user_meta_data->>'full_name',
        NEW.email,
        NEW.phone,
        0.00,
        NEW.raw_user_meta_data->>'avatar_url'
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER trg_auto_profile_creation
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user_signup();
