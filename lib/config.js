// Application configuration for VEXA Invoice Landing
export const APP_CONFIG = {
  appName: 'VEXA Invoice',
  companyName: 'VEXA TECH',
  landingUrl: process.env.NEXT_PUBLIC_LANDING_URL || 'https://vexainvoice.vexatech.in',
  appUrl: process.env.NEXT_PUBLIC_APP_URL || 'https://app.vexainvoice.vexatech.in',
  
  // Direct authentication & registration links to the existing application
  routes: {
    signup: `${process.env.NEXT_PUBLIC_APP_URL || 'https://app.vexainvoice.vexatech.in'}/signup`,
    login: `${process.env.NEXT_PUBLIC_APP_URL || 'https://app.vexainvoice.vexatech.in'}/login`,
    pricing: '#pricing',
    features: '#features',
    solutions: '#solutions',
    howItWorks: '#how-it-works',
    onlineStore: '#online-store',
    faq: '#faq',
    contact: '#contact',
    privacy: '/privacy-policy',
    terms: '/terms-of-service',
    supportPolicy: '/support-policy',
    support: 'mailto:vexatech.connect@gmail.com',
    whatsapp: '#whatsapp-integration',
  },

  supportEmail: 'vexatech.connect@gmail.com',
  supportPhone: '+91 89460 29205',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '918946029205',
  whatsappUrl: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '918946029205'}?text=${encodeURIComponent('Hi VEXA TECH, I would like to learn more about VEXA Invoice.')}`,

  // Authoritative Pricing Plans matching VEXA Subscription Architecture
  plans: {
    basic: {
      name: 'VEXA Basic',
      badge: 'BASIC PLAN',
      statusBadge: 'STARTER',
      monthlyPrice: '₹199',
      annualPrice: '₹1,999',
      annualSavings: 'Save ₹389/yr vs monthly (₹2,388/yr)',
      description: 'Small shops and businesses starting digital billing.',
      features: [
        'GST Billing & Invoices',
        'Sales and POS Billing',
        'Products, Variants & Categories',
        'Basic Inventory Management',
        'Customer & Supplier Directory',
        'Basic Sales and Purchase Reports',
        'Barcode Support',
        'Single User Access'
      ],
      ctaText: 'Start Basic Plan',
      ctaHref: `${process.env.NEXT_PUBLIC_APP_URL || 'https://app.vexainvoice.vexatech.in'}/signup?plan=BASIC`,
      ctaAnnualHref: `${process.env.NEXT_PUBLIC_APP_URL || 'https://app.vexainvoice.vexatech.in'}/signup?plan=BASIC_ANNUAL`
    },
    standard: {
      name: 'VEXA Standard',
      badge: 'STANDARD PLAN',
      popularBadge: 'MOST POPULAR',
      monthlyPrice: '₹399',
      annualPrice: '₹3,999',
      annualSavings: 'Save ₹789/yr vs monthly (₹4,788/yr)',
      description: 'Growing retail and wholesale businesses.',
      features: [
        'Everything in Basic',
        'Advanced POS Billing',
        'GST & Tax Invoicing',
        'Complete Inventory & Stock Management',
        'Barcode & Automatic SKU Generation',
        'Customer Intelligence & CRM',
        'Customer Payments & Ledgers',
        'Supplier Payments & Ledgers',
        'Purchase Orders & Stock Inward',
        'Sales & Purchase Returns',
        'Quotations & Estimates',
        'Expense Management',
        'Advanced Reports & Analytics',
        'Employee Roles & Permissions',
        'WhatsApp Utility Notifications'
      ],
      ctaText: 'Start Standard Plan',
      ctaHref: `${process.env.NEXT_PUBLIC_APP_URL || 'https://app.vexainvoice.vexatech.in'}/signup?plan=STANDARD`,
      ctaAnnualHref: `${process.env.NEXT_PUBLIC_APP_URL || 'https://app.vexainvoice.vexatech.in'}/signup?plan=STANDARD_ANNUAL`
    },
    premium: {
      name: 'VEXA Premium',
      badge: 'PREMIUM PLAN',
      statusBadge: 'ONLINE STORE',
      monthlyPrice: '₹699',
      annualPrice: '₹6,999',
      annualSavings: 'Save ₹1,389/yr vs monthly (₹8,388/yr)',
      description: 'Businesses that need online customer engagement.',
      features: [
        'Everything in Standard',
        'Customer Self-Service Portal',
        'Customer Registration & Secure Login',
        'Customer Profile & Account Management',
        'Invoice History & PDF Downloads',
        'Payment History & Receipts',
        'Customer Ledger & Outstanding Dues',
        'Online Shop Storefront',
        'QR Code Shopping',
        'Customer Order Submission',
        'Customer Order Management',
        'WhatsApp Marketing Campaign Access (Prepaid Wallet / Pay & Use)'
      ],
      ctaText: 'Start Premium Plan',
      ctaHref: `${process.env.NEXT_PUBLIC_APP_URL || 'https://app.vexainvoice.vexatech.in'}/signup?plan=PREMIUM`,
      ctaAnnualHref: `${process.env.NEXT_PUBLIC_APP_URL || 'https://app.vexainvoice.vexatech.in'}/signup?plan=PREMIUM_ANNUAL`
    },
    lifetime: {
      name: 'VEXA Lifetime',
      badge: 'ALL-INCLUSIVE LIFETIME',
      ribbonBadge: 'BEST VALUE — LIFETIME',
      paymentLabel: 'ONE-TIME PAYMENT',
      price: '₹19,999',
      period: 'ONE-TIME PAYMENT',
      description: 'Businesses looking for long-term software ownership.',
      features: [
        'Everything in Premium',
        'Lifetime Software Entitlement',
        'Customer Self-Service Portal',
        'Online Shop & QR Shopping',
        'Customer Order Management',
        'Future eligible software updates',
        'Custom Business Domain Setup (Billed Separately)',
        'Server Hosting Setup (Billed Separately)',
        'Initial Domain & Hosting Setup Assistance',
        'Lifetime Support according to published terms'
      ],
      termsTitle: 'Important Hosting & Domain Terms:',
      termsText: 'Server hosting and custom domain are not included for free and are billed separately based on your selected server and domain pricing. Lifetime refers to the software licence only.',
      ctaText: 'Contact Sales'
    }
  }
};
