/**
 * Single source of truth for FAQ content.
 *
 * IMPORTANT (Google FAQ rich-result parity):
 * The FAQPage JSON-LD in /index.html must match these question/answer strings
 * VERBATIM. If you edit copy here, update the matching <script type="application/ld+json">
 * FAQPage block in index.html so the structured data stays in sync with the visible page.
 *
 * Copy status:
 * - Q1 ("What is Disruptors Media?") is the approved Appendix A definition (verbatim).
 * - Q2–Q6 are DRAFT copy grounded in existing site content, pending Tyler's approval.
 *   Replace with the approved Content Hub FAQ answers before production.
 */
export const FAQ_ITEMS = [
  {
    question: 'What is Disruptors Media?',
    answer:
      "Disruptors Media is a fractional Chief AI Officer (CAIO) and Chief Marketing Officer service. We build AI-powered marketing and sales systems (content, SEO, lead generation, and follow-up) directly inside your business, so you own everything we install. You get agency-level output without a bloated retainer or the dependency.",
  },
  {
    question: 'How much does it cost?',
    answer:
      "Pricing depends on the services you need and the size of your project. We'll scope your needs on a free 30-minute strategy call and send you a proposal. Booking a call doesn't obligate you to hire us.",
  },
  {
    question: 'How long until I see results?',
    answer:
      'It depends on the service. Paid ads usually show early signs within 7 to 14 days. SEO and AI search usually show early traction within 3 to 4 months.',
  },
  {
    question: 'How is Disruptors Media different from a traditional marketing agency?',
    answer:
      'Traditional agencies rent you deliverables and keep the systems. Disruptors Media installs AI-powered marketing systems inside your business that you own, so you get the output of a full agency without the bloated retainer or the dependency.',
  },
  {
    question: 'Do I own what you build?',
    answer:
      'Yes. We build in your accounts, and you keep the systems we install.',
  },
  {
    question: 'Who does Disruptors Media work with?',
    answer:
      'Disruptors Media works with business owners and teams who want more leads, cleaner operations, and AI-powered marketing systems they can see and own.',
  },
  {
    question: 'How do I get started with Disruptors Media?',
    answer:
      "Book a free strategy session with our team. We'll audit your current marketing, identify the highest-impact opportunities, and map out the AI-powered systems we can install in your business.",
  },
];

/**
 * Build FAQPage JSON-LD from FAQ items. Inject this only on pages that actually
 * render the FAQ (home + /faq), so the structured data has on-page parity.
 */
export function faqPageSchema(items = FAQ_ITEMS) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export default FAQ_ITEMS;
