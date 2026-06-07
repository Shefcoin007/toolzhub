/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  title: string;
  category: 'social' | 'proxy' | 'vpn' | 'tutorials' | 'bundles';
  seoFriendlyTitle: string; // Used to quell bad SEO
  originalPrice: number;    // From Loggsplug
  retailPrice: number;      // Original + 50% profit margin
  stock: number;
  icon: string;
  description: string;
  tags: string[];
  status: 'In stock' | 'Out of stock';
}

export interface Order {
  id: string;
  productId: string;
  productTitle: string;
  buyerEmail: string;
  purchaseDate: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  deliveryStatus: 'Completed' | 'Pending' | 'Failed';
  logData?: string[]; // The actual account logs or item keys delivered
}

export interface UserProfile {
  id: string;
  email: string;
  phone: string;
  username: string;
  fullName: string;
  balanceNgn: number;
  onboardingStep: 'email' | 'phone' | 'google' | 'completed';
  joinedAt: string;
}

export interface PaymentGateways {
  id: string;
  name: string;
  logo: string;
  isActive: boolean;
}

export interface PaymentHistory {
  date: string;
  type: string;
  amount: number;
  status: 'Success' | 'Pending' | 'Failed';
}

export interface LoggsplugConfig {
  apiKey: string;
  endpointUrl: string;
  syncStatus: 'idle' | 'syncing' | 'synced' | 'failed';
  lastSyncedAt: string;
  profitMargin: number; // e.g. 50%
}

export interface TelegramBotConfig {
  botToken: string;
  chatId: string;
  notificationsEnabled: {
    sales: boolean;
    registrations: boolean;
    deposits: boolean;
    support: boolean;
  };
}
