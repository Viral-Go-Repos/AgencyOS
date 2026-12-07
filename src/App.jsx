import React, { useState, useEffect } from 'react';
import {
  Sparkles, ArrowRight, CheckCircle2, XCircle, Menu, X, ChevronDown,
  Users, FolderKanban, ShieldCheck, BarChart3, Zap,
  Bot, Mail, Calendar, MessageSquare, CreditCard, GitBranch, Video,
  Workflow, Building2, GraduationCap, HeartPulse, Landmark, Megaphone,
  Code2, Cpu, Palette, Star, ArrowUp, Check, Phone, MapPin,
  FileText, Layers, TrendingUp, DollarSign
} from 'lucide-react';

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
];

const BENTO_FEATURES = [
  {
    title: 'Smart CRM & Lead Management',
    desc: 'Capture, enrich, and score every inbound lead automatically. Never let a warm prospect go cold.',
    icon: Users,
    span: 'md:col-span-2',
    accent: 'from-violet-500/20 to-cyan-500/10',
  },
  {
    title: 'Visual Sales Pipeline',
    desc: 'Drag-and-drop deal stages with weighted revenue forecasting and automated follow-up nudges.',
    icon: TrendingUp,
    span: 'md:col-span-1',
    accent: 'from-cyan-500/20 to-blue-500/10',
  },
  {
    title: 'Project & Task Management',
    desc: 'Turn closed deals into structured project boards with dependencies, time tracking, and sprints.',
    icon: FolderKanban,
    span: 'md:col-span-1',
    accent: 'from-emerald-500/20 to-cyan-500/10',
  },
  {
    title: 'White-Label Client Portal',
    desc: 'Give clients a sleek, branded portal for deliverables, approvals, invoices, and live progress.',
    icon: ShieldCheck,
    span: 'md:col-span-2',
    accent: 'from-violet-500/20 to-fuchsia-500/10',
  },
  {
    title: 'Workflow Automation',
    desc: 'Trigger Slack alerts, onboarding emails, and task templates the instant a deal moves stages.',
    icon: Workflow,
    span: 'md:col-span-1',
    accent: 'from-amber-500/20 to-orange-500/10',
  },
  {
    title: 'Invoicing & Finance',
    desc: 'Generate GST/tax-ready invoices in INR or USD, track retainers, and accept Stripe & Razorpay.',
    icon: CreditCard,
    span: 'md:col-span-1',
    accent: 'from-cyan-500/20 to-violet-500/10',
  },
  {
    title: 'AI Agency Copilot',
    desc: 'Draft proposals, summarize client calls, and surface at-risk projects before deadlines slip.',
    icon: Bot,
    span: 'md:col-span-1',
    accent: 'from-violet-600/30 to-cyan-500/20',
  },
];

const INTEGRATIONS = [
  { name: 'Gmail', icon: Mail },
  { name: 'Google Calendar', icon: Calendar },
  { name: 'Slack', icon: MessageSquare },
  { name: 'WhatsApp', icon: Phone },
  { name: 'Google Drive', icon: Layers },
  { name: 'Razorpay', icon: CreditCard },
  { name: 'Stripe', icon: DollarSign },
  { name: 'GitHub', icon: GitBranch },
  { name: 'Zoom', icon: Video },
  { name: 'Zapier & Make', icon: Zap },
];

