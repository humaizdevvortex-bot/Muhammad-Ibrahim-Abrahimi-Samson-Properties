import { useState, FormEvent } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  AGENT_PROFILE,
  ADVISORY_SERVICES,
  COMMUNITY_GUIDES,
  CommunityFilter,
  PROPERTY_SHOWCASES,
  PropertyShowcase,
} from './data/realEstateData';
import { CREATIVE_SERVICES, PROFILE_PORTRAIT } from './data/profileData';
import { Header } from './components/Header';
import { BrandMark } from './components/BrandMark';
import { SafeImage } from './components/SafeImage';
import { PropertyModal } from './components/PropertyModal';
import { MortgageEstimator } from './components/MortgageEstimator';
import { EngineeringSection } from './components/EngineeringSection';
import { ReviewsAndFaqSection } from './components/ReviewsAndFaqSection';

const FILTER_OPTIONS: CommunityFilter[] = [
  'All',
  'Potomac Shores',
  'Lake Ridge',
  'Occoquan',
  'Woodbridge',
];

type InquiryType =
  | 'Real Estate Advisory'
  | 'Creative & Design Services'
  | 'Bioengineering & Research'
  | 'General Inquiry';

const INQUIRY_TYPES: InquiryType[] = [
  'Real Estate Advisory',
  'Creative & Design Services',
  'Bioengineering & Research',
  'General Inquiry',
];

type RealEstateToolTab = 'communities' | 'estimator' | 'advisory';

