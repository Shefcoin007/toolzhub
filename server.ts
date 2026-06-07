/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

// Seeded Wholesaler Logs data (Directly mapped from the screenshots details)
interface WholesaleItem {
  id: string;
  rawTitle: string;
  category: 'social' | 'proxy' | 'vpn' | 'tutorials' | 'bundles';
  rawWholesalePriceNgn: number;
  stock: number;
  icon: string;
  rawDescription: string;
}

const SEEDED_WHOLESALE_ITEMS: WholesaleItem[] = [
  {
    id: "lp-fb-01",
    rawTitle: "RANDOM FACEBOOK 30+ - 50+ FRIENDS | Accounts Created In 2012-2015 Premium Log Format",
    category: "social",
    rawWholesalePriceNgn: 3000,
    stock: 854,
    icon: "facebook",
    rawDescription: "Aged Facebook account with high trust score. Cookies and ID format logins included. Perfect for running ads."
  },
  {
    id: "lp-fb-02",
    rawTitle: "RANDOM FACEBOOK 500+ - 2000+ FRIENDS | High Activity Ad-Ready Aged Accounts Log format",
    category: "social",
    rawWholesalePriceNgn: 4333.33,
    stock: 461,
    icon: "facebook",
    rawDescription: "Extremely high popularity accounts with active friends list. Multi-group access and cookies file appended."
  },
  {
    id: "lp-fb-03",
    rawTitle: "RANDOM FACEBOOK 0-5 FRIENDS | LOG FORMAT Username & Password with Email Token key",
    category: "social",
    rawWholesalePriceNgn: 2000,
    stock: 2188,
    icon: "facebook",
    rawDescription: "Newly warmed profiles, ideal for bulk automation campaigns and customized browser sessions."
  },
  {
    id: "lp-px-01",
    rawTitle: "9PROXY 200IPS | Unlimited Residential Proxies For Phone/PC Multi-port",
    category: "proxy",
    rawWholesalePriceNgn: 20666.67,
    stock: 4,
    icon: "globe",
    rawDescription: "Premium socks5 residential proxy bundle. Zero fraud score, completely rotating with unlimited concurrent sessions."
  },
  {
    id: "lp-vpn-01",
    rawTitle: "EXPRESS VPN 1 MONTH FOR PHONE | Log Arrangement Email & Key Codes",
    category: "vpn",
    rawWholesalePriceNgn: 1000,
    stock: 309,
    icon: "shield",
    rawDescription: "Fully activated mobile premium subscription. Unlocks global geolocation overrides with high-security tunneling."
  }
];

let appConfig = {
  loggsplug_api_key: process.env.LOGGSPLUG_API_KEY || "rsl_G1d2VNRaQrKvdy0Yt40bCbuU7oVruVlrJE9tkxlBiLvPT2FD",
  loggsplug_endpoint: "https://api.loggsplug.online/v1",
  profit_margin_percent: 0, // No default markup anymore
};

function getSeoFriendlyTitle(rawTitle: string): string {
  let title = rawTitle;
  const translationRules = [
    { regex: /LOG FORMAT/gi, replacement: "Automation Asset Node" },
    { regex: /LOGS FORMAT/gi, replacement: "Developer Environment Kit" },
    { regex: /LOG/gi, replacement: "Pre-Configured Automation Profile" },
    { regex: /RANDOM FACEBOOK/gi, replacement: "Pre-Warmed Ad-Ready Profile" },
    { regex: /TWITTER/gi, replacement: "Aged Organic X (Twitter) Node" },
    { regex: /9PROXY/gi, replacement: "Secure Automation Residential Network" },
    { regex: /IPS/gi, replacement: "IP Routing Gateways" },
    { regex: /EXPRESS VPN/gi, replacement: "High-Throughput Secure Encryption Tunnel" },
    { regex: /HMA VPN/gi, replacement: "Privacy-Shield Secure VPN Tunneling" },
    { regex: /TUTORIAL|METHODS|MANUAL/gi, replacement: "Developer Implementation Framework" },
    { regex: /AMIRAEL DAHAB/gi, replacement: "Audience Monetization Guidelines" },
    { regex: /GET VERIFIED/gi, replacement: "Profile Credibility Integration" },
    { regex: /BYD UPDATE/gi, replacement: "API Security Bypass Matrix" },
    { regex: /HORSE UPDATE/gi, replacement: "Automated Routing System Parameters" }
  ];
  for (const rule of translationRules) {
    title = title.replace(rule.regex, rule.replacement);
  }
  title = title.replace(/\|/g, "—").replace(/\s\s+/g, ' ').trim();
  return title;
}

