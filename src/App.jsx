import React, { useState, useEffect } from 'react';
import {
  ArrowRight, CheckCircle2, XCircle, Menu, X, ChevronDown,
  Users, FolderKanban, ShieldCheck, BarChart3, Zap,
  Bot, Mail, Calendar, MessageSquare, CreditCard, GitBranch, Video,
  Workflow, Building2, GraduationCap, HeartPulse, Landmark, Megaphone,
  Code2, Cpu, Palette, Star, ArrowUp, Check, Phone, MapPin,
  FileText, Layers, TrendingUp, DollarSign, ExternalLink, MessageCircle,
  ShoppingBag, Home, Plane, Scale, Truck
} from 'lucide-react';

// International format without '+' or spaces (replace with your official WhatsApp Business number)
const WHATSAPP_BUSINESS_NUMBER = '919800000000';
const CURRENCY_STORAGE_KEY = 'agencyos_currency';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CURRENCY_OPTIONS = [
  { code: 'USD', label: 'USD ($)', fullName: 'United States Dollar', taxNote: 'Excl. applicable local tax', seatMonthly: 9 },
  { code: 'INR', label: 'INR (₹)', fullName: 'Indian Rupee', taxNote: 'Excl. 18% GST', seatMonthly: 749 },
  { code: 'AED', label: 'AED (د.إ)', fullName: 'UAE Dirham', taxNote: 'Excl. 5% UAE VAT', seatMonthly: 33 },
];

const TRUSTED_COMPANIES = [
  'J.K.D. Enterprises',
  'Equitysoft Technologies',
  'Fittingo Hardware',
  'Greenvia Organics',
  'Hexalyn Systems',
  'Swift Retail',
  'Cloudpeak Technologies',
];

const PROOF_METRICS = [
  { label: 'Growing Agencies & Teams', value: '2,400+', sub: 'Across 18 countries' },
  { label: 'Client Retention Rate', value: '98.4%', sub: 'Verified workspace avg.' },
  { label: 'Pipeline Managed', value: '$420M+', sub: 'Tracked & closed' },
  { label: 'Hours Saved Weekly', value: '14.5 hrs', sub: 'Per operations manager' },
];

const INDUSTRIES_AND_AGENCIES = [
  {
    id: 'marketing',
    label: 'Marketing Agencies',
    icon: Megaphone,
    headline: 'Scale retainers without drowning in spreadsheets',
    points: [
      'Automated lead capture from Meta, Google & LinkedIn ads',
      'Client-facing campaign reporting & approval portals',
      'Recurring retainer billing & scope-creep alerts',
    ],
  },
  {
    id: 'software',
    label: 'Software Agencies',
    icon: Code2,
    headline: 'Connect sales handoffs directly to sprint delivery',
    points: [
      'GitHub & Jira sync inside every client project',
      'Milestone-based invoicing with Razorpay & Stripe',
      'Real-time developer utilization & margin tracking',
    ],
  },
  {
    id: 'ai',
    label: 'AI Automation Agencies',
    icon: Cpu,
    headline: 'Productize your AI workflows with built-in CRM intelligence',
    points: [
      'Zapier, Make & webhook triggers for every pipeline stage',
      'AI-powered lead scoring & automated discovery summaries',
      'White-label client portals for ROI & automation logs',
    ],
  },
  {
    id: 'creative',
    label: 'Creative & Branding',
    icon: Palette,
    headline: 'Streamline creative reviews, assets, and client sign-offs',
    points: [
      'Centralized asset feedback & versioned deliverables',
      'Visual Kanban boards tailored for design sprints',
      'Automated deposit & final-delivery payment gates',
    ],
  },
  {
    id: 'education',
    label: 'Education & EdTech',
    icon: GraduationCap,
    headline: 'Manage institutional partnerships & student pipelines',
    points: [
      'Multi-campus admissions & B2B EdTech deal tracking',
      'Automated counseling follow-ups via WhatsApp & Email',
      'Cohort delivery & faculty task coordination',
    ],
  },
  {
    id: 'healthcare',
    label: 'Healthcare & Clinics',
    icon: HeartPulse,
    headline: 'Coordinate healthcare marketing, vendors & compliance',
    points: [
      'Structured patient/clinic onboarding workflows',
      'Role-based access controls & audit-ready activity logs',
      'Automated appointment & vendor SLA reminders',
    ],
  },
  {
    id: 'fintech',
    label: 'FinTech & Consulting',
    icon: Landmark,
    headline: 'High-trust deal rooms for financial & advisory teams',
    points: [
      'Multi-stage enterprise compliance & KYC checklists',
      'Encrypted client document portals & e-sign tracking',
      'Accurate revenue forecasting & partner commission splits',
    ],
  },
  {
    id: 'ecommerce',
    label: 'E-Commerce & D2C',
    icon: ShoppingBag,
    headline: 'Convert store inquiries into high-LTV retention accounts',
    points: [
      'Shopify & WooCommerce order context synced inside WhatsApp threads',
      'Automated abandoned-cart, COD & VIP restock follow-up flows',
      'Multi-currency campaign attribution across Meta, Google & marketplaces',
    ],
  },
  {
    id: 'realestate',
    label: 'Real Estate & PropTech',
    icon: Home,
    headline: 'Qualify property buyers and automate site-visit scheduling',
    points: [
      'Instant WhatsApp lead routing to area brokers & property advisors',
      'Automated brochure sharing, viewing reminders & KYC document collection',
      'Developer unit inventory, booking milestones & commission tracking',
    ],
  },
  {
    id: 'hospitality',
    label: 'Travel & Hospitality',
    icon: Plane,
    headline: 'Turn booking inquiries into seamless, repeat guest journeys',
    points: [
      'Centralized itinerary approvals & WhatsApp concierge updates',
      'Seasonal package pipelines with instant payment links (USD, INR, AED)',
      'Vendor & partner coordination across hotels, tours & transfers',
    ],
  },
  {
    id: 'legal',
    label: 'Legal & Accounting',
    icon: Scale,
    headline: 'Organize client retainers, filings, and compliance deadlines',
    points: [
      'Secure client document requests & automated deadline nudges',
      'Matter-based task boards with billable hour & retainer tracking',
      'Audit-ready communication logs & automated engagement letters',
    ],
  },
  {
    id: 'logistics',
    label: 'Logistics & Supply Chain',
    icon: Truck,
    headline: 'Coordinate B2B freight quotes, onboarding & SLA updates',
    points: [
      'Automated RFQ intake and multi-lane quote comparison pipelines',
      'Real-time shipment milestone alerts shared via client portals',
      'Carrier vendor tracking, customs checklists & multi-currency billing',
    ],
  },
];

const BENTO_FEATURES = [
  {
    title: 'Smart CRM & Lead Management',
    desc: 'Capture, enrich, and score every inbound lead automatically. Never let a warm prospect go cold.',
    icon: Users,
    span: 'md:col-span-2',
    badge: 'Core CRM',
  },
  {
    title: 'Visual Sales Pipeline',
    desc: 'Drag-and-drop deal stages with weighted revenue forecasting and automated follow-up nudges.',
    icon: TrendingUp,
    span: 'md:col-span-1',
    badge: 'Pipeline',
  },
  {
    title: 'Project & Task Management',
    desc: 'Turn closed deals into structured project boards with dependencies, time tracking, and sprints.',
    icon: FolderKanban,
    span: 'md:col-span-1',
    badge: 'Delivery',
  },
  {
    title: 'White-Label Client Portal',
    desc: 'Give clients a sleek, branded portal for deliverables, approvals, invoices, and live progress.',
    icon: ShieldCheck,
    span: 'md:col-span-2',
    badge: 'Client Experience',
  },
  {
    title: 'Workflow Automation',
    desc: 'Trigger Slack & WhatsApp alerts, onboarding emails, and task templates the instant a deal moves stages.',
    icon: Workflow,
    span: 'md:col-span-1',
    badge: 'Automation',
  },
  {
    title: 'Multi-Currency Invoicing',
    desc: 'Generate tax-ready invoices in USD, INR, or AED, track retainers, and accept Stripe & Razorpay.',
    icon: CreditCard,
    span: 'md:col-span-1',
    badge: 'Finance',
  },
  {
    title: 'AI Agency Copilot',
    desc: 'Draft proposals, summarize client calls, and surface at-risk projects before deadlines slip.',
    icon: Bot,
    span: 'md:col-span-1',
    badge: 'Intelligence',
  },
];

