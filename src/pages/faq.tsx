const faqs = [
  {
    question: "How is the episode library organized?",
    answer:
      "The library includes 20 mocked episodes sorted by episode number with short summaries and direct links to each detail page.",
  },
  {
    question: "Is this site built with real podcast audio?",
    answer:
      "This demo uses placeholder audio information and does not stream real episodes. The design focuses on static page structure and navigation.",
  },
  {
    question: "Can I preview episodes on this site?",
    answer:
      "Yes. Each episode detail page includes a mocked audio placeholder and summary that resembles a podcast episode layout.",
  },
  {
    question: "What technology does this site use?",
    answer:
      "The site is built with Next.js, React, and static export support for a fast, deployable static site.",
  },
];

export default function FaqPage() {
  return (
    <section className="page-section faq-page">
      <div className="page-header">
        <p className="eyebrow">FAQ</p>
        <h1>Questions and answers</h1>
        <p>
          Find quick answers to the most common questions about this podcast
          demo site.
        </p>
      </div>
      <div className="faq-list">
        {faqs.map((item) => (
          <div key={item.question} className="faq-item">
            <h2>{item.question}</h2>
            <p>{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