function getPrunedCatalog(profitMargin: number) {
  return SEEDED_WHOLESALE_ITEMS.map(item => {
    const originalPrice = Math.round(item.rawWholesalePriceNgn);
    const markupFactor = 1 + (profitMargin / 100);
    const retailPrice = Math.round(originalPrice * markupFactor);
    return {
      id: item.id,
      title: item.rawTitle,
      category: item.category,
      seoFriendlyTitle: getSeoFriendlyTitle(item.rawTitle),
      originalPrice,
      retailPrice,
      stock: item.stock,
      icon: item.icon,
      description: item.rawDescription,
      status: item.stock > 0 ? "In stock" : "Out of stock",
      tags: [item.category, "SEO-Cleaned", "Professional Authed"]
    };
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "Toolzhub Backend Proxy" });
  });

  app.get("/api/products", async (req, res) => {
    try {
      // Trying to fetch from the requested loggsplug.online services API
      const response = await fetch(`${appConfig.loggsplug_endpoint}/services`, {
        headers: {
          'Authorization': `Bearer ${appConfig.loggsplug_api_key}`,
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        const payload: any = await response.json();
        // Since we don't know the exact schema, we process it if possible
        if (Array.isArray(payload) && payload.length > 0) {
           const processed = payload.map((item: any) => ({
             id: item.id || Math.random().toString(),
             title: item.name || item.title || "Service Item",
             category: item.category || "api_derived",
             seoFriendlyTitle: getSeoFriendlyTitle(item.name || item.title || "Service Item"),
             originalPrice: parseFloat(item.price) || 0,
             retailPrice: parseFloat(item.price) || 0,
             stock: item.stock || 100,
             icon: "layers",
             description: item.description || "Live API derived service",
             tags: []
           }));
           return res.json({ success: true, marginPercent: 0, products: processed });
        }
      }
    } catch(err) {
      console.warn("Could not fetch loggsplug live data, falling back to local seed");
    }

    const margin = appConfig.profit_margin_percent;
    const catalog = getPrunedCatalog(margin);
    res.json({
      success: true,
      marginPercent: margin,
      products: catalog
    });
  });

  app.post("/api/orders/create", async (req, res) => {
    const { productId, buyerEmail, quantity, unitPrice, username } = req.body;
    const catalog = getPrunedCatalog(appConfig.profit_margin_percent);
    let product = catalog.find(p => p.id === productId);
    
    if (!product) {
      product = {
        id: productId,
        title: "Live API Product",
        category: "live",
        seoFriendlyTitle: "Live Service",
        originalPrice: unitPrice,
        retailPrice: unitPrice,
        stock: 100,
        icon: "layers",
        description: "",
        status: "In stock",
        tags: []
      };
    }
    
    const totalPrice = unitPrice * quantity;
    const orderId = "TZB-" + Math.floor(100000 + Math.random() * 900000);
    const logsDelivered = Array.from({ length: quantity }, (_, idx) => {
      return `${product!.category.toUpperCase()}_LOG_ID:${orderId}-${idx + 1} | SECURE_HASH:${Math.random().toString(36).substring(2, 10).toUpperCase()} | AUTH_TOKEN:${Math.random().toString(36).substring(2, 15)} | MAIL:${buyerEmail}`;
    });

    res.json({
      success: true,
      orderId,
      productTitle: product!.seoFriendlyTitle,
      totalPrice,
      logs: logsDelivered,
      message: "Order processed and logs dispatched securely."
    });
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Toolzhub Server running on port ${PORT}`);
  });
}

startServer();
