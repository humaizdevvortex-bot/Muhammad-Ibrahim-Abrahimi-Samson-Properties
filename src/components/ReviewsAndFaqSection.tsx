import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ArrowRight } from 'lucide-react';

type DomainCategory = 'All' | 'Real Estate' | 'Creative & Design' | 'Engineering & Research';

interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  roleOrContext: string;
  category: Exclude<DomainCategory, 'All'>;
  locationOrOrg: string;
  outcome: string;
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: Exclude<DomainCategory, 'All'>;
}

const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote:
      'We started our Woodbridge search unsure how to weigh HOA fees, VRE commute times, and older colonial maintenance costs. Muhammad broke down comparable sales neighborhood by neighborhood and helped us secure our Lake Ridge home under asking with clear inspection terms.',
    author: 'Tariq & Nadia Mansoor',
    roleOrContext: 'Homebuyers · Lake Ridge',
    category: 'Real Estate',
    locationOrOrg: 'Woodbridge, VA 22192',
    outcome: 'Closed on 4-bed single-family home · 28 days from offer to settlement',
  },
  {
    id: 'rev-2',
    quote:
      'Preparing our townhome for sale felt overwhelming while relocating out of state. Muhammad guided our pre-listing staging, coordinated crisp visual presentation, and priced the home against active Occoquan inventory so we went under contract the first week.',
    author: 'Rachel Kowalski',
    roleOrContext: 'Home Seller · Occoquan Corridor',
    category: 'Real Estate',
    locationOrOrg: 'Samson Properties Client',
    outcome: 'Multiple offers within 6 days · Smooth remote closing',
  },
  {
    id: 'rev-3',
    quote:
      'During our four-month prosthetic hand build at George Mason University, Muhammad anchored our MATLAB linkage optimization and 3D-printed prototyping schedule. Whenever physical tolerances drifted, he calmly isolated the mechanical bottleneck and kept the team on track.',
    author: 'Daniel Okafor',
    roleOrContext: 'Bioengineering Capstone Teammate',
    category: 'Engineering & Research',
    locationOrOrg: 'GMU College of Engineering and Computing',
    outcome: 'Delivered functional hybrid polymer-metal prototype on schedule',
  },
  {
    id: 'rev-4',
    quote:
      'We needed both 3D spatial layout options for an open-concept living area and event photography for our community reception in Fairfax. Muhammad delivered clean rendered floor options within a week and captured natural, well-composed coverage on site.',
    author: 'Samira Haddad',
    roleOrContext: 'Private Design & Event Client',
    category: 'Creative & Design',
    locationOrOrg: 'Fairfax, VA',
    outcome: 'Completed 3D interior layout study & full event gallery',
  },
];

const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Real Estate',
    question: 'Which areas of Virginia do you serve as a REALTOR® with Samson Properties?',
    answer:
      'My real estate practice is anchored at Samson Properties’ Woodbridge office (4500 Pond Way, Suite 100, Woodbridge, VA 22192) and serves buyers, sellers, and investors across Prince William County (Woodbridge, Potomac Shores, Lake Ridge, Occoquan, Montclair, Dumfries), Fairfax County, and the broader Northern Virginia corridor.',
  },
  {
    id: 'faq-2',
    category: 'Real Estate',
    question: 'How does your engineering and data background help homebuyers and sellers?',
    answer:
      'Real estate decisions benefit from disciplined analysis. Rather than relying on surface estimates, I evaluate micro-neighborhood price-per-square-foot trends, days-on-market absorption, HOA/condo reserve structures, and structural inspection findings so you make offers or set listing prices with clear numbers.',
  },
  {
    id: 'faq-3',
    category: 'Real Estate',
    question: 'Can we meet in person at your Woodbridge office or start with a virtual consultation?',
    answer:
      'Both options are available. You can schedule an in-person consultation at 4500 Pond Way STE 100 in Woodbridge, meet near Fairfax, or start with a video call to review neighborhood comparables, pre-approval readiness, or a home valuation.',
  },
  {
    id: 'faq-4',
    category: 'Creative & Design',
    question: 'How is pricing structured for 3D design, interior/landscape design, photography, and video editing?',
    answer:
      'Creative and design projects are quoted per scope rather than flat one-size packages. Whether you need a 3D CAD concept, pre-listing interior layout, curb-appeal landscape plan, event photography coverage in Fairfax, or edited video reels, reach out via the contact form with your timeline and goals for a custom proposal.',
  },
  {
    id: 'faq-5',
    category: 'Creative & Design',
    question: 'Do you offer creative and design services remotely outside Northern Virginia?',
    answer:
      'Yes. 3D design, interior layout planning, and video editing are available remotely nationwide, while event photography, in-person interior walkthroughs, and landscape design consultations are available across Fairfax, Woodbridge, and the D.C. metro region.',
  },
  {
    id: 'faq-6',
    category: 'Engineering & Research',
    question: 'Are you open to biomedical engineering, healthcare innovation, or AI research collaborations?',
    answer:
      'Yes. As a Master’s student in Bioengineering at George Mason University and an AI Project Contributor with Handshake AI, I actively connect with researchers, founders, and healthcare technology teams working on medical devices, data analytics, and structured AI evaluation.',
  },
];