const INTEGRATIONS = [
  { name: 'WhatsApp Business', icon: MessageCircle },
  { name: 'Gmail', icon: Mail },
  { name: 'Google Calendar', icon: Calendar },
  { name: 'Slack', icon: MessageSquare },
  { name: 'Google Drive', icon: Layers },
  { name: 'Razorpay', icon: CreditCard },
  { name: 'Stripe', icon: DollarSign },
  { name: 'GitHub', icon: GitBranch },
  { name: 'Zoom', icon: Video },
  { name: 'Zapier & Make', icon: Zap },
];

const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For boutique studios & solo founders',
    usdMonthly: 29,
    inrMonthly: 2499,
    aedMonthly: 109,
    popular: false,
    features: [
      'Up to 5 team members included',
      '1,500 active CRM contacts',
      'Visual sales pipeline & tasks',
      'Client portal (up to 10 clients)',
      'Stripe & Razorpay invoicing',
      'Email & WhatsApp templates',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    tagline: 'For growing agencies scaling delivery',
    usdMonthly: 79,
    inrMonthly: 6499,
    aedMonthly: 289,
    popular: true,
    features: [
      'Up to 25 team members included',
      'Unlimited CRM contacts & pipelines',
      'White-label custom domain portal',
      'AI Copilot (emails, summaries, scoring)',
      'Workflow automation (5,000 runs/mo)',
      'Multi-currency (USD, INR & AED) finance',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'For multi-office agencies & consulting firms',
    usdMonthly: 199,
    inrMonthly: 16499,
    aedMonthly: 729,
    popular: false,
    features: [
      'Unlimited team members & workspaces',
      'Dedicated AI model & custom automations',
      'Advanced profitability & margin analytics',
      'SSO, audit logs & custom SLA (99.95%)',
      'Dedicated onboarding & migration engineer',
      'Custom API & webhook priority access',
    ],
  },
];

const FAQS = [
  {
    q: 'What is AgencyOS?',
    a: 'AgencyOS is an all-in-one, AI-powered CRM and operations platform built specifically for agencies and service businesses—unifying lead management, sales pipelines, project delivery, client portals, and multi-currency invoicing in one workspace.',
  },
  {
    q: 'Who is it designed for?',
    a: 'It is built for digital marketing agencies, software & AI automation studios, creative agencies, consulting firms, and fast-growing B2B teams across Education, Healthcare, and FinTech.',
  },
  {
    q: 'Can multiple team members collaborate?',
    a: 'Yes. You can invite account managers, developers, designers, and finance leads with granular role-based permissions, internal @mentions, and real-time task handoffs.',
  },
  {
    q: 'Does it support client portals?',
    a: 'Yes! Every client gets a clean, white-labeled portal where they can view project milestones, approve deliverables, download files, and pay invoices without needing to learn complex internal tools.',
  },
  {
    q: 'Does it support USD, INR, and AED billing?',
    a: 'Yes. AgencyOS natively supports pricing, invoicing, and tax formatting for United States Dollar (USD), Indian Rupee (INR), and UAE Dirham (AED) across Stripe, Razorpay, and bank transfers.',
  },
  {
    q: 'Is it suitable for small agencies?',
    a: 'Absolutely. Our Starter plan is priced for 1–5 person agencies so you can start organized from day one and scale seamlessly without migrating tools later.',
  },
];

const LEGAL_CONTENT = {
  'Terms and Conditions': 'By accessing AgencyOS, you agree to use the platform in compliance with applicable laws and maintain the confidentiality of your workspace credentials.',
  'Privacy Policy': 'AgencyOS encrypts all customer data at rest (AES-256) and in transit (TLS 1.3). We never sell or share your agency or client data with third-party data brokers.',
  'Terms of Service': 'Subscriptions renew monthly or annually based on your selected plan. You retain 100% ownership of all CRM, project, and client data exported at any time.',
  'Refund & Cancellation': 'You may cancel your subscription anytime from workspace settings. Annual plans include a 14-day full refund guarantee from the initial purchase date.',
  'Service Level Agreement': 'Professional and Enterprise workspaces are backed by a 99.9%–99.95% uptime SLA with 24/7 incident monitoring and priority support.',
  'Data Processing Agreement': 'AgencyOS acts as a Data Processor for your workspace data and provides GDPR-compliant DPAs for all B2B and international agency customers.',
};

function getInitialCurrency() {
  try {
    const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (saved === 'USD' || saved === 'INR' || saved === 'AED') {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return 'USD';
}

function formatCurrencyAmount(amount, currencyCode) {
  if (currencyCode === 'INR') {
    return `₹${amount.toLocaleString('en-IN')}`;
  }
  if (currencyCode === 'AED') {
    return `AED ${amount.toLocaleString('en-US')}`;
  }
  return `$${amount.toLocaleString('en-US')}`;
}

function validateLeadFields(fields) {
  const name = fields.name.trim();
  const email = fields.email.trim();
  const company = fields.company.trim();

  return {
    name: !name
      ? 'Full Name is required.'
      : name.length < 2
        ? 'Full Name must be at least 2 characters.'
        : '',
    email: !email
      ? 'Work Email is required.'
      : !EMAIL_REGEX.test(email)
        ? 'Please enter a valid work email address (e.g., rahul@acme.com).'
        : '',
    company: !company
      ? 'Company / Organization Name is required.'
      : company.length < 2
        ? 'Company Name must be at least 2 characters.'
        : '',
  };
}

function buildWhatsAppUrl({ name, email, company }) {
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanCompany = company.trim();
  const message = `Hey I'm ${cleanName}, ${cleanEmail} from ${cleanCompany}, I just came through your website.`;
  return `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(message)}`;
}

function CurrencySelector({ currency, onChange, compact = false }) {
  return (
    <div
      role="group"
      aria-label="Select currency"
      className={`inline-flex items-center rounded-lg border border-[#E9EDEF] bg-[#F7F8FA] p-1 ${
        compact ? 'text-xs' : 'text-xs sm:text-sm'
      }`}
    >
      {CURRENCY_OPTIONS.map((opt) => {
        const active = currency === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => onChange(opt.code)}
            title={opt.fullName}
            aria-pressed={active}
            className={`rounded-md font-semibold transition ${
              compact ? 'px-2.5 py-1' : 'px-3 py-1.5'
            } ${
              active
                ? 'bg-[#FFFFFF] text-[#075E54] shadow-card ring-1 ring-[#E9EDEF]'
                : 'text-[#54656F] hover:text-[#111B21]'
            }`}
          >
            {compact ? opt.code : opt.label}
          </button>
        );
      })}
    </div>
  );
}