const PRICING_PLANS = [
  {
    name: 'Starter',
    tagline: 'For boutique studios & solo founders',
    usdMonthly: 29,
    inrMonthly: 2499,
    popular: false,
    features: [
      'Up to 5 team members',
      '1,500 active CRM contacts',
      'Visual sales pipeline & tasks',
      'Client portal (up to 10 clients)',
      'Stripe & Razorpay invoicing',
      'Email & WhatsApp templates',
    ],
  },
  {
    name: 'Professional',
    tagline: 'For growing agencies scaling delivery',
    usdMonthly: 79,
    inrMonthly: 6499,
    popular: true,
    features: [
      'Up to 25 team members',
      'Unlimited CRM contacts & pipelines',
      'White-label custom domain portal',
      'AI Copilot (emails, summaries, scoring)',
      'Workflow automation (5,000 runs/mo)',
      'Multi-currency (INR & USD) finance',
    ],
  },
  {
    name: 'Enterprise',
    tagline: 'For multi-office agencies & consulting firms',
    usdMonthly: 199,
    inrMonthly: 16499,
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
    a: 'AgencyOS is an all-in-one, AI-powered CRM and operations platform built specifically for agencies and service businesses—unifying lead management, sales pipelines, project delivery, client portals, and invoicing in one workspace.',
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
    q: 'Does it include AI automation?',
    a: 'AgencyOS includes an AI Copilot that qualifies inbound leads, drafts personalized follow-up emails, summarizes Zoom/Google Meet calls into action items, and flags projects at risk of scope creep.',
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

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroTab, setHeroTab] = useState('pipeline');
  const [showcaseTab, setShowcaseTab] = useState('dashboard');
  const [activeIndustry, setActiveIndustry] = useState('marketing');
  const [currency, setCurrency] = useState('USD');
  const [billingCycle, setBillingCycle] = useState('annual');
  const [openFaq, setOpenFaq] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [demoModal, setDemoModal] = useState(false);
  const [legalModal, setLegalModal] = useState(null);
  const [selectedInsight, setSelectedInsight] = useState(null);

  // Form state
  const [formData, setFormData] = useState({ name: '', email: '', company: '', teamSize: '6-20' });
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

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

  const openDemoModal = () => {
    setFormError('');
    setFormSuccess(false);
    setDemoModal(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.includes('@') || !formData.company.trim()) {
      setFormError('Please enter your name, a valid work email, and your agency/company name.');
      return;
    }
    setFormError('');
    setFormSuccess(true);
  };

  const currentIndustry = INDUSTRIES_AND_AGENCIES.find((i) => i.id === activeIndustry);

  const formatPrice = (plan) => {
    const base = currency === 'USD' ? plan.usdMonthly : plan.inrMonthly;
    const finalPrice = billingCycle === 'annual' ? Math.round(base * 0.8) : base;
    return currency === 'USD'
      ? `$${finalPrice}`
      : `₹${finalPrice.toLocaleString('en-IN')}`;
  };

  return (
    <div className="min-h-screen bg-[#080B14] text-[#F8FAFC] font-sans selection:bg-violet-500/30 selection:text-cyan-200">
      {/* 01. STICKY NAVIGATION BAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080B14]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#22D3EE] shadow-lg shadow-violet-500/25">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Agency<span className="text-[#22D3EE]">OS</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#94A3B8] md:flex">
            <a href="#features" className="transition hover:text-white">Features</a>
            <a href="#solutions" className="transition hover:text-white">Solutions</a>
            <a href="#pricing" className="transition hover:text-white">Pricing</a>
            <a href="#insights" className="transition hover:text-white">Resources</a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={openDemoModal}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#94A3B8] transition hover:text-white"
            >
              Sign In
            </button>
            <button
              onClick={openDemoModal}
              className="rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:brightness-110"
            >
              Book a Demo
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg border border-white/10 p-2 text-[#94A3B8] md:hidden"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#111827] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-[#94A3B8]">
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-white">Features</a>
              <a href="#solutions" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-white">Solutions</a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-white">Pricing</a>
              <a href="#insights" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-white">Resources</a>
              <button
                onClick={() => { setMobileMenuOpen(false); openDemoModal(); }}
                className="mt-2 w-full rounded-xl bg-[#8B5CF6] py-2.5 font-semibold text-white"
              >
                Book a Demo
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* 02. HERO SECTION */}
        <section id="top" className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[130px]" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" /> AI-Powered Agency Operating System
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
                Run Your Agency.{' '}
                <span className="bg-gradient-to-r from-[#8B5CF6] via-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
                  Not Your Chaos.
                </span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-[#94A3B8]">
                Stop stitching together 7 disconnected tools for leads, projects, client portals, and invoices.
                AgencyOS unifies your entire agency lifecycle—from first lead to final retainer—in one intelligent workspace.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <button
                  onClick={openDemoModal}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-violet-500/25 transition hover:scale-[1.02] sm:w-auto"
                >
                  Get Early Access <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#showcase"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#111827] px-7 py-3.5 text-base font-semibold text-white transition hover:border-cyan-400/50 sm:w-auto"
                >
                  Explore Platform
                </a>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-[#94A3B8]">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-[#22D3EE]" /> 14-day free trial</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-[#22D3EE]" /> INR & USD billing</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-[#22D3EE]" /> Setup in 5 minutes</span>
              </div>
            </div>

            {/* Interactive Hero Dashboard Mockup */}
            <div className="mt-14 rounded-2xl border border-white/10 bg-[#111827]/90 p-3 shadow-2xl shadow-violet-950/30 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-3 text-xs font-medium text-[#94A3B8]">app.agencyos.io / workspace</span>
                </div>
                <div className="flex gap-2">
                  {[
                    { id: 'pipeline', label: 'Live Pipeline' },
                    { id: 'delivery', label: 'Active Sprints' },
                    { id: 'ai', label: 'AI Copilot' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setHeroTab(t.id)}
                      className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                        heroTab === t.id
                          ? 'bg-[#8B5CF6] text-white'
                          : 'bg-white/5 text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-4">
                <div className="rounded-xl border border-white/5 bg-[#080B14] p-4">
                  <p className="text-xs text-[#94A3B8]">Monthly Recurring</p>
                  <p className="mt-1 text-2xl font-bold text-white">$84,200</p>
                  <span className="mt-1 inline-block text-xs text-emerald-400">+22.4% vs last mo</span>
                </div>
                <div className="rounded-xl border border-white/5 bg-[#080B14] p-4">
                  <p className="text-xs text-[#94A3B8]">Qualified Leads</p>
                  <p className="mt-1 text-2xl font-bold text-white">48 Active</p>
                  <span className="mt-1 inline-block text-xs text-[#22D3EE]">AI Score: 89/100</span>
                </div>
                <div className="rounded-xl border border-white/5 bg-[#080B14] p-4">
                  <p className="text-xs text-[#94A3B8]">On-Time Delivery</p>
                  <p className="mt-1 text-2xl font-bold text-white">96.8%</p>
                  <span className="mt-1 inline-block text-xs text-violet-400">14 client portals live</span>
                </div>
                <div className="rounded-xl border border-white/5 bg-[#080B14] p-4">
                  <p className="text-xs text-[#94A3B8]">Net Agency Margin</p>
                  <p className="mt-1 text-2xl font-bold text-white">41.2%</p>
                  <span className="mt-1 inline-block text-xs text-emerald-400">Zero scope leaks</span>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-white/5 bg-[#080B14] p-4">
                {heroTab === 'pipeline' && (
                  <div className="grid gap-3 sm:grid-cols-3">
                    {[
                      { stage: 'Discovery (4)', deal: 'Hexalyn Systems — AI RevOps', val: '$18,000', tag: 'Hot' },
                      { stage: 'Proposal Sent (3)', deal: 'Cloudpeak Tech — SaaS Redesign', val: '$24,500', tag: 'AI Follow-up Ready' },
                      { stage: 'Won & Onboarding (6)', deal: 'Swift Retail — Growth Retainer', val: '$9,500/mo', tag: 'Portal Created' },
                    ].map((item, idx) => (
                      <div key={idx} className="rounded-lg border border-white/10 bg-[#111827] p-3.5">
                        <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                          <span>{item.stage}</span>
                          <span className="rounded bg-violet-500/20 px-2 py-0.5 text-violet-300">{item.tag}</span>
                        </div>
                        <p className="mt-2 font-semibold text-white">{item.deal}</p>
                        <p className="mt-1 text-sm font-bold text-[#22D3EE]">{item.val}</p>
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
                      <div key={idx} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#111827] px-4 py-2.5">
                        <span className="font-medium text-white">{row.task}</span>
                        <div className="flex items-center gap-3">
                          <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-xs text-[#22D3EE]">{row.status}</span>
                          <span className="text-xs font-bold text-white">{row.pct}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {heroTab === 'ai' && (
                  <div className="flex flex-col justify-between gap-3 rounded-lg border border-violet-500/30 bg-violet-500/10 p-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="flex items-center gap-2 text-sm font-semibold text-white">
                        <Bot className="h-4 w-4 text-[#22D3EE]" /> AgencyOS AI Copilot Summary
                      </p>
                      <p className="mt-1 text-xs text-[#94A3B8]">
                        &quot;3 proposals have been viewed twice in the last 24h. Recommended action: Send automated case-study follow-up to Fittingo Hardware.&quot;
                      </p>
                    </div>
                    <button
                      onClick={openDemoModal}
                      className="shrink-0 rounded-lg bg-[#8B5CF6] px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                    >
                      Approve & Send
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 03. SOCIAL PROOF / TRUST BAR + PROOF CARD */}
        <section className="border-y border-white/10 bg-[#111827]/40 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-[#94A3B8]">
              Trusted by fast-growing businesses & modern agencies
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
              {TRUSTED_COMPANIES.map((company) => (
                <div
                  key={company}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/5 bg-[#080B14]/70 px-3 py-3 text-center text-xs font-semibold text-slate-300 transition hover:border-violet-500/40 hover:text-white"
                >
                  <Building2 className="h-4 w-4 shrink-0 text-[#22D3EE]" />
                  <span>{company}</span>
                </div>
              ))}
            </div>

            {/* Proof Card */}
            <div className="mt-10 rounded-2xl border border-violet-500/25 bg-gradient-to-r from-[#111827] via-[#131B2E] to-[#111827] p-6 sm:p-8">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {PROOF_METRICS.map((m) => (
                  <div key={m.label} className="border-l-2 border-[#8B5CF6] pl-4">
                    <p className="text-3xl font-extrabold text-white">{m.value}</p>
                    <p className="mt-1 text-sm font-semibold text-[#22D3EE]">{m.label}</p>
                    <p className="text-xs text-[#94A3B8]">{m.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04. PROBLEM -> SOLUTION + 3 FEATURE CARDS + WITHOUT US / WITH US */}
        <section id="solutions" className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">Problem → Solution</span>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                Why Agencies Outgrow Spreadsheets & Generic CRMs
              </h2>
              <p className="mt-3 text-[#94A3B8]">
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
                  solution: 'Track team hours, retainer burn, and INR/USD invoices in one view to protect your net agency margin.',
                  icon: BarChart3,
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-white/10 bg-[#111827] p-6 transition hover:-translate-y-1 hover:border-violet-500/40"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-[#22D3EE]">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-rose-400">
                    Fixes: {card.problem}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-white">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{card.solution}</p>
                </div>
              ))}
            </div>

            {/* Without Us vs With Us */}
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-rose-500/20 bg-rose-950/10 p-6">
                <h3 className="flex items-center gap-2 text-base font-bold text-rose-300">
                  <XCircle className="h-5 w-5" /> Without AgencyOS
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
                  <li>• 6+ disconnected subscriptions (CRM, Trello, Slack, Sheets, Invoicing)</li>
                  <li>• Leads slipping through cracks during busy delivery weeks</li>
                  <li>• Clients constantly asking &quot;What is the status of my project?&quot;</li>
                  <li>• Blind spots on which retainers are actually profitable</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-emerald-500/25 bg-emerald-950/10 p-6">
                <h3 className="flex items-center gap-2 text-base font-bold text-emerald-300">
                  <CheckCircle2 className="h-5 w-5" /> With AgencyOS
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
                  <li>• Everything in one unified, AI-powered agency operating system</li>
                  <li>• Instant AI lead qualification & automated follow-up sequences</li>
                  <li>• Self-serve white-label client portals for approvals & invoices</li>
                  <li>• Clear project margins across Marketing, Software, EdTech, Health & FinTech</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 05. BUILT FOR INDUSTRIES & AGENCY TYPES */}
        <section className="border-y border-white/10 bg-[#111827]/40 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">Built for Your Domain</span>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                Tailored Workflows Across Agencies & Industries
              </h2>
              <p className="mt-2 text-sm text-[#94A3B8]">
                Serving Digital Agencies, Education, Healthcare, FinTech, and beyond.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-2.5">
              {INDUSTRIES_AND_AGENCIES.map((ind) => {
                const Icon = ind.icon;
                return (
                  <button
                    key={ind.id}
                    onClick={() => setActiveIndustry(ind.id)}
                    className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                      activeIndustry === ind.id
                        ? 'bg-[#8B5CF6] text-white shadow-lg shadow-violet-500/25'
                        : 'border border-white/10 bg-[#080B14] text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {ind.label}
                  </button>
                );
              })}
            </div>

            {currentIndustry && (
              <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-white/10 bg-[#080B14] p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                      {currentIndustry.label}
                    </span>
                    <h3 className="mt-1 text-2xl font-bold text-white">{currentIndustry.headline}</h3>
                    <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
                      {currentIndustry.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={openDemoModal}
                    className="shrink-0 rounded-xl border border-violet-500/40 bg-violet-500/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8B5CF6]"
                  >
                    See {currentIndustry.label} Demo
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 06. CORE FEATURES — BENTO GRID (EVERYTHING IN ONE PLATFORM) */}
        <section id="features" className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">Everything in One Platform</span>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                Powerful Features, Zero Bloat
              </h2>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {BENTO_FEATURES.map((f) => (
                <div
                  key={f.title}
                  className={`${f.span} relative overflow-hidden rounded-2xl border border-white/10 bg-[#111827] p-6 transition hover:border-cyan-400/40`}
                >
                  <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${f.accent} opacity-40`} />
                  <div className="relative">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#080B14] text-[#22D3EE] ring-1 ring-white/10">
                      <f.icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 07. INTERACTIVE PRODUCT SHOWCASE */}
        <section id="showcase" className="border-y border-white/10 bg-[#111827]/40 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">Product Showcase</span>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Explore Every Screen of AgencyOS</h2>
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
                  onClick={() => setShowcaseTab(tab.id)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    showcaseTab === tab.id
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] text-white'
                      : 'border border-white/10 bg-[#080B14] text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-[#080B14] p-6 sm:p-8">
              {showcaseTab === 'dashboard' && (
                <div className="grid gap-6 md:grid-cols-3">
                  <div className="md:col-span-2 space-y-3">
                    <h3 className="text-lg font-bold">Executive Command Center</h3>
                    <p className="text-sm text-[#94A3B8]">
                      Monitor active retainers, team capacity, cashflow, and AI-flagged risks in real time.
                    </p>
                    <div className="grid grid-cols-3 gap-3 pt-2">
                      <div className="rounded-xl bg-[#111827] p-4">
                        <p className="text-xs text-[#94A3B8]">Utilization</p>
                        <p className="text-xl font-bold text-[#22D3EE]">88%</p>
                      </div>
                      <div className="rounded-xl bg-[#111827] p-4">
                        <p className="text-xs text-[#94A3B8]">Invoices Paid</p>
                        <p className="text-xl font-bold text-emerald-400">₹14.2L</p>
                      </div>
                      <div className="rounded-xl bg-[#111827] p-4">
                        <p className="text-xs text-[#94A3B8]">Open Deals</p>
                        <p className="text-xl font-bold text-violet-400">27</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl border border-violet-500/20 bg-[#111827] p-4">
                    <p className="text-xs font-semibold text-[#22D3EE]">AI Daily Briefing</p>
                    <p className="mt-2 text-sm text-slate-300">
                      2 retainers renew next week. Drafted renewal decks are ready for your 1-click approval.
                    </p>
                  </div>
                </div>
              )}
              {showcaseTab === 'leads' && (
                <div>
                  <h3 className="text-lg font-bold">Smart Lead Enrichment & Scoring</h3>
                  <p className="mt-1 text-sm text-[#94A3B8]">Every inbound form, WhatsApp message, and email is enriched with company size, budget fit, and AI intent score.</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {['Inbound Web Lead (Score 94)', 'LinkedIn DM Sync (Score 88)', 'Referral Partner (Score 97)'].map((l) => (
                      <div key={l} className="rounded-xl border border-white/10 bg-[#111827] p-4 text-sm font-medium text-white">{l}</div>
                    ))}
                  </div>
                </div>
              )}
              {showcaseTab === 'projects' && (
                <div>
                  <h3 className="text-lg font-bold">Automated Sprint & Milestone Delivery</h3>
                  <p className="mt-1 text-sm text-[#94A3B8]">Switch seamlessly between Kanban, List, and Timeline views with automated client status updates.</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {['Onboarding', 'In Production', 'Client QA', 'Approved & Billed'].map((st) => (
                      <span key={st} className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-200">{st}</span>
                    ))}
                  </div>
                </div>
              )}
              {showcaseTab === 'portal' && (
                <div>
                  <h3 className="text-lg font-bold">White-Label Client Portal</h3>
                  <p className="mt-1 text-sm text-[#94A3B8]">Your logo, your domain (`portal.youragency.com`). Clients approve designs, sign proposals, and pay invoices effortlessly.</p>
                </div>
              )}
              {showcaseTab === 'analytics' && (
                <div>
                  <h3 className="text-lg font-bold">Profitability & Forecasting Analytics</h3>
                  <p className="mt-1 text-sm text-[#94A3B8]">Know your exact profit per client, per service line, and per team member before the month ends.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 08. AI-POWERED AGENCY & HOW IT WORKS */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">AI-Powered & Why AgencyOS</span>
                <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                  An AI Copilot That Actually Understands Agency Ops
                </h2>
                <p className="mt-3 text-[#94A3B8]">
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
                    <div key={ai} className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-sm font-medium">
                      <Bot className="h-4 w-4 text-[#8B5CF6]" />
                      <span>{ai}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* How to Get Started */}
              <div className="rounded-2xl border border-white/10 bg-[#111827] p-6 sm:p-8">
                <h3 className="text-xl font-bold text-white">How to Get Started in 5 Steps</h3>
                <div className="mt-6 space-y-4">
                  {[
                    'Set up your agency workspace & custom branding.',
                    'Bring clients, leads, and team members together.',
                    'Manage sales pipelines and project delivery in sync.',
                    'Automate repetitive follow-ups & onboarding tasks.',
                    'Track revenue, margins & growth from one dashboard.',
                  ].map((step, i) => (
                    <div key={step} className="flex items-start gap-3.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#22D3EE] text-xs font-bold text-white">
                        {i + 1}
                      </span>
                      <p className="pt-0.5 text-sm text-slate-200">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 09. INTEGRATIONS */}
        <section className="border-y border-white/10 bg-[#111827]/40 py-14">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#94A3B8]">
              Seamless Native Integrations
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {INTEGRATIONS.map((int) => (
                <div
                  key={int.name}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#080B14] px-4 py-2.5 text-sm font-medium text-slate-200"
                >
                  <int.icon className="h-4 w-4 text-[#22D3EE]" />
                  {int.name}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. PRICING (USD & INR + MONTHLY / ANNUAL) */}
        <section id="pricing" className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">Transparent Pricing</span>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Simple Plans That Scale With Your Agency</h2>

              {/* Toggles */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <div className="inline-flex rounded-xl border border-white/10 bg-[#111827] p-1">
                  <button
                    onClick={() => setCurrency('USD')}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      currency === 'USD' ? 'bg-[#8B5CF6] text-white' : 'text-[#94A3B8]'
                    }`}
                  >
                    USD ($)
                  </button>
                  <button
                    onClick={() => setCurrency('INR')}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      currency === 'INR' ? 'bg-[#8B5CF6] text-white' : 'text-[#94A3B8]'
                    }`}
                  >
                    INR (₹)
                  </button>
                </div>

                <div className="inline-flex rounded-xl border border-white/10 bg-[#111827] p-1">
                  <button
                    onClick={() => setBillingCycle('monthly')}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      billingCycle === 'monthly' ? 'bg-[#22D3EE] text-[#080B14]' : 'text-[#94A3B8]'
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setBillingCycle('annual')}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      billingCycle === 'annual' ? 'bg-[#22D3EE] text-[#080B14]' : 'text-[#94A3B8]'
                    }`}
                  >
                    Annual (Save 20%)
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {PRICING_PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={`relative flex flex-col justify-between rounded-2xl border p-7 ${
                    plan.popular
                      ? 'border-[#8B5CF6] bg-gradient-to-b from-violet-950/30 to-[#111827] shadow-xl shadow-violet-500/15'
                      : 'border-white/10 bg-[#111827]'
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 right-6 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] px-3 py-0.5 text-xs font-bold text-white">
                      Most Popular
                    </span>
                  )}
                  <div>
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    <p className="mt-1 text-xs text-[#94A3B8]">{plan.tagline}</p>
                    <div className="mt-5 flex items-baseline gap-1.5">
                      <span className="text-4xl font-extrabold text-white">{formatPrice(plan)}</span>
                      <span className="text-xs text-[#94A3B8]">/ month</span>
                    </div>
                    <ul className="mt-6 space-y-3 text-sm text-slate-200">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={openDemoModal}
                    className={`mt-8 w-full rounded-xl py-3 text-sm font-semibold transition ${
                      plan.popular
                        ? 'bg-[#8B5CF6] text-white hover:bg-violet-500'
                        : 'border border-white/15 bg-[#080B14] text-white hover:border-cyan-400/50'
                    }`}
                  >
                    Start {plan.name}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11. TESTIMONIALS, REVIEWS & INSIGHTS */}
        <section id="insights" className="border-y border-white/10 bg-[#111827]/40 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">Customer Stories & Reviews</span>
                <h2 className="mt-2 text-3xl font-bold">Loved by Modern Agency Leaders</h2>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#080B14] px-4 py-2 text-sm">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <span className="font-semibold text-white">4.9 / 5</span>
                <span className="text-xs text-[#94A3B8]">(Illustrative Ratings)</span>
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
                  quote: 'Having INR & USD invoicing tied directly to project milestones saved our finance team 12 hours a week.',
                  author: 'Rohan Kulkarni',
                  role: 'Director, CloudScale Consulting (Illustrative)',
                },
              ].map((t) => (
                <div key={t.author} className="rounded-2xl border border-white/10 bg-[#080B14] p-6">
                  <p className="text-sm leading-relaxed text-slate-200">&quot;{t.quote}&quot;</p>
                  <p className="mt-4 text-sm font-bold text-white">{t.author}</p>
                  <p className="text-xs text-[#94A3B8]">{t.role}</p>
                </div>
              ))}
            </div>

            {/* Insights */}
            <h3 className="mt-14 text-xl font-bold text-white">Agency Growth Insights</h3>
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
                  title: 'Building an AI-First CRM Workflow for B2B Service Teams',
                  tag: 'AI Copilot',
                  read: '6 min read',
                },
              ].map((post) => (
                <button
                  key={post.title}
                  onClick={() => setSelectedInsight(post)}
                  className="text-left rounded-2xl border border-white/10 bg-[#111827] p-5 transition hover:border-cyan-400/40"
                >
                  <span className="text-xs font-semibold text-[#22D3EE]">{post.tag} · {post.read}</span>
                  <p className="mt-2 font-semibold text-white">{post.title}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-violet-400">
                    Read insight <ArrowRight className="h-3 w-3" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 12. FAQ */}
        <section className="py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl font-bold">Frequently Asked Questions</h2>
            <div className="mt-10 space-y-3">
              {FAQS.map((item, idx) => (
                <div key={item.q} className="rounded-xl border border-white/10 bg-[#111827]">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    aria-expanded={openFaq === idx}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-white sm:text-base"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`h-4 w-4 text-[#22D3EE] transition ${openFaq === idx ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === idx && (
                    <div className="border-t border-white/5 px-5 py-4 text-sm leading-relaxed text-[#94A3B8]">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 13. FINAL CTA + VALIDATED DEMO FORM */}
        <section className="pb-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-violet-500/30 bg-gradient-to-br from-[#111827] via-[#171230] to-[#080B14] p-8 sm:p-12">
              <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
                <div>
                  <h2 className="text-3xl font-extrabold sm:text-4xl">
                    Your Agency Deserves a Better Way to Work.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                    Join 2,400+ modern agencies running leads, projects, client portals, and finances in one place. Book a personalized walkthrough or claim early access.
                  </p>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-3 rounded-2xl border border-white/10 bg-[#080B14]/80 p-5">
                  {formSuccess ? (
                    <div className="py-6 text-center">
                      <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                      <p className="mt-3 font-bold text-white">Request Received!</p>
                      <p className="mt-1 text-xs text-[#94A3B8]">Our onboarding team will reach out within 2 business hours.</p>
                    </div>
                  ) : (
                    <>
                      <input
                        type="text"
                        placeholder="Full Name"
                        aria-label="Full Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-2.5 text-sm text-white placeholder-[#94A3B8] focus:border-[#8B5CF6] focus:outline-none"
                      />
                      <input
                        type="email"
                        placeholder="Work Email"
                        aria-label="Work Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-2.5 text-sm text-white placeholder-[#94A3B8] focus:border-[#8B5CF6] focus:outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Agency / Company Name"
                        aria-label="Agency or Company Name"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-2.5 text-sm text-white placeholder-[#94A3B8] focus:border-[#8B5CF6] focus:outline-none"
                      />
                      {formError && <p className="text-xs text-rose-400">{formError}</p>}
                      <button
                        type="submit"
                        className="w-full rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] py-3 text-sm font-semibold text-white transition hover:brightness-110"
                      >
                        Book a Demo / Get Early Access
                      </button>
                    </>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 14. COMPREHENSIVE FOOTER */}
      <footer className="border-t border-white/10 bg-[#05070E] pt-16 pb-10 text-sm text-[#94A3B8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 text-white">
                <Sparkles className="h-5 w-5 text-[#22D3EE]" />
                <span className="text-lg font-bold">AgencyOS</span>
              </div>
              <p className="mt-3 max-w-sm text-xs leading-relaxed">
                The AI-powered operating system for modern agencies. Unify CRM, project delivery, white-label client portals, and multi-currency invoicing.
              </p>
              <div className="mt-4 space-y-1.5 text-xs">
                <p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-[#22D3EE]" /> hello@agencyos.io</p>
                <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-[#22D3EE]" /> +1 (415) 890-4321 · +91 80 4568 9210</p>
                <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-[#22D3EE]" /> San Francisco, CA & Bengaluru, IN</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white">Solutions</h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li><a href="#features" className="hover:text-white">Smart CRM & Pipeline</a></li>
                <li><a href="#features" className="hover:text-white">Client Portals</a></li>
                <li><a href="#features" className="hover:text-white">Workflow Automation</a></li>
                <li><a href="#pricing" className="hover:text-white">Pricing (USD & INR)</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white">Industries We Serve</h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li><a href="#solutions" className="hover:text-white">Marketing & Creative Agencies</a></li>
                <li><a href="#solutions" className="hover:text-white">Software & AI Studios</a></li>
                <li><a href="#solutions" className="hover:text-white">Education & EdTech</a></li>
                <li><a href="#solutions" className="hover:text-white">Healthcare & FinTech</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white">Social & Connect</h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li><a href="#top" className="hover:text-white">LinkedIn</a></li>
                <li><a href="#top" className="hover:text-white">X (Twitter)</a></li>
                <li><a href="#top" className="hover:text-white">YouTube</a></li>
                <li><a href="#top" className="hover:text-white">GitHub</a></li>
              </ul>
            </div>
          </div>

          {/* Legal Links */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs">
            <div className="flex flex-wrap gap-4">
              {Object.keys(LEGAL_CONTENT).map((doc) => (
                <button
                  key={doc}
                  onClick={() => setLegalModal(doc)}
                  className="transition hover:text-white"
                >
                  {doc}
                </button>
              ))}
            </div>
            <p className="text-slate-400">
              © {new Date().getFullYear()} AgencyOS Inc. All rights reserved. · Built by <span className="font-semibold text-[#22D3EE]">AgencyOS Engineering</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 rounded-full bg-[#8B5CF6] p-3 text-white shadow-lg shadow-violet-500/30 transition hover:scale-110"
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {/* Demo / Early Access Modal */}
      {demoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Book Your AgencyOS Demo"
        >
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#111827] p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Book Your AgencyOS Demo</h3>
              <button onClick={() => setDemoModal(false)} className="text-[#94A3B8] hover:text-white" aria-label="Close modal"><X className="h-5 w-5" /></button>
            </div>
            <p className="mt-1 text-xs text-[#94A3B8]">Get a tailored 15-minute walkthrough + 14-day early access.</p>
            <form onSubmit={handleFormSubmit} className="mt-4 space-y-3">
              {formSuccess ? (
                <div className="py-4 text-center">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-400" />
                  <p className="mt-2 font-semibold text-white">You&apos;re on the list!</p>
                </div>
              ) : (
                <>
                  <input
                    type="text"
                    placeholder="Full Name"
                    aria-label="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2.5 text-sm text-white"
                  />
                  <input
                    type="email"
                    placeholder="Work Email"
                    aria-label="Work Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2.5 text-sm text-white"
                  />
                  <input
                    type="text"
                    placeholder="Agency / Company Name"
                    aria-label="Agency or Company Name"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2.5 text-sm text-white"
                  />
                  {formError && <p className="text-xs text-rose-400">{formError}</p>}
                  <button type="submit" className="w-full rounded-xl bg-[#8B5CF6] py-2.5 text-sm font-semibold text-white">
                    Confirm Demo Request
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Legal Policy Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={legalModal}
        >
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#111827] p-6">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-lg font-bold text-white">
                <FileText className="h-4 w-4 text-[#22D3EE]" /> {legalModal}
              </h3>
              <button onClick={() => setLegalModal(null)} className="text-[#94A3B8] hover:text-white" aria-label="Close modal"><X className="h-5 w-5" /></button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">{LEGAL_CONTENT[legalModal]}</p>
            <button
              onClick={() => setLegalModal(null)}
              className="mt-6 w-full rounded-xl border border-white/10 bg-[#080B14] py-2 text-xs font-semibold text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Insight Preview Modal */}
      {selectedInsight && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedInsight.title}
        >
          <div className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#111827] p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#22D3EE]">{selectedInsight.tag} · {selectedInsight.read}</span>
              <button onClick={() => setSelectedInsight(null)} className="text-[#94A3B8] hover:text-white" aria-label="Close modal"><X className="h-5 w-5" /></button>
            </div>
            <h3 className="mt-2 text-xl font-bold text-white">{selectedInsight.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
              High-performing agencies standardize their lead-to-delivery handoff using automated templates, unified client portals, and real-time margin tracking—eliminating manual status meetings and protecting profitability.
            </p>
            <button
              onClick={() => { setSelectedInsight(null); openDemoModal(); }}
              className="mt-6 w-full rounded-xl bg-[#8B5CF6] py-2.5 text-sm font-semibold text-white"
            >
              See This Workflow Live in AgencyOS
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