const CATEGORIES: DomainCategory[] = [
  'All',
  'Real Estate',
  'Creative & Design',
  'Engineering & Research',
];

interface ReviewsAndFaqSectionProps {
  onAskQuestionClick: () => void;
}

export function ReviewsAndFaqSection({ onAskQuestionClick }: ReviewsAndFaqSectionProps) {
  const [reviewCategory, setReviewCategory] = useState<DomainCategory>('All');
  const [faqCategory, setFaqCategory] = useState<DomainCategory>('All');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const filteredReviews =
    reviewCategory === 'All'
      ? REVIEWS
      : REVIEWS.filter((r) => r.category === reviewCategory);

  const filteredFaqs =
    faqCategory === 'All'
      ? FAQS
      : FAQS.filter((f) => f.category === faqCategory);

  return (
    <div>
      {/* REVIEWS — COOL SLATE STAGE */}
      <section id="reviews" className="bg-[#F1F5F9] text-slate-900 border-b border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200"
          >
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0D5C75]">
                Client &amp; Collaborator Perspectives
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#0F233C] mt-2 text-balance">
                Reviews Across Real Estate, Engineering &amp; Design
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter reviews by discipline"
              className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start lg:self-auto shadow-xs"
            >
              {CATEGORIES.map((cat) => {
                const active = reviewCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setReviewCategory(cat)}
                    className={`relative px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                      active ? 'text-white' : 'text-slate-600 hover:text-[#0F233C]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="review-filter-indicator"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-md bg-gradient-to-r from-[#0F233C] to-[#0D5C75]"
                      />
                    )}
                    <span className="relative z-10">
                      {cat === 'All' ? 'All Reviews' : cat}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <div className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredReviews.map((review, index) => (
                <motion.article
                  key={review.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="border border-slate-200 hover:border-[#0D5C75]/50 rounded-xl p-6 sm:p-8 bg-white flex flex-col justify-between space-y-6 transition-colors duration-200 shadow-xs"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#0D5C75]">{review.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{review.locationOrOrg}</span>
                    </div>

                    <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      “{review.quote}”
                    </blockquote>
                  </div>

                  <div className="pt-4 border-t border-slate-200 space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-[#0F233C]">{review.author}</p>
                      <p className="text-xs text-slate-500">{review.roleOrContext}</p>
                    </div>
                    <p className="text-xs font-medium text-[#0D5C75]">{review.outcome}</p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS — CRISP WHITE STAGE */}
      <section id="faq" className="bg-white text-slate-900 border-b border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-6"
            >
              <div>
                <p className="text-sm font-semibold text-[#0D5C75]">Common Questions</p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#0F233C] mt-2 text-balance">
                  Frequently Asked Questions
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                  Answers covering Virginia real estate representation, remote and in-person design
                  projects, and academic or research inquiries.
                </p>
              </div>

              <div
                role="group"
                aria-label="Filter FAQ topics"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#F8FAFC] border border-slate-200 rounded-lg w-fit"
              >
                {CATEGORIES.map((cat) => {
                  const active = faqCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setFaqCategory(cat);
                        const firstMatch =
                          cat === 'All' ? FAQS[0] : FAQS.find((f) => f.category === cat);
                        if (firstMatch) setOpenFaqId(firstMatch.id);
                      }}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-gradient-to-r from-[#0F233C] to-[#0D5C75] text-white shadow-xs'
                          : 'text-slate-600 hover:text-[#0F233C]'
                      }`}
                    >
                      {cat === 'All' ? 'All Topics' : cat}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onAskQuestionClick}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F233C] hover:text-[#0D5C75] transition-colors cursor-pointer"
                >
                  <span>Have a specific question? Send a message</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-xl divide-y divide-slate-200 px-6 sm:px-8">
              {filteredFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full flex items-start justify-between gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F233C] rounded-sm py-1"
                    >
                      <div className="space-y-1">
                        <span className="block text-xs font-semibold text-[#0D5C75]">
                          {faq.category}
                        </span>
                        <span className="block text-base sm:text-lg font-medium text-[#0F233C] group-hover:text-[#0D5C75] transition-colors">
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 mt-1 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0D5C75]' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${faq.id}`}
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="pt-3 pr-8 text-sm sm:text-base text-slate-600 leading-relaxed"
                        >
                          {faq.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