function WhatsAppLeadForm({ idPrefix, variant = 'modal' }) {
  const [values, setValues] = useState({ name: '', email: '', company: '' });
  const [touched, setTouched] = useState({ name: false, email: false, company: false });
  const [submittedOnce, setSubmittedOnce] = useState(false);
  const [redirectUrl, setRedirectUrl] = useState('');

  const errors = validateLeadFields(values);
  const isFormValid = !errors.name && !errors.email && !errors.company;

  const handleFieldChange = (field, nextValue) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
  };

  const handleFieldBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedOnce(true);
    setTouched({ name: true, email: true, company: true });

    if (!isFormValid) {
      return;
    }

    const url = buildWhatsAppUrl(values);
    setRedirectUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (redirectUrl) {
    return (
      <div className="rounded-xl border border-[#E9EDEF] bg-[#F7F8FA] p-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E7F8EE] text-[#075E54]">
          <MessageCircle className="h-6 w-6" />
        </div>
        <h4 className="mt-3 text-base font-bold text-[#111B21]">
          Redirecting you to WhatsApp Business...
        </h4>
        <p className="mt-1.5 text-xs leading-relaxed text-[#54656F]">
          Your inquiry from <span className="font-semibold text-[#111B21]">{values.company.trim()}</span> is ready to send.
          If a new tab did not open automatically, click the button below.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <a
            href={redirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-[#111B21] transition hover:bg-[#1EBE5D]"
          >
            Open WhatsApp Business <ExternalLink className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setRedirectUrl('')}
            className="text-xs font-medium text-[#54656F] underline underline-offset-2 hover:text-[#111B21]"
          >
            Edit organization details
          </button>
        </div>
      </div>
    );
  }

  const inputBaseClass = (hasError) =>
    `mt-1 w-full rounded-xl border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111B21] placeholder-[#54656F]/70 transition focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-[#D93025] focus:border-[#D93025] focus:ring-[#D93025]/15'
        : 'border-[#E9EDEF] focus:border-[#128C7E] focus:ring-[#25D366]/20'
    }`;

  const showNameError = (touched.name || submittedOnce) && Boolean(errors.name);
  const showEmailError = (touched.email || submittedOnce) && Boolean(errors.email);
  const showCompanyError = (touched.company || submittedOnce) && Boolean(errors.company);

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={variant === 'card' ? 'space-y-4 rounded-2xl border border-[#E9EDEF] bg-[#FFFFFF] p-6 shadow-card' : 'space-y-4'}
    >
      <div>
        <label htmlFor={`${idPrefix}-name`} className="block text-xs font-semibold text-[#111B21]">
          Full Name <span className="text-[#D93025]">*</span>
        </label>
        <input
          id={`${idPrefix}-name`}
          type="text"
          required
          placeholder="Rahul Sharma"
          value={values.name}
          onChange={(e) => handleFieldChange('name', e.target.value)}
          onBlur={() => handleFieldBlur('name')}
          aria-invalid={showNameError}
          aria-describedby={showNameError ? `${idPrefix}-name-error` : undefined}
          className={inputBaseClass(showNameError)}
        />
        {showNameError && (
          <p id={`${idPrefix}-name-error`} role="alert" className="mt-1 text-xs font-medium text-[#D93025]">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${idPrefix}-email`} className="block text-xs font-semibold text-[#111B21]">
          Work Email <span className="text-[#D93025]">*</span>
        </label>
        <input
          id={`${idPrefix}-email`}
          type="email"
          required
          placeholder="rahul@acme.com"
          value={values.email}
          onChange={(e) => handleFieldChange('email', e.target.value)}
          onBlur={() => handleFieldBlur('email')}
          aria-invalid={showEmailError}
          aria-describedby={showEmailError ? `${idPrefix}-email-error` : undefined}
          className={inputBaseClass(showEmailError)}
        />
        {showEmailError && (
          <p id={`${idPrefix}-email-error`} role="alert" className="mt-1 text-xs font-medium text-[#D93025]">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${idPrefix}-company`} className="block text-xs font-semibold text-[#111B21]">
          Company / Organization Name <span className="text-[#D93025]">*</span>
        </label>
        <input
          id={`${idPrefix}-company`}
          type="text"
          required
          placeholder="Acme Corp"
          value={values.company}
          onChange={(e) => handleFieldChange('company', e.target.value)}
          onBlur={() => handleFieldBlur('company')}
          aria-invalid={showCompanyError}
          aria-describedby={showCompanyError ? `${idPrefix}-company-error` : undefined}
          className={inputBaseClass(showCompanyError)}
        />
        {showCompanyError && (
          <p id={`${idPrefix}-company-error`} role="alert" className="mt-1 text-xs font-medium text-[#D93025]">
            {errors.company}
          </p>
        )}
      </div>

      <button
        type="submit"
        className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
          isFormValid
            ? 'bg-[#25D366] text-[#111B21] hover:bg-[#1EBE5D]'
            : 'bg-[#25D366]/80 text-[#111B21] hover:bg-[#25D366]'
        }`}
      >
        <MessageCircle className="h-4 w-4" />
        Chat on WhatsApp Business
      </button>

      <p className="text-center text-[11px] text-[#54656F]">
        {submittedOnce && !isFormValid
          ? 'Please complete all required fields above to continue to WhatsApp Business.'
          : 'Opens a pre-filled inquiry directly in WhatsApp Business.'}
      </p>
    </form>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroTab, setHeroTab] = useState('pipeline');
  const [showcaseTab, setShowcaseTab] = useState('dashboard');
  const [activeIndustry, setActiveIndustry] = useState('marketing');
  const [currency, setCurrency] = useState(getInitialCurrency);
  const [billingCycle, setBillingCycle] = useState('annual');
  const [selectedPlanId, setSelectedPlanId] = useState('professional');
  const [openFaq, setOpenFaq] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [demoModal, setDemoModal] = useState(false);
  const [legalModal, setLegalModal] = useState(null);
  const [selectedInsight, setSelectedInsight] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // Ignore storage access restrictions
    }
  }, [currency]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDemoModal(false);
        setLegalModal(null);
        setSelectedInsight(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentIndustry = INDUSTRIES_AND_AGENCIES.find((i) => i.id === activeIndustry);
  const activeCurrencyMeta = CURRENCY_OPTIONS.find((c) => c.code === currency) || CURRENCY_OPTIONS[0];
  const selectedPlan = PRICING_PLANS.find((p) => p.id === selectedPlanId) || PRICING_PLANS[1];

  const getPlanBaseMonthly = (plan) => {
    if (currency === 'INR') return plan.inrMonthly;
    if (currency === 'AED') return plan.aedMonthly;
    return plan.usdMonthly;
  };

  const getPlanEffectiveMonthly = (plan) => {
    const base = getPlanBaseMonthly(plan);
    return billingCycle === 'annual' ? Math.round(base * 0.8) : base;
  };

  const getAnnualSavings = (plan) => {
    const base = getPlanBaseMonthly(plan);
    const discounted = getPlanEffectiveMonthly(plan);
    return (base - discounted) * 12;
  };

  const seatAddonRate =
    billingCycle === 'annual'
      ? Math.round(activeCurrencyMeta.seatMonthly * 0.8)
      : activeCurrencyMeta.seatMonthly;

  const heroMrrDisplay =
    currency === 'INR'
      ? formatCurrencyAmount(7050000, 'INR')
      : currency === 'AED'
        ? formatCurrencyAmount(309000, 'AED')
        : formatCurrencyAmount(84200, 'USD');

  const showcaseInvoicesDisplay =
    currency === 'INR'
      ? formatCurrencyAmount(1420000, 'INR')
      : currency === 'AED'
        ? formatCurrencyAmount(62400, 'AED')
        : formatCurrencyAmount(17000, 'USD');

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111B21] font-sans selection:bg-[#25D366]/25 selection:text-[#075E54]">
      {/* 01. STICKY NAVIGATION BAR */}
      <header className="sticky top-0 z-50 border-b border-[#E9EDEF] bg-[#FFFFFF]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#075E54] text-[#FFFFFF]">
              <MessageCircle className="h-5 w-5 text-[#25D366]" />
            </div>
            <span className="font-display text-xl font-extrabold tracking-tight text-[#111B21]">
              Agency<span className="text-[#128C7E]">OS</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#54656F] lg:flex">
            <a href="#features" className="transition hover:text-[#111B21]">Features</a>
            <a href="#solutions" className="transition hover:text-[#111B21]">Solutions</a>
            <a href="#pricing" className="transition hover:text-[#111B21]">Pricing</a>
            <a href="#insights" className="transition hover:text-[#111B21]">Resources</a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <CurrencySelector currency={currency} onChange={setCurrency} compact />
            <button
              type="button"
              onClick={() => setDemoModal(true)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#54656F] transition hover:bg-[#F7F8FA] hover:text-[#111B21]"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setDemoModal(true)}
              className="rounded-xl bg-[#25D366] px-4 py-2 text-sm font-semibold text-[#111B21] transition hover:bg-[#1EBE5D]"
            >
              Book a Demo
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg border border-[#E9EDEF] p-2 text-[#54656F] hover:bg-[#F7F8FA] md:hidden"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E9EDEF] bg-[#FFFFFF] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-[#54656F]">
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#111B21]">Features</a>
              <a href="#solutions" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#111B21]">Solutions</a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#111B21]">Pricing</a>
              <a href="#insights" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#111B21]">Resources</a>
              <div className="pt-1">
                <p className="mb-1.5 text-xs font-semibold text-[#111B21]">Currency</p>
                <CurrencySelector currency={currency} onChange={setCurrency} compact />
              </div>
              <button
                type="button"
                onClick={() => { setMobileMenuOpen(false); setDemoModal(true); }}
                className="mt-2 w-full rounded-xl bg-[#25D366] py-2.5 font-semibold text-[#111B21] transition hover:bg-[#1EBE5D]"
              >
                Book a Demo
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* 02. HERO SECTION */}
        <section id="top" className="bg-[#FFFFFF] pt-14 pb-20 lg:pt-20 lg:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E9EDEF] bg-[#F0F2F5] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#075E54]">
                <span className="h-2 w-2 rounded-full bg-[#25D366]" />
                Agency Operating System · Built for Client Ops
              </div>
              <h1 className="text-4xl font-extrabold sm:text-6xl">
                Run Your Agency.{' '}
                <span className="text-[#075E54]">Not Your Chaos.</span>
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#54656F]">
                Stop stitching together 7 disconnected tools for leads, projects, client portals, and invoices.
                AgencyOS unifies your entire agency lifecycle—from first lead to final retainer—in one dependable workspace.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setDemoModal(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-7 py-3.5 text-base font-semibold text-[#111B21] transition hover:scale-[1.01] hover:bg-[#1EBE5D] sm:w-auto"
                >
                  Book a Demo <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#showcase"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E9EDEF] bg-[#FFFFFF] px-7 py-3.5 text-base font-semibold text-[#111B21] transition hover:border-[#128C7E] hover:bg-[#F7F8FA] sm:w-auto"
                >
                  Explore Platform
                </a>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#54656F]">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-[#128C7E]" /> 14-day free trial</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-[#128C7E]" /> USD, INR &amp; AED billing</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-[#128C7E]" /> Direct WhatsApp onboarding</span>
              </div>
            </div>

            {/* Interactive Hero Workspace Mockup */}
            <div className="mt-12 rounded-2xl border border-[#E9EDEF] bg-[#F7F8FA] p-3 shadow-card sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E9EDEF] bg-[#FFFFFF] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E9EDEF]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E9EDEF]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#25D366]" />
                  <span className="ml-2 text-xs font-medium text-[#54656F]">app.agencyos.io / workspace</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'pipeline', label: 'Live Pipeline' },
                    { id: 'delivery', label: 'Active Sprints' },
                    { id: 'ai', label: 'AI Copilot' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setHeroTab(t.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        heroTab === t.id
                          ? 'bg-[#075E54] text-[#FFFFFF]'
                          : 'bg-[#F0F2F5] text-[#54656F] hover:text-[#111B21]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-4">
                <div className="rounded-xl border border-[#E9EDEF] bg-[#FFFFFF] p-4 shadow-card">
                  <p className="text-xs font-medium text-[#54656F]">Monthly Recurring</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums text-[#111B21]">{heroMrrDisplay}</p>
                  <span className="mt-1 inline-block text-xs font-semibold text-[#128C7E]">+22.4% vs last mo</span>
                </div>
                <div className="rounded-xl border border-[#E9EDEF] bg-[#FFFFFF] p-4 shadow-card">
                  <p className="text-xs font-medium text-[#54656F]">Qualified Leads</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums text-[#111B21]">48 Active</p>
                  <span className="mt-1 inline-block text-xs font-semibold text-[#075E54]">AI Score: 89/100</span>
                </div>
                <div className="rounded-xl border border-[#E9EDEF] bg-[#FFFFFF] p-4 shadow-card">
                  <p className="text-xs font-medium text-[#54656F]">On-Time Delivery</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums text-[#111B21]">96.8%</p>
                  <span className="mt-1 inline-block text-xs font-medium text-[#54656F]">14 client portals live</span>
                </div>
                <div className="rounded-xl border border-[#E9EDEF] bg-[#FFFFFF] p-4 shadow-card">
                  <p className="text-xs font-medium text-[#54656F]">Net Agency Margin</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums text-[#111B21]">41.2%</p>
                  <span className="mt-1 inline-block text-xs font-semibold text-[#128C7E]">Zero scope leaks</span>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-[#E9EDEF] bg-[#FFFFFF] p-4">
                {heroTab === 'pipeline' && (
                  <div className="grid gap-3 sm:grid-cols-3">
                    {[
                      { stage: 'Discovery (4)', deal: 'Hexalyn Systems — AI RevOps', val: formatCurrencyAmount(currency === 'AED' ? 66000 : currency === 'INR' ? 1500000 : 18000, currency), tag: 'High Intent' },
                      { stage: 'Proposal Sent (3)', deal: 'Cloudpeak Tech — SaaS Redesign', val: formatCurrencyAmount(currency === 'AED' ? 90000 : currency === 'INR' ? 2040000 : 24500, currency), tag: 'Follow-up Ready' },
                      { stage: 'Won & Onboarding (6)', deal: 'Swift Retail — Growth Retainer', val: `${formatCurrencyAmount(currency === 'AED' ? 35000 : currency === 'INR' ? 790000 : 9500, currency)}/mo`, tag: 'Portal Created' },
                    ].map((item, idx) => (
                      <div key={idx} className="rounded-lg border border-[#E9EDEF] bg-[#F7F8FA] p-3.5">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#54656F]">
                          <span>{item.stage}</span>
                          <span className="rounded-full bg-[#E7F8EE] px-2.5 py-0.5 font-semibold text-[#075E54]">{item.tag}</span>
                        </div>
                        <p className="mt-2 font-semibold text-[#111B21]">{item.deal}</p>
                        <p className="mt-1 text-sm font-bold tabular-nums text-[#128C7E]">{item.val}</p>
                      </div>
                    ))}
                  </div>
                )}
                {heroTab === 'delivery' && (
                  <div className="space-y-2.5 text-sm">
                    {[
                      { task: 'Equitysoft Technologies — Mobile App Sprint 4', status: 'In Review', pct: '85%' },
                      { task: 'Greenvia Organics — Q3 Performance Funnel', status: 'On Track', pct: '64%' },
                      { task: 'J.K.D. Enterprises — ERP Portal Integration', status: 'Client Approved', pct: '100%' },
                    ].map((row, idx) => (
                      <div key={idx} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E9EDEF] bg-[#F7F8FA] px-4 py-2.5">
                        <span className="font-medium text-[#111B21]">{row.task}</span>
                        <div className="flex items-center gap-3">
                          <span className="rounded-full bg-[#E7F8EE] px-2.5 py-0.5 text-xs font-semibold text-[#075E54]">{row.status}</span>
                          <span className="text-xs font-bold tabular-nums text-[#111B21]">{row.pct}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {heroTab === 'ai' && (
                  <div className="flex flex-col justify-between gap-3 rounded-lg border border-[#E9EDEF] bg-[#F0F2F5] p-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="flex items-center gap-2 text-sm font-semibold text-[#111B21]">
                        <Bot className="h-4 w-4 text-[#075E54]" /> AgencyOS AI Copilot Summary
                      </p>
                      <p className="mt-1 text-xs text-[#54656F]">
                        &quot;3 proposals have been viewed twice in the last 24h. Recommended action: Send automated WhatsApp follow-up to Fittingo Hardware.&quot;
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDemoModal(true)}
                      className="shrink-0 rounded-lg bg-[#25D366] px-4 py-2 text-xs font-semibold text-[#111B21] transition hover:bg-[#1EBE5D]"
                    >
                      Approve &amp; Send
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 03. SOCIAL PROOF / TRUST BAR + PROOF CARD */}
        <section className="border-y border-[#E9EDEF] bg-[#F0F2F5] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-[#54656F]">
              Trusted by fast-growing businesses &amp; modern agencies
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {TRUSTED_COMPANIES.map((company) => (
                <div
                  key={company}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#E9EDEF] bg-[#FFFFFF] px-3 py-3 text-center text-xs font-semibold text-[#111B21] shadow-card transition hover:border-[#128C7E]"
                >
                  <Building2 className="h-4 w-4 shrink-0 text-[#128C7E]" />
                  <span>{company}</span>
                </div>
              ))}
            </div>

            {/* Proof Card */}
            <div className="mt-8 rounded-2xl border border-[#E9EDEF] bg-[#FFFFFF] p-6 shadow-card sm:p-8">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {PROOF_METRICS.map((m) => (
                  <div key={m.label} className="border-l-2 border-[#25D366] pl-4">
                    <p className="text-3xl font-extrabold tabular-nums text-[#111B21]">{m.value}</p>
                    <p className="mt-1 text-sm font-semibold text-[#075E54]">{m.label}</p>
                    <p className="text-xs text-[#54656F]">{m.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04. PROBLEM -> SOLUTION + 3 FEATURE CARDS + WITHOUT US / WITH US */}
        <section id="solutions" className="bg-[#FFFFFF] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-[#E7F8EE] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E54]">
                Problem → Solution
              </span>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Why Agencies Outgrow Spreadsheets &amp; Generic CRMs
              </h2>
              <p className="mt-3 text-[#54656F]">
                Scattered tools lead to lost leads, missed follow-ups, disorganized projects, and unclear profitability. AgencyOS replaces the chaos with 3 core pillars.
              </p>
            </div>

            {/* 3 Feature Cards */}
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: '1. Zero-Leak Lead & Pipeline Engine',
                  problem: 'Lost leads & missed follow-ups',
                  solution: 'Auto-capture leads from web, WhatsApp & email with AI follow-up reminders so every deal moves forward.',
                  icon: Users,
                },
                {
                  title: '2. Sales-to-Delivery Sync',
                  problem: 'Disorganized projects & handoffs',
                  solution: 'The moment a proposal is signed, AgencyOS spawns project boards, tasks, and a branded client portal automatically.',
                  icon: FolderKanban,
                },
                {
                  title: '3. Real-Time Margin & Finance',
                  problem: 'Unclear profitability & scope creep',
                  solution: 'Track team hours, retainer burn, and USD/INR/AED invoices in one view to protect your net agency margin.',
                  icon: BarChart3,
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-[#E9EDEF] bg-[#FFFFFF] p-6 shadow-card transition hover:-translate-y-0.5 hover:border-[#128C7E]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F2F5] text-[#075E54]">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#D93025]">
                    Fixes: {card.problem}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-[#111B21]">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#54656F]">{card.solution}</p>
                </div>
              ))}
            </div>

            {/* Without Us vs With Us */}
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#E9EDEF] bg-[#F7F8FA] p-6">
                <h3 className="flex items-center gap-2 text-base font-bold text-[#D93025]">
                  <XCircle className="h-5 w-5" /> Without AgencyOS
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#54656F]">
                  <li>• 6+ disconnected subscriptions (CRM, Trello, Slack, Sheets, Invoicing)</li>
                  <li>• Leads slipping through cracks during busy delivery weeks</li>
                  <li>• Clients constantly asking &quot;What is the status of my project?&quot;</li>
                  <li>• Blind spots on which retainers are actually profitable</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-[#25D366]/60 bg-[#FFFFFF] p-6 shadow-card">
                <h3 className="flex items-center gap-2 text-base font-bold text-[#075E54]">
                  <CheckCircle2 className="h-5 w-5 text-[#25D366]" /> With AgencyOS
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#111B21]">
                  <li>• Everything in one unified, AI-powered agency operating system</li>
                  <li>• Instant lead qualification &amp; WhatsApp follow-up sequences</li>
                  <li>• Self-serve white-label client portals for approvals &amp; invoices</li>
                  <li>• Clear project margins across Marketing, Software, EdTech, Health &amp; FinTech</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 05. BUILT FOR INDUSTRIES & AGENCY TYPES */}
        <section className="border-y border-[#E9EDEF] bg-[#F7F8FA] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#E7F8EE] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E54]">
                Built for Your Domain
              </span>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Tailored Workflows Across Agencies &amp; Industries
              </h2>
              <p className="mt-2 text-sm text-[#54656F]">
                Serving Digital Agencies, E-Commerce, Real Estate, Healthcare, FinTech, Legal, Logistics, and more.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-2.5">
              {INDUSTRIES_AND_AGENCIES.map((ind) => {
                const Icon = ind.icon;
                const isActive = activeIndustry === ind.id;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    onClick={() => setActiveIndustry(ind.id)}
                    className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                      isActive
                        ? 'bg-[#075E54] text-[#FFFFFF] shadow-card'
                        : 'border border-[#E9EDEF] bg-[#FFFFFF] text-[#54656F] hover:border-[#128C7E] hover:text-[#111B21]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {ind.label}
                  </button>
                );
              })}
            </div>

            {currentIndustry && (
              <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-[#E9EDEF] bg-[#FFFFFF] p-6 shadow-card sm:p-8">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#128C7E]">
                      {currentIndustry.label}
                    </span>
                    <h3 className="mt-1 text-2xl font-bold text-[#111B21]">{currentIndustry.headline}</h3>
                    <ul className="mt-4 space-y-2.5 text-sm text-[#54656F]">
                      {currentIndustry.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#128C7E]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDemoModal(true)}
                    className="shrink-0 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-[#111B21] transition hover:bg-[#1EBE5D]"
                  >
                    Book {currentIndustry.label} Demo
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 06. CORE FEATURES — BENTO GRID */}
        <section id="features" className="bg-[#FFFFFF] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-[#E7F8EE] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E54]">
                Everything in One Platform
              </span>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Powerful Features, Zero Bloat
              </h2>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {BENTO_FEATURES.map((f) => (
                <div
                  key={f.title}
                  className={`${f.span} rounded-2xl border border-[#E9EDEF] bg-[#FFFFFF] p-6 shadow-card transition hover:border-[#128C7E]`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F2F5] text-[#075E54]">
                      <f.icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-[#F7F8FA] px-2.5 py-0.5 text-[11px] font-semibold text-[#54656F] ring-1 ring-[#E9EDEF]">
                      {f.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#111B21]">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#54656F]">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 07. INTERACTIVE PRODUCT SHOWCASE */}
        <section id="showcase" className="border-y border-[#E9EDEF] bg-[#F0F2F5] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#FFFFFF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E54] ring-1 ring-[#E9EDEF]">
                Product Showcase
              </span>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Explore Every Screen of AgencyOS</h2>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {[
                { id: 'dashboard', label: 'Dashboard' },
                { id: 'leads', label: 'Lead Management' },
                { id: 'projects', label: 'Project Delivery' },
                { id: 'portal', label: 'Client Portal' },
                { id: 'analytics', label: 'Analytics' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setShowcaseTab(tab.id)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    showcaseTab === tab.id
                      ? 'bg-[#25D366] text-[#111B21] shadow-card'
                      : 'border border-[#E9EDEF] bg-[#FFFFFF] text-[#54656F] hover:text-[#111B21]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-[#E9EDEF] bg-[#FFFFFF] p-6 shadow-card sm:p-8">
              {showcaseTab === 'dashboard' && (
                <div className="grid gap-6 md:grid-cols-3">
                  <div className="space-y-3 md:col-span-2">
                    <h3 className="text-lg font-bold text-[#111B21]">Executive Command Center</h3>
                    <p className="text-sm text-[#54656F]">
                      Monitor active retainers, team capacity, cashflow, and AI-flagged risks in real time.
                    </p>
                    <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                      <div className="rounded-xl border border-[#E9EDEF] bg-[#F7F8FA] p-4">
                        <p className="text-xs text-[#54656F]">Utilization</p>
                        <p className="text-xl font-bold tabular-nums text-[#075E54]">88%</p>
                      </div>
                      <div className="rounded-xl border border-[#E9EDEF] bg-[#F7F8FA] p-4">
                        <p className="text-xs text-[#54656F]">Invoices Paid</p>
                        <p className="text-xl font-bold tabular-nums text-[#128C7E]">{showcaseInvoicesDisplay}</p>
                      </div>
                      <div className="rounded-xl border border-[#E9EDEF] bg-[#F7F8FA] p-4">
                        <p className="text-xs text-[#54656F]">Open Deals</p>
                        <p className="text-xl font-bold tabular-nums text-[#111B21]">27</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl border border-[#E9EDEF] bg-[#F0F2F5] p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#075E54]">AI Daily Briefing</p>
                    <p className="mt-2 text-sm text-[#111B21]">
                      2 retainers renew next week. Drafted renewal decks are ready for your 1-click approval.
                    </p>
                  </div>
                </div>
              )}
              {showcaseTab === 'leads' && (
                <div>
                  <h3 className="text-lg font-bold text-[#111B21]">Smart Lead Enrichment &amp; Scoring</h3>
                  <p className="mt-1 text-sm text-[#54656F]">Every inbound form, WhatsApp message, and email is enriched with company size, budget fit, and AI intent score.</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {['Inbound Web Lead (Score 94)', 'WhatsApp Business Sync (Score 91)', 'Referral Partner (Score 97)'].map((l) => (
                      <div key={l} className="rounded-xl border border-[#E9EDEF] bg-[#F7F8FA] p-4 text-sm font-medium text-[#111B21]">{l}</div>
                    ))}
                  </div>
                </div>
              )}
              {showcaseTab === 'projects' && (
                <div>
                  <h3 className="text-lg font-bold text-[#111B21]">Automated Sprint &amp; Milestone Delivery</h3>
                  <p className="mt-1 text-sm text-[#54656F]">Switch seamlessly between Kanban, List, and Timeline views with automated client status updates.</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {['Onboarding', 'In Production', 'Client QA', 'Approved & Billed'].map((st) => (
                      <span key={st} className="rounded-lg border border-[#E9EDEF] bg-[#E7F8EE] px-4 py-2 text-xs font-semibold text-[#075E54]">{st}</span>
                    ))}
                  </div>
                </div>
              )}
              {showcaseTab === 'portal' && (
                <div>
                  <h3 className="text-lg font-bold text-[#111B21]">White-Label Client Portal</h3>
                  <p className="mt-1 text-sm text-[#54656F]">Your logo, your domain (`portal.youragency.com`). Clients approve designs, sign proposals, and pay invoices in USD, INR, or AED effortlessly.</p>
                </div>
              )}
              {showcaseTab === 'analytics' && (
                <div>
                  <h3 className="text-lg font-bold text-[#111B21]">Profitability &amp; Forecasting Analytics</h3>
                  <p className="mt-1 text-sm text-[#54656F]">Know your exact profit per client, per service line, and per team member before the month ends.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 08. AI-POWERED AGENCY & HOW IT WORKS */}
        <section className="bg-[#FFFFFF] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="inline-block rounded-full bg-[#E7F8EE] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E54]">
                  AI-Powered &amp; Why AgencyOS
                </span>
                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                  An AI Copilot That Actually Understands Agency Ops
                </h2>
                <p className="mt-3 text-[#54656F]">
                  Why choose AgencyOS? Because generic CRMs weren&apos;t built for retainers, sprint handoffs, and client approvals.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    'AI CRM Copilot',
                    'AI Lead Qualification',
                    'AI Email & Proposal Writer',
                    'AI Meeting Summaries',
                    'AI Workflow Automation',
                    'Profitability Insights',
                  ].map((ai) => (
                    <div key={ai} className="flex items-center gap-2.5 rounded-xl border border-[#E9EDEF] bg-[#F7F8FA] px-4 py-3 text-sm font-medium text-[#111B21]">
                      <Bot className="h-4 w-4 text-[#075E54]" />
                      <span>{ai}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* How to Get Started */}
              <div className="rounded-2xl border border-[#E9EDEF] bg-[#F7F8FA] p-6 shadow-card sm:p-8">
                <h3 className="text-xl font-bold text-[#111B21]">How to Get Started in 5 Steps</h3>
                <div className="mt-6 space-y-4">
                  {[
                    'Set up your agency workspace & custom branding.',
                    'Bring clients, leads, and team members together.',
                    'Manage sales pipelines and project delivery in sync.',
                    'Automate repetitive follow-ups & WhatsApp alerts.',
                    'Track revenue, margins & growth from one dashboard.',
                  ].map((step, i) => (
                    <div key={step} className="flex items-start gap-3.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#075E54] text-xs font-bold text-[#FFFFFF]">
                        {i + 1}
                      </span>
                      <p className="pt-0.5 text-sm text-[#111B21]">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 09. INTEGRATIONS */}
        <section className="border-y border-[#E9EDEF] bg-[#F0F2F5] py-14">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#54656F]">
              Seamless Native Integrations
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {INTEGRATIONS.map((int) => (
                <div
                  key={int.name}
                  className="flex items-center gap-2 rounded-xl border border-[#E9EDEF] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#111B21] shadow-card"
                >
                  <int.icon className="h-4 w-4 text-[#128C7E]" />
                  {int.name}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. MULTI-CURRENCY PRICING (USD, INR, AED + MONTHLY / ANNUAL) */}
        <section id="pricing" className="bg-[#FFFFFF] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#E7F8EE] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E54]">
                Transparent Multi-Currency Pricing
              </span>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Simple Plans That Scale With Your Agency</h2>
              <p className="mt-2 text-sm text-[#54656F]">
                Switch seamlessly between USD ($), INR (₹), and UAE Dirham (AED).
              </p>

              {/* Currency & Billing Controls */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <CurrencySelector currency={currency} onChange={setCurrency} />

                <div
                  role="group"
                  aria-label="Billing cycle"
                  className="inline-flex rounded-lg border border-[#E9EDEF] bg-[#F7F8FA] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setBillingCycle('monthly')}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                      billingCycle === 'monthly'
                        ? 'bg-[#FFFFFF] text-[#111B21] shadow-card ring-1 ring-[#E9EDEF]'
                        : 'text-[#54656F] hover:text-[#111B21]'
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillingCycle('annual')}
                    className={`flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                      billingCycle === 'annual'
                        ? 'bg-[#075E54] text-[#FFFFFF] shadow-card'
                        : 'text-[#54656F] hover:text-[#111B21]'
                    }`}
                  >
                    Annual
                    <span className="rounded-full bg-[#25D366] px-2 py-0.5 text-[10px] font-bold text-[#111B21]">
                      Save 20%
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {PRICING_PLANS.map((plan) => {
                const effectivePrice = getPlanEffectiveMonthly(plan);
                const annualSavings = getAnnualSavings(plan);
                const isSelected = selectedPlanId === plan.id;

                return (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`relative flex cursor-pointer flex-col justify-between rounded-2xl border bg-[#FFFFFF] p-7 shadow-card transition ${
                      plan.popular
                        ? 'border-[#25D366] ring-1 ring-[#25D366]'
                        : isSelected
                          ? 'border-[#128C7E]'
                          : 'border-[#E9EDEF] hover:border-[#128C7E]'
                    }`}
                  >
                    {plan.popular && (
                      <span className="absolute -top-3 right-6 rounded-full bg-[#075E54] px-3 py-0.5 text-xs font-bold text-[#FFFFFF]">
                        Most Popular
                      </span>
                    )}
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-xl font-bold text-[#111B21]">{plan.name}</h3>
                          <p className="mt-1 text-xs text-[#54656F]">{plan.tagline}</p>
                        </div>
                        {billingCycle === 'annual' && (
                          <span className="shrink-0 rounded-full bg-[#E7F8EE] px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#075E54]">
                            Save {formatCurrencyAmount(annualSavings, currency)}/yr
                          </span>
                        )}
                      </div>

                      <div className="mt-5 flex min-h-[44px] items-baseline gap-1.5">
                        <span className="text-3xl font-extrabold tabular-nums text-[#111B21] sm:text-4xl">
                          {formatCurrencyAmount(effectivePrice, currency)}
                        </span>
                        <span className="text-xs font-medium text-[#54656F]">/ month</span>
                      </div>

                      <p className="mt-1 text-xs tabular-nums text-[#54656F]">
                        Extra seat add-on: {formatCurrencyAmount(seatAddonRate, currency)}/user/mo · {activeCurrencyMeta.taxNote}
                      </p>

                      <ul className="mt-6 space-y-3 border-t border-[#E9EDEF] pt-5 text-sm text-[#111B21]">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#128C7E]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPlanId(plan.id);
                        setDemoModal(true);
                      }}
                      className={`mt-8 w-full rounded-xl py-3 text-sm font-semibold transition ${
                        plan.popular
                          ? 'bg-[#25D366] text-[#111B21] hover:bg-[#1EBE5D]'
                          : 'border border-[#E9EDEF] bg-[#F7F8FA] text-[#111B21] hover:border-[#128C7E] hover:bg-[#F0F2F5]'
                      }`}
                    >
                      Book Demo for {plan.name}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Dynamic Subscription Summary Strip */}
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E9EDEF] bg-[#F7F8FA] p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#075E54]">
                  Subscription Summary ({activeCurrencyMeta.fullName})
                </p>
                <p className="mt-1 text-sm text-[#111B21]">
                  Selected: <span className="font-bold">{selectedPlan.name}</span> —{' '}
                  <span className="font-bold tabular-nums">
                    {formatCurrencyAmount(getPlanEffectiveMonthly(selectedPlan), currency)}/mo
                  </span>{' '}
                  ({billingCycle === 'annual' ? 'billed annually, 20% off' : 'billed monthly'}) ·{' '}
                  <span className="text-[#54656F]">{activeCurrencyMeta.taxNote}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDemoModal(true)}
                className="shrink-0 rounded-xl bg-[#25D366] px-5 py-2.5 text-xs font-semibold text-[#111B21] transition hover:bg-[#1EBE5D]"
              >
                Continue with {selectedPlan.name}
              </button>
            </div>
          </div>
        </section>

        {/* 11. TESTIMONIALS, REVIEWS & INSIGHTS */}
        <section id="insights" className="border-y border-[#E9EDEF] bg-[#F0F2F5] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-[#FFFFFF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E54] ring-1 ring-[#E9EDEF]">
                  Customer Stories &amp; Reviews
                </span>
                <h2 className="mt-3 text-3xl font-bold">Loved by Modern Agency Leaders</h2>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-[#E9EDEF] bg-[#FFFFFF] px-4 py-2 text-sm shadow-card">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <span className="font-semibold text-[#111B21]">4.9 / 5</span>
                <span className="text-xs text-[#54656F]">(Illustrative Ratings)</span>
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  quote: 'We replaced 5 separate tools with AgencyOS. Our onboarding time dropped from 4 days to 20 minutes.',
                  author: 'Aarav Mehta',
                  role: 'Founder, GrowthPulse Digital (Illustrative)',
                },
                {
                  quote: 'The white-label client portal alone elevated how enterprise FinTech clients perceive our engineering studio.',
                  author: 'Elena Rostova',
                  role: 'COO, NexusDev Labs (Illustrative)',
                },
                {
                  quote: 'Having USD, INR & AED invoicing tied directly to project milestones saved our finance team 12 hours a week.',
                  author: 'Rohan Kulkarni',
                  role: 'Director, CloudScale Consulting (Illustrative)',
                },
              ].map((t) => (
                <div key={t.author} className="rounded-2xl border border-[#E9EDEF] bg-[#FFFFFF] p-6 shadow-card">
                  <p className="text-sm leading-relaxed text-[#111B21]">&quot;{t.quote}&quot;</p>
                  <p className="mt-4 text-sm font-bold text-[#075E54]">{t.author}</p>
                  <p className="text-xs text-[#54656F]">{t.role}</p>
                </div>
              ))}
            </div>

            {/* Insights */}
            <h3 className="mt-14 text-xl font-bold text-[#111B21]">Agency Growth Insights</h3>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {[
                {
                  title: 'How to Cut Client Onboarding Time by 70% Using Automation',
                  tag: 'Operations',
                  read: '4 min read',
                },
                {
                  title: 'Why Most Agencies Lose 18% Margin to Untracked Scope Creep',
                  tag: 'Profitability',
                  read: '5 min read',
                },
                {
                  title: 'Building a WhatsApp-First CRM Workflow for B2B Service Teams',
                  tag: 'WhatsApp Ops',
                  read: '6 min read',
                },
              ].map((post) => (
                <button
                  key={post.title}
                  type="button"
                  onClick={() => setSelectedInsight(post)}
                  className="rounded-2xl border border-[#E9EDEF] bg-[#FFFFFF] p-5 text-left shadow-card transition hover:border-[#128C7E]"
                >
                  <span className="text-xs font-semibold text-[#128C7E]">{post.tag} · {post.read}</span>
                  <p className="mt-2 font-semibold text-[#111B21]">{post.title}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#075E54]">
                    Read insight <ArrowRight className="h-3 w-3" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 12. FAQ */}
        <section className="bg-[#FFFFFF] py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl font-bold">Frequently Asked Questions</h2>
            <div className="mt-10 space-y-3">
              {FAQS.map((item, idx) => (
                <div key={item.q} className="rounded-xl border border-[#E9EDEF] bg-[#FFFFFF] shadow-card">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    aria-expanded={openFaq === idx}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-[#111B21] sm:text-base"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`h-4 w-4 text-[#128C7E] transition ${openFaq === idx ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === idx && (
                    <div className="border-t border-[#E9EDEF] px-5 py-4 text-sm leading-relaxed text-[#54656F]">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 13. FINAL CTA + VALIDATED WHATSAPP BUSINESS LEAD FORM */}
        <section className="bg-[#FFFFFF] pb-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-[#E9EDEF] bg-[#F0F2F5] p-8 shadow-card sm:p-12">
              <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E7F8EE] px-3 py-1 text-xs font-semibold text-[#075E54]">
                    <MessageCircle className="h-3.5 w-3.5 text-[#128C7E]" /> Instant WhatsApp Business Demo
                  </span>
                  <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                    Your Agency Deserves a Better Way to Work.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#54656F]">
                    Join 2,400+ modern agencies running leads, projects, client portals, and USD/INR/AED finances in one place. Share your organization details to start a live WhatsApp Business demo chat.
                  </p>
                </div>

                <WhatsAppLeadForm idPrefix="cta" variant="card" />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 14. COMPREHENSIVE LIGHT FOOTER */}
      <footer className="border-t border-[#E9EDEF] bg-[#F7F8FA] pt-16 pb-10 text-sm text-[#54656F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 text-[#111B21]">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#075E54]">
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                </div>
                <span className="font-display text-lg font-bold">AgencyOS</span>
              </div>
              <p className="mt-3 max-w-sm text-xs leading-relaxed">
                The operating system for modern agencies. Unify CRM, project delivery, white-label client portals, and multi-currency (USD, INR, AED) invoicing.
              </p>
              <div className="mt-4 space-y-1.5 text-xs">
                <p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-[#128C7E]" /> hello@agencyos.io</p>
                <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-[#128C7E]" /> +1 (415) 890-4321 · +971 4 512 8900 · +91 80 4568 9210</p>
                <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-[#128C7E]" /> San Francisco, Dubai &amp; Bengaluru</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-[#111B21]">Solutions</h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li><a href="#features" className="hover:text-[#075E54]">Smart CRM &amp; Pipeline</a></li>
                <li><a href="#features" className="hover:text-[#075E54]">Client Portals</a></li>
                <li><a href="#features" className="hover:text-[#075E54]">Workflow Automation</a></li>
                <li><a href="#pricing" className="hover:text-[#075E54]">Pricing (USD, INR &amp; AED)</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#111B21]">Industries We Serve</h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li><a href="#solutions" className="hover:text-[#075E54]">Marketing &amp; Creative Agencies</a></li>
                <li><a href="#solutions" className="hover:text-[#075E54]">Software &amp; AI Studios</a></li>
                <li><a href="#solutions" className="hover:text-[#075E54]">Education &amp; EdTech</a></li>
                <li><a href="#solutions" className="hover:text-[#075E54]">Healthcare &amp; FinTech</a></li>
                <li><a href="#solutions" className="hover:text-[#075E54]">E-Commerce, Real Estate &amp; Logistics</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#111B21]">Social &amp; Connect</h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li><a href="#top" className="hover:text-[#075E54]">LinkedIn</a></li>
                <li><a href="#top" className="hover:text-[#075E54]">X (Twitter)</a></li>
                <li><a href="#top" className="hover:text-[#075E54]">YouTube</a></li>
                <li><a href="#top" className="hover:text-[#075E54]">GitHub</a></li>
              </ul>
            </div>
          </div>

          {/* Legal Links */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#E9EDEF] pt-6 text-xs">
            <div className="flex flex-wrap gap-4">
              {Object.keys(LEGAL_CONTENT).map((doc) => (
                <button
                  key={doc}
                  type="button"
                  onClick={() => setLegalModal(doc)}
                  className="transition hover:text-[#111B21]"
                >
                  {doc}
                </button>
              ))}
            </div>
            <p className="text-[#54656F]">
              © {new Date().getFullYear()} AgencyOS Inc. All rights reserved. · Built by{' '}
              <span className="font-semibold text-[#075E54]">AgencyOS Engineering</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 rounded-full bg-[#075E54] p-3 text-[#FFFFFF] shadow-elevated transition hover:scale-105 hover:bg-[#128C7E]"
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {/* WhatsApp Business Demo Booking Modal */}
      {demoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111B21]/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Book Your AgencyOS Demo via WhatsApp Business"
          onClick={() => setDemoModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#E9EDEF] bg-[#FFFFFF] p-6 shadow-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E7F8EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#075E54]">
                  <MessageCircle className="h-3 w-3 text-[#128C7E]" /> WhatsApp Business Demo
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#111B21]">Book Your AgencyOS Demo</h3>
                <p className="mt-0.5 text-xs text-[#54656F]">
                  Enter your organization details to start a personalized WhatsApp Business conversation.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDemoModal(false)}
                className="rounded-lg p-1 text-[#54656F] transition hover:bg-[#F7F8FA] hover:text-[#111B21]"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5">
              <WhatsAppLeadForm idPrefix="modal" variant="modal" />
            </div>
          </div>
        </div>
      )}

      {/* Legal Policy Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111B21]/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={legalModal}
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#E9EDEF] bg-[#FFFFFF] p-6 shadow-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-lg font-bold text-[#111B21]">
                <FileText className="h-4 w-4 text-[#128C7E]" /> {legalModal}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-lg p-1 text-[#54656F] hover:bg-[#F7F8FA] hover:text-[#111B21]"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#54656F]">{LEGAL_CONTENT[legalModal]}</p>
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="mt-6 w-full rounded-xl border border-[#E9EDEF] bg-[#F7F8FA] py-2.5 text-xs font-semibold text-[#111B21] transition hover:bg-[#F0F2F5]"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Insight Preview Modal */}
      {selectedInsight && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111B21]/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedInsight.title}
          onClick={() => setSelectedInsight(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#E9EDEF] bg-[#FFFFFF] p-6 shadow-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#128C7E]">{selectedInsight.tag} · {selectedInsight.read}</span>
              <button
                type="button"
                onClick={() => setSelectedInsight(null)}
                className="rounded-lg p-1 text-[#54656F] hover:bg-[#F7F8FA] hover:text-[#111B21]"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <h3 className="mt-2 text-xl font-bold text-[#111B21]">{selectedInsight.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#54656F]">
              High-performing agencies standardize their lead-to-delivery handoff using automated templates, unified client portals, and real-time margin tracking—eliminating manual status meetings and protecting profitability.
            </p>
            <button
              type="button"
              onClick={() => { setSelectedInsight(null); setDemoModal(true); }}
              className="mt-6 w-full rounded-xl bg-[#25D366] py-2.5 text-sm font-semibold text-[#111B21] transition hover:bg-[#1EBE5D]"
            >
              See This Workflow Live via WhatsApp Demo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