const MARQUEE_ITEMS = [
  'Biomedical Engineering (BS/MS)',
  'Virginia REALTOR® · Samson Properties',
  'Handshake AI Project Contributor',
  'George Mason University',
  '3D & Interior Design',
  'Event Photography & Video',
  'Woodbridge & Fairfax, VA',
];

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export default function App() {
  const [selectedFilter, setSelectedFilter] = useState<CommunityFilter>('All');
  const [activeCommunityId, setActiveCommunityId] = useState<string>(COMMUNITY_GUIDES[0].id);
  const [activeRealEstateTool, setActiveRealEstateTool] =
    useState<RealEstateToolTab>('communities');
  const [activeProperty, setActiveProperty] = useState<PropertyShowcase | null>(null);

  // Consultation form state
  const [inquiryType, setInquiryType] = useState<InquiryType>('Real Estate Advisory');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [timeline, setTimeline] = useState('1–3 Months');
  const [referenceNote, setReferenceNote] = useState('');
  const [message, setMessage] = useState('');
  const [formErrors, setFormErrors] = useState<{
    fullName?: string;
    email?: string;
    phone?: string;
  }>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    inquiryType: InquiryType;
    email: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const filteredProperties =
    selectedFilter === 'All'
      ? PROPERTY_SHOWCASES
      : PROPERTY_SHOWCASES.filter((p) => p.neighborhood === selectedFilter);

  const activeCommunity =
    COMMUNITY_GUIDES.find((c) => c.id === activeCommunityId) ?? COMMUNITY_GUIDES[0];

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePropertyInquiry = (property: PropertyShowcase) => {
    setActiveProperty(null);
    setSubmittedRecord(null);
    setInquiryType('Real Estate Advisory');
    setReferenceNote(
      `${property.title} (${property.locationLabel} · ${currencyFormatter.format(property.price)})`
    );
    setMessage(
      `I would like additional details and availability for ${property.title} in ${property.neighborhood}.`
    );
    scrollToContact();
  };

  const handleCreativeProposal = (serviceTitle: string) => {
    setSubmittedRecord(null);
    setInquiryType('Creative & Design Services');
    setReferenceNote(`Service Proposal: ${serviceTitle}`);
    setMessage(
      `I would like to discuss pricing and availability for ${serviceTitle} in the Fairfax / Northern Virginia area.`
    );
    scrollToContact();
  };

  const handleApplyEstimatorBudget = (estimatedBudget: number) => {
    setSubmittedRecord(null);
    setInquiryType('Real Estate Advisory');
    setReferenceNote(`Target Purchase Budget: ${currencyFormatter.format(estimatedBudget)}`);
    setMessage(
      `I am exploring Northern Virginia homes around ${currencyFormatter.format(
        estimatedBudget
      )} and would like to schedule a buyer strategy consultation.`
    );
    scrollToContact();
  };

  const handleDownloadVCard = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Abrahimi;Muhammad Ibrahim;;;',
      `FN:${AGENT_PROFILE.name}`,
      `ORG:${AGENT_PROFILE.brokerage} · George Mason University`,
      'TITLE:Biomedical Engineer (BS/MS) & Virginia REALTOR®',
      `TEL;TYPE=WORK,VOICE:${AGENT_PROFILE.phoneDisplay}`,
      `EMAIL;TYPE=PREF,INTERNET:${AGENT_PROFILE.email}`,
      'ADR;TYPE=WORK:;;4500 Pond Way STE 100;Woodbridge;VA;22192;United States',
      'END:VCARD',
    ].join('\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Muhammad-Ibrahim-Abrahimi.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadLogoSvg = () => {
    const link = document.createElement('a');
    link.href = '/favicon.svg';
    link.download = 'Muhammad-Ibrahim-Abrahimi-Logo.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(AGENT_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      window.location.href = `mailto:${AGENT_PROFILE.email}`;
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors: { fullName?: string; email?: string; phone?: string } = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length > 0 && digits.length < 10) {
      errors.phone = 'Please enter a 10-digit phone number or leave blank.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setSubmittedRecord({
      name: fullName.trim(),
      inquiryType,
      email: email.trim(),
    });
  };

  const mailtoInquiryHref = (() => {
    const subject = encodeURIComponent(
      `${inquiryType} — ${fullName || 'Prospective Client'}`
    );
    const body = encodeURIComponent(
      [
        `Hello ${AGENT_PROFILE.name},`,
        '',
        `Inquiry Category: ${inquiryType}`,
        referenceNote ? `Reference: ${referenceNote}` : '',
        `Timeline: ${timeline}`,
        phone ? `Phone: ${phone}` : '',
        '',
        message || 'I would like to connect and schedule a conversation.',
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:${AGENT_PROFILE.email}?subject=${subject}&body=${body}`;
  })();

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-white text-slate-900">
        <Header onContactClick={scrollToContact} />

        <main>
          {/* 1. HERO BANNER — BRIGHT LUMINOUS WHITE & SOFT SLATE-BLUE */}
          <section className="relative overflow-hidden bg-gradient-to-br from-[#F8FBFF] via-white to-[#F1F6FA] text-slate-900 border-b border-slate-200">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -left-24 w-[580px] h-[580px] rounded-full bg-[radial-gradient(circle,rgba(13,92,117,0.08)_0%,transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 w-[620px] h-[620px] rounded-full bg-[radial-gradient(circle,rgba(15,35,60,0.06)_0%,transparent_68%)]"
            />

            <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-10 pb-14 lg:pt-16 lg:pb-18">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                {/* Left Typographic Narrative */}
                <div className="lg:col-span-7 flex flex-col justify-between py-2">
                  <div className="space-y-6">
                    <motion.p
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="text-sm font-semibold text-[#0D5C75]"
                    >
                      Fairfax &amp; Woodbridge, Virginia · George Mason University ·{' '}
                      {AGENT_PROFILE.brokerage}
                    </motion.p>

                    <motion.h1
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                      className="font-display text-[clamp(2.35rem,4.2vw,3.85rem)] leading-[1.06] tracking-tight font-medium text-[#0F233C] text-balance max-w-2xl"
                    >
                      Bioengineering Rigor, Virginia Real Estate &amp; Spatial Design.
                    </motion.h1>

                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      aria-hidden="true"
                      className="h-[2px] w-32 origin-left bg-gradient-to-r from-[#0F233C] to-[#0D5C75]"
                    />

                    <motion.p
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl"
                    >
                      I am{' '}
                      <span className="font-semibold text-[#0F233C]">{AGENT_PROFILE.name}</span>—a
                      Biomedical Engineering (BS/MS) student at George Mason University, AI Project
                      Contributor at Handshake AI, Virginia REALTOR® with Samson Properties, and
                      multidisciplinary visual &amp; 3D designer.
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-wrap items-center gap-4 pt-2"
                    >
                      <motion.button
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={scrollToContact}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-[#0F233C] to-[#0D5C75] hover:from-[#163357] hover:to-[#0F766E] rounded-md shadow-md shadow-[#0F233C]/15 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F233C]"
                      >
                        <span>Start a Conversation</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>

                      <motion.a
                        href="#real-estate"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-[#0F233C] bg-gradient-to-r from-[#EEF4FA] to-[#E6F1F5] hover:from-[#0F233C] hover:to-[#0D5C75] hover:text-white border border-[#0D5C75]/25 hover:border-transparent rounded-md shadow-xs transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F233C]"
                      >
                        Real Estate Practice
                      </motion.a>

                      <button
                        type="button"
                        onClick={handleDownloadVCard}
                        className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium text-slate-700 hover:text-[#0D5C75] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Download className="w-4 h-4" />
                        <span>Save Contact (.vcf)</span>
                      </button>
                    </motion.div>
                  </div>

                  {/* Direct Contact Strip — Unified Icon Color */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.32 }}
                    className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-slate-600"
                  >
                    <a
                      href={AGENT_PROFILE.phoneHref}
                      className="inline-flex items-center gap-2 font-semibold text-[#0F233C] hover:text-[#0D5C75] transition-colors tabular-nums whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4 text-[#0D5C75]" />
                      <span>{AGENT_PROFILE.phoneDisplay}</span>
                    </a>
                    <a
                      href={`mailto:${AGENT_PROFILE.email}`}
                      className="inline-flex items-center gap-2 font-semibold text-[#0F233C] hover:text-[#0D5C75] transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4 text-[#0D5C75]" />
                      <span>{AGENT_PROFILE.email}</span>
                    </a>
                    <span className="inline-flex items-center gap-2 text-slate-600 whitespace-nowrap">
                      <MapPin className="w-4 h-4 text-[#0D5C75]" />
                      <span>Fairfax &amp; Woodbridge, VA</span>
                    </span>
                  </motion.div>
                </div>

                {/* Right Portrait Visual Column */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5 flex items-center justify-center"
                >
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full max-w-[400px] lg:max-w-none aspect-[3/4] max-h-[500px] rounded-xl overflow-hidden bg-[#18202C] border border-slate-200 shadow-xl shadow-slate-900/10 group"
                  >
                    <img
                      src={PROFILE_PORTRAIT}
                      alt="Portrait of Muhammad Ibrahim Abrahimi"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F233C]/90 via-[#0F233C]/35 to-transparent p-5 sm:p-6">
                      <p className="text-xs font-medium text-sky-200">
                        Biomedical Engineer · Virginia REALTOR®
                      </p>
                      <p className="font-display text-lg sm:text-xl font-medium text-white mt-0.5">
                        {AGENT_PROFILE.name}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              {/* Full-Width 4-Column Discipline Strip — Unified Brand Accent */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-xs">
                  <p className="text-xs font-semibold text-[#0D5C75]">Academic Focus</p>
                  <p className="text-sm font-semibold text-[#0F233C] mt-1">
                    Bioengineering (BS/MS)
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    George Mason University · Class of 2026
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-xs">
                  <p className="text-xs font-semibold text-[#0D5C75]">Real Estate Brokerage</p>
                  <p className="text-sm font-semibold text-[#0F233C] mt-1">
                    Virginia REALTOR® · {AGENT_PROFILE.brokerage}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">4500 Pond Way STE 100, Woodbridge</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-xs">
                  <p className="text-xs font-semibold text-[#0D5C75]">
                    AI &amp; Institutional Research
                  </p>
                  <p className="text-sm font-semibold text-[#0F233C] mt-1">
                    Handshake AI &amp; GMU OSCAR
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Task evaluation, rubrics &amp; data analytics
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-xs">
                  <p className="text-xs font-semibold text-[#0D5C75]">Design &amp; Media Studio</p>
                  <p className="text-sm font-semibold text-[#0F233C] mt-1">
                    3D, Interiors, Photo &amp; Video
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">Remote or in-person · Fairfax, VA</p>
                </div>
              </motion.div>
            </div>
          </section>

          {/* EDITORIAL ANIMATED MARQUEE RIBBON */}
          <div
            aria-hidden="true"
            className="overflow-hidden bg-gradient-to-r from-[#0F233C] to-[#0D5C75] py-3.5 text-xs font-medium tracking-wide text-white"
          >
            <div className="animate-marquee">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, idx) => (
                <span
                  key={`${label}-${idx}`}
                  className="inline-flex items-center px-6 whitespace-nowrap"
                >
                  <span className="text-sky-300 mr-6">◆</span>
                  <span>{label}</span>
                </span>
              ))}
            </div>
          </div>

          {/* 2. BIOENGINEERING, RESEARCH & ACADEMIC BACKGROUND (SLATE #F1F5F9) */}
          <EngineeringSection />

          {/* 3. VIRGINIA REAL ESTATE ADVISORY (CRISP WHITE #FFFFFF) */}
          <section
            id="real-estate"
            className="bg-white text-slate-900 border-b border-slate-200 py-16 lg:py-24"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-14">
              {/* Header & Neighborhood Filter */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200"
                >
                  <div className="max-w-2xl">
                    <p className="text-sm font-semibold text-[#0D5C75]">
                      {AGENT_PROFILE.brokerage} · {AGENT_PROFILE.fullAddress}
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#0F233C] mt-2 text-balance">
                      Northern Virginia Real Estate Advisory
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                      Analytical property valuation, clear contract negotiation, and neighborhood
                      guidance across Woodbridge, Potomac Shores, Lake Ridge, Occoquan, and Fairfax
                      County.
                    </p>
                  </div>

                  <div
                    role="group"
                    aria-label="Filter properties by neighborhood"
                    className="flex flex-wrap items-center gap-1 p-1 bg-[#F8FAFC] border border-slate-200 rounded-lg self-start lg:self-auto"
                  >
                    {FILTER_OPTIONS.map((option) => {
                      const active = selectedFilter === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedFilter(option)}
                          className={`relative px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                            active ? 'text-white' : 'text-slate-600 hover:text-[#0F233C]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="property-filter-indicator"
                              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                              className="absolute inset-0 rounded-md bg-gradient-to-r from-[#0F233C] to-[#0D5C75]"
                            />
                          )}
                          <span className="relative z-10">
                            {option === 'All' ? 'All Areas' : option}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>

                {/* Property Showcase Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10">
                  <AnimatePresence mode="popLayout">
                    {filteredProperties.map((property, idx) => (
                      <motion.article
                        key={property.id}
                        layout
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        viewport={{ once: true, amount: 0.12 }}
                        transition={{ duration: 0.35, delay: idx * 0.06 }}
                        whileHover={{ y: -5 }}
                        className="group border border-slate-200 hover:border-[#0D5C75]/50 rounded-xl overflow-hidden bg-white flex flex-col justify-between transition-colors duration-200 shadow-xs"
                      >
                        <div>
                          <button
                            type="button"
                            onClick={() => setActiveProperty(property)}
                            className="block w-full aspect-[4/3] overflow-hidden bg-slate-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F233C]"
                            aria-label={`View details for ${property.title}`}
                          >
                            <SafeImage
                              src={property.image}
                              alt={property.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                              fallbackTitle={property.title}
                            />
                          </button>

                          <div className="p-6 space-y-3">
                            <div className="flex items-baseline justify-between gap-4">
                              <p className="text-xs font-semibold text-[#0D5C75]">
                                {property.locationLabel}
                              </p>
                              <p className="text-lg font-semibold text-[#0F233C] tabular-nums shrink-0">
                                {currencyFormatter.format(property.price)}
                              </p>
                            </div>

                            <h3 className="font-display text-2xl font-medium text-[#0F233C]">
                              <button
                                type="button"
                                onClick={() => setActiveProperty(property)}
                                className="text-left hover:text-[#0D5C75] transition-colors cursor-pointer"
                              >
                                {property.title}
                              </button>
                            </h3>

                            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 tabular-nums">
                              <span>{property.beds} Beds</span>
                              <span aria-hidden="true">·</span>
                              <span>{property.baths} Baths</span>
                              <span aria-hidden="true">·</span>
                              <span>{property.sqft.toLocaleString()} Sq Ft</span>
                              <span aria-hidden="true">·</span>
                              <span>{property.propertyType}</span>
                            </div>

                            <p className="text-sm text-slate-600 leading-relaxed pt-1">
                              {property.summary}
                            </p>
                          </div>
                        </div>

                        <div className="px-6 py-4 bg-[#F8FAFC] border-t border-slate-200 flex items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => setActiveProperty(property)}
                            className="text-sm font-medium text-slate-700 hover:text-[#0F233C] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            View Brief
                          </button>
                          <button
                            type="button"
                            onClick={() => handlePropertyInquiry(property)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-[#0F233C] to-[#0D5C75] hover:from-[#163357] hover:to-[#0F766E] rounded-md transition-all cursor-pointer whitespace-nowrap"
                          >
                            <span>Inquire About Area</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Integrated Real Estate Planning Tools */}
              <div className="border-t border-slate-200 pt-12 space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#0F233C]">
                      Buyer &amp; Seller Planning Suite
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Explore local neighborhoods, calculate monthly payments, or review
                      representation pillars.
                    </p>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Real estate planning tools"
                    className="flex flex-wrap items-center gap-1 p-1 bg-[#F8FAFC] border border-slate-200 rounded-lg self-start sm:self-auto"
                  >
                    {(
                      [
                        { id: 'communities', label: 'Community Guides' },
                        { id: 'estimator', label: 'Payment Estimator' },
                        { id: 'advisory', label: 'Advisory Process' },
                      ] as { id: RealEstateToolTab; label: string }[]
                    ).map((tab) => {
                      const active = activeRealEstateTool === tab.id;
                      return (
                        <button
                          key={tab.id}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => setActiveRealEstateTool(tab.id)}
                          className={`relative px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            active ? 'text-white' : 'text-slate-600 hover:text-[#0F233C]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="planning-suite-indicator"
                              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                              className="absolute inset-0 rounded-md bg-gradient-to-r from-[#0F233C] to-[#0D5C75]"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {activeRealEstateTool === 'communities' && (
                    <motion.div
                      key="tool-communities"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
                    >
                      <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg w-fit">
                        {COMMUNITY_GUIDES.map((guide) => (
                          <button
                            key={guide.id}
                            type="button"
                            onClick={() => setActiveCommunityId(guide.id)}
                            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                              activeCommunity.id === guide.id
                                ? 'bg-gradient-to-r from-[#0F233C] to-[#0D5C75] text-white'
                                : 'text-slate-600 hover:text-[#0F233C]'
                            }`}
                          >
                            {guide.name}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
                        <div className="lg:col-span-5 space-y-3">
                          <p className="text-xs font-semibold text-[#0D5C75] tabular-nums">
                            ZIP {activeCommunity.zipCodes} · Typical Range{' '}
                            {activeCommunity.typicalRange}
                          </p>
                          <h4 className="font-display text-2xl font-medium text-[#0F233C]">
                            {activeCommunity.name}
                          </h4>
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {activeCommunity.character}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setSubmittedRecord(null);
                              setInquiryType('Real Estate Advisory');
                              setReferenceNote(`Community Report: ${activeCommunity.name}`);
                              setMessage(
                                `I would like recent comparable sales and active listings for ${activeCommunity.name}.`
                              );
                              scrollToContact();
                            }}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D5C75] hover:text-[#0F233C] transition-colors cursor-pointer pt-1"
                          >
                            <span>Request {activeCommunity.name} Comps</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 lg:pl-6 lg:border-l lg:border-slate-200">
                          <div>
                            <p className="text-xs font-semibold text-[#0F233C]">Commute &amp; Transit</p>
                            <p className="text-sm text-slate-600 leading-relaxed mt-2">
                              {activeCommunity.commute}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-[#0F233C]">
                              Recreation &amp; Parks
                            </p>
                            <p className="text-sm text-slate-600 leading-relaxed mt-2">
                              {activeCommunity.amenities}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-[#0F233C]">Housing Stock</p>
                            <p className="text-sm text-slate-600 leading-relaxed mt-2">
                              {activeCommunity.housingStock}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeRealEstateTool === 'estimator' && (
                    <motion.div
                      key="tool-estimator"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                    >
                      <MortgageEstimator onApplyToConsultation={handleApplyEstimatorBudget} />
                    </motion.div>
                  )}

                  {activeRealEstateTool === 'advisory' && (
                    <motion.div
                      key="tool-advisory"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                      {ADVISORY_SERVICES.map((service) => (
                        <div
                          key={service.index}
                          className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 space-y-2"
                        >
                          <p className="text-xs font-semibold text-[#0D5C75] tabular-nums">
                            {service.index}.
                          </p>
                          <h4 className="text-lg font-semibold text-[#0F233C]">{service.title}</h4>
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {service.summary}
                          </p>
                          <p className="text-xs font-medium text-[#0D5C75] pt-2">
                            {service.deliverables}
                          </p>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* 4. CREATIVE & SPATIAL DESIGN SERVICES (SLATE #F1F5F9) */}
          <section
            id="creative"
            className="bg-[#F1F5F9] text-slate-900 border-b border-slate-200 py-16 lg:py-24"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5 space-y-6"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#0D5C75]">
                      Fairfax, VA · Remote or In-Person
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#0F233C] mt-2 text-balance">
                      Creative, 3D &amp; Spatial Design Services
                    </h2>
                  </div>

                  <p className="text-base text-slate-600 leading-relaxed">
                    Alongside engineering and real estate, I offer hands-on design and visual
                    production services—combining CAD/3D prototyping discipline with architectural
                    framing and storytelling.
                  </p>

                  <div className="aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs">
                    <SafeImage
                      src="/src/assets/images/interior_living_showcase_1797001574367.jpg"
                      alt="Interior and spatial design showcase in Northern Virginia"
                      className="w-full h-full object-cover"
                      fallbackTitle="Spatial & Interior Design"
                    />
                  </div>

                  <p className="text-xs text-slate-500">
                    Availability: Remote or in-person across Fairfax, Woodbridge, and Northern
                    Virginia · Custom project pricing upon scope review.
                  </p>
                </motion.div>

                <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 px-6 sm:px-8 shadow-xs">
                  {CREATIVE_SERVICES.map((item, idx) => (
                    <motion.div
                      key={item.index}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.35, delay: idx * 0.06 }}
                      className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                    >
                      <div className="space-y-1.5 max-w-xl">
                        <div className="flex items-baseline gap-3">
                          <span className="text-xs font-semibold text-[#0D5C75] tabular-nums">
                            {item.index}.
                          </span>
                          <h3 className="text-lg font-semibold text-[#0F233C] group-hover:text-[#0D5C75] transition-colors">
                            {item.title}
                          </h3>
                          <span className="text-xs text-slate-500 hidden sm:inline">
                            · {item.availability}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                        <p className="text-xs font-medium text-[#0D5C75]">{item.deliverables}</p>
                      </div>

                      <motion.button
                        type="button"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleCreativeProposal(item.title)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-[#0F233C] to-[#0D5C75] hover:from-[#163357] hover:to-[#0F766E] rounded-md transition-all cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center shadow-xs"
                      >
                        <span>Request Proposal</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </motion.button>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 5. ABOUT & BRAND IDENTITY (CRISP WHITE #FFFFFF) */}
          <section
            id="about"
            className="bg-white text-slate-900 border-b border-slate-200 py-16 lg:py-24"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5"
                >
                  <div className="h-72 sm:h-96 lg:h-full lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xs">
                    <SafeImage
                      src="/src/assets/images/advisory_consultation_suite_1797001575500.jpg"
                      alt="Consultation suite at Samson Properties in Woodbridge, Virginia"
                      className="w-full h-full object-cover"
                      fallbackTitle="Samson Properties Woodbridge Office"
                    />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-7 flex flex-col justify-between space-y-8"
                >
                  <div className="space-y-5">
                    <div className="flex items-center gap-4">
                      <BrandMark size={52} />
                      <div>
                        <p className="text-sm font-semibold text-[#0D5C75]">
                          Interdisciplinary Perspective
                        </p>
                        <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#0F233C]">
                          Science, Technology, Property &amp; People
                        </h2>
                      </div>
                    </div>

                    <p className="text-base text-slate-600 leading-relaxed">
                      Throughout my academic and professional work—from biomedical device
                      fabrication and OSCAR institutional research at George Mason University to
                      clinical volunteering at Inova Fairfax Hospital and residential brokerage with
                      Samson Properties—I focus on solving real problems with analytical clarity and
                      care.
                    </p>

                    <p className="text-base text-slate-600 leading-relaxed">
                      Whether collaborating on healthcare innovation, evaluating AI reasoning
                      systems, guiding a family through a Northern Virginia home purchase, or
                      producing 3D and visual design work, I welcome connecting with researchers,
                      engineers, founders, and clients.
                    </p>
                  </div>

                  {/* Direct Credentials & Brand Kit Box */}
                  <div className="border border-slate-200 rounded-xl p-6 bg-[#F8FAFC] space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-[#0D5C75] shrink-0 mt-1" />
                        <div>
                          <p className="font-semibold text-[#0F233C]">
                            Office &amp; Service Region
                          </p>
                          <p className="text-slate-600 mt-0.5">{AGENT_PROFILE.brokerage}</p>
                          <p className="text-slate-600">{AGENT_PROFILE.addressLine1}</p>
                          <p className="text-slate-600">{AGENT_PROFILE.addressLine2}</p>
                          <p className="text-xs text-slate-500 mt-1">
                            Also serving Fairfax, VA (Remote &amp; In-Person)
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <Phone className="w-4 h-4 text-[#0D5C75] shrink-0 mt-1" />
                          <div>
                            <p className="font-semibold text-[#0F233C]">Direct Telephone</p>
                            <a
                              href={AGENT_PROFILE.phoneHref}
                              className="text-slate-700 hover:text-[#0D5C75] underline underline-offset-2 tabular-nums"
                            >
                              {AGENT_PROFILE.phoneDisplay}
                            </a>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Mail className="w-4 h-4 text-[#0D5C75] shrink-0 mt-1" />
                          <div className="min-w-0">
                            <p className="font-semibold text-[#0F233C]">Email</p>
                            <a
                              href={`mailto:${AGENT_PROFILE.email}`}
                              className="text-slate-700 hover:text-[#0D5C75] underline underline-offset-2 break-all"
                            >
                              {AGENT_PROFILE.email}
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
                      <motion.button
                        type="button"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleDownloadVCard}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#0F233C] to-[#0D5C75] hover:from-[#163357] hover:to-[#0F766E] rounded-md transition-all cursor-pointer whitespace-nowrap shadow-xs"
                      >
                        <Download className="w-4 h-4" />
                        <span>Save Contact Card (.vcf)</span>
                      </motion.button>

                      <button
                        type="button"
                        onClick={handleDownloadLogoSvg}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:border-[#0F233C] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download Logo (.svg)</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:border-[#0F233C] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 6. REVIEWS (#F1F5F9) & FAQ (#FFFFFF) */}
          <ReviewsAndFaqSection onAskQuestionClick={scrollToContact} />

          {/* 7. UNIFIED CONSULTATION & INQUIRY FORM (SLATE #F1F5F9) */}
          <section
            id="contact"
            className="bg-[#F1F5F9] text-slate-900 py-16 lg:py-24"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5 space-y-5"
                >
                  <p className="text-sm font-semibold text-[#0D5C75]">Connect Directly</p>
                  <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#0F233C] text-balance">
                    Schedule a Consultation or Request a Proposal
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">
                    Reach out regarding Northern Virginia real estate representation, biomedical
                    engineering or AI research collaboration, or 3D and creative design work.
                  </p>

                  <div className="pt-4 border-t border-slate-200 space-y-3 text-sm text-slate-600">
                    <p>
                      <span className="font-semibold text-[#0F233C]">Office: </span>
                      {AGENT_PROFILE.fullAddress}
                    </p>
                    <p className="tabular-nums">
                      <span className="font-semibold text-[#0F233C]">Phone: </span>
                      <a
                        href={AGENT_PROFILE.phoneHref}
                        className="text-[#0D5C75] hover:text-[#0F233C] underline underline-offset-2 transition-colors font-medium"
                      >
                        {AGENT_PROFILE.phoneDisplay}
                      </a>
                    </p>
                    <p>
                      <span className="font-semibold text-[#0F233C]">Email: </span>
                      <a
                        href={`mailto:${AGENT_PROFILE.email}`}
                        className="text-[#0D5C75] hover:text-[#0F233C] underline underline-offset-2 transition-colors font-medium"
                      >
                        {AGENT_PROFILE.email}
                      </a>
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm"
                >
                  {submittedRecord ? (
                    <div className="py-8 space-y-5">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-[#0D5C75] shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-display text-2xl font-medium text-[#0F233C]">
                            Inquiry Prepared
                          </h3>
                          <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                            Thank you, {submittedRecord.name}. Your{' '}
                            <span className="font-semibold text-[#0F233C]">
                              {submittedRecord.inquiryType}
                            </span>{' '}
                            details are ready for {AGENT_PROFILE.name}.
                          </p>
                        </div>
                      </div>

                      <div className="bg-[#F8FAFC] border border-slate-200 rounded-md p-4 text-sm text-slate-700">
                        <p>
                          For direct scheduling, call{' '}
                          <a
                            href={AGENT_PROFILE.phoneHref}
                            className="font-semibold text-[#0F233C] underline tabular-nums"
                          >
                            {AGENT_PROFILE.phoneDisplay}
                          </a>{' '}
                          or open your message pre-filled in your email client below.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <a
                          href={mailtoInquiryHref}
                          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#0F233C] to-[#0D5C75] hover:opacity-95 rounded-md transition-all"
                        >
                          <Mail className="w-4 h-4" />
                          <span>Send via Email App</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedRecord(null);
                            setReferenceNote('');
                            setMessage('');
                          }}
                          className="px-5 py-3 text-sm font-medium text-slate-700 border border-slate-300 hover:border-[#0F233C] rounded-md transition-colors cursor-pointer"
                        >
                          Submit Another Inquiry
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} noValidate className="space-y-6">
                      <div>
                        <p className="text-xs font-semibold text-slate-700 mb-2.5">
                          Inquiry Topic
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {INQUIRY_TYPES.map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setInquiryType(type)}
                              className={`px-3 py-2.5 text-xs font-semibold rounded-md border transition-all cursor-pointer truncate ${
                                inquiryType === type
                                  ? 'bg-gradient-to-r from-[#0F233C] to-[#0D5C75] text-white border-transparent shadow-xs'
                                  : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-[#0F233C]'
                              }`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>

                      {referenceNote && (
                        <div className="flex items-center justify-between gap-4 px-4 py-3 bg-[#F1F5F9] border border-slate-200 rounded-md text-xs text-[#0D5C75]">
                          <span className="truncate font-semibold">{referenceNote}</span>
                          <button
                            type="button"
                            onClick={() => setReferenceNote('')}
                            className="text-slate-600 hover:text-[#0F233C] font-medium shrink-0 cursor-pointer"
                          >
                            Clear
                          </button>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="full-name"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Full Name
                          </label>
                          <input
                            id="full-name"
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Your full name"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F233C] focus:ring-1 focus:ring-[#0F233C]"
                          />
                          {formErrors.fullName && (
                            <p className="text-xs text-red-700 mt-1" role="alert">
                              {formErrors.fullName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="email-address"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Email Address
                          </label>
                          <input
                            id="email-address"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F233C] focus:ring-1 focus:ring-[#0F233C]"
                          />
                          {formErrors.email && (
                            <p className="text-xs text-red-700 mt-1" role="alert">
                              {formErrors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="phone-number"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Phone Number (Optional)
                          </label>
                          <input
                            id="phone-number"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="(571) 000-0000"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 tabular-nums focus:outline-none focus:border-[#0F233C] focus:ring-1 focus:ring-[#0F233C]"
                          />
                          {formErrors.phone && (
                            <p className="text-xs text-red-700 mt-1" role="alert">
                              {formErrors.phone}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="timeline"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Target Timeline
                          </label>
                          <select
                            id="timeline"
                            value={timeline}
                            onChange={(e) => setTimeline(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:border-[#0F233C] focus:ring-1 focus:ring-[#0F233C]"
                          >
                            <option value="Immediately">Immediately</option>
                            <option value="1–3 Months">1–3 Months</option>
                            <option value="3–6 Months">3–6 Months</option>
                            <option value="Flexible / Exploratory">Flexible / Exploratory</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-message"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Project or Consultation Details
                        </label>
                        <textarea
                          id="inquiry-message"
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Share details about your real estate goals, design scope, or engineering collaboration."
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F233C] focus:ring-1 focus:ring-[#0F233C]"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                        <p className="text-xs text-slate-500">
                          Direct response from {AGENT_PROFILE.name}.
                        </p>
                        <motion.button
                          type="submit"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.98 }}
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#0F233C] to-[#0D5C75] hover:from-[#163357] hover:to-[#0F766E] rounded-md transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F233C]"
                        >
                          <span>Send Inquiry</span>
                          <ArrowRight className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </form>
                  )}
                </motion.div>
              </div>
            </div>
          </section>
        </main>

        {/* GROUNDED NAVY FOOTER */}
        <footer className="bg-[#0F233C] text-slate-300 border-t border-white/10 py-12">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-white/10">
              <div className="space-y-3 max-w-md">
                <div className="inline-flex items-center gap-3">
                  <BrandMark size={30} />
                  <p className="font-display text-xl font-medium text-white">
                    {AGENT_PROFILE.name}
                  </p>
                </div>
                <p className="text-sm text-slate-300">
                  Biomedical Engineering (BS/MS) · Virginia REALTOR® at {AGENT_PROFILE.brokerage}
                </p>
                <p className="text-sm text-slate-400">{AGENT_PROFILE.fullAddress}</p>
                <p className="text-sm text-slate-200 tabular-nums">
                  <a href={AGENT_PROFILE.phoneHref} className="hover:text-sky-200">
                    {AGENT_PROFILE.phoneDisplay}
                  </a>
                  <span className="mx-2 text-slate-500" aria-hidden="true">
                    ·
                  </span>
                  <a href={`mailto:${AGENT_PROFILE.email}`} className="hover:text-sky-200">
                    {AGENT_PROFILE.email}
                  </a>
                </p>
              </div>

              <nav
                aria-label="Footer Navigation"
                className="flex flex-wrap items-center gap-6 text-sm text-slate-300"
              >
                <a href="#engineering" className="hover:text-white transition-colors">
                  Engineering
                </a>
                <a href="#real-estate" className="hover:text-white transition-colors">
                  Real Estate
                </a>
                <a href="#creative" className="hover:text-white transition-colors">
                  Creative
                </a>
                <a href="#about" className="hover:text-white transition-colors">
                  About
                </a>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Reviews
                </a>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </nav>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
              <p>
                © {new Date().getFullYear()} {AGENT_PROFILE.name}. All rights reserved.
              </p>
              <p>
                Equal Housing Opportunity · {AGENT_PROFILE.brokerage} · Fairfax &amp; Woodbridge, VA
              </p>
            </div>
          </div>
        </footer>

        <PropertyModal
          property={activeProperty}
          onClose={() => setActiveProperty(null)}
          onInquire={handlePropertyInquiry}
        />
      </div>
    </MotionConfig>
  );
}
