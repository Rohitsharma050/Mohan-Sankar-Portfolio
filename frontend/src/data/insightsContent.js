const WORDS_PER_MINUTE = 200

/**
 * Computes estimated reading time from actual paragraph word count.
 */
export function calculateReadingTime(paragraphs) {
  const text = paragraphs.join(' ').trim()
  const words = text ? text.split(/\s+/).length : 0
  const minutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
  return {
    words,
    minutes,
    label: `${minutes} min read`,
  }
}

export const INSIGHTS_LANDING_CONTENT = {
  eyebrow: 'THOUGHT LEADERSHIP',
  heading: 'Perspectives on Trust, Technology, Quality and Leadership.',
  intro:
    'Through these reflections, I share perspectives shaped by my professional experiences across technology, information security, quality management and organizational leadership.',
  editorialImage: {
    src: '/images/insights-editorial.jpg',
    expectedPath: 'frontend/public/images/insights-editorial.jpg',
    alt: 'Editorial image for Mohan Shankar S R Thought Leadership',
    caption: 'THOUGHT LEADERSHIP · MOHAN SHANKAR S R',
  },
  featuredLabel: 'Featured Essay',
  allArticlesHeading: 'All Perspectives',
  allArticlesSubheading:
    'Reflections on credibility, security culture, and sustainable quality leadership.',
}

const RAW_ARTICLES = [
  /*
   * TODO: Confirm Article 01 topic alignment and add official publication date.
   * Section: Insights - Article 01
   * Pending: Client confirmation on whether this independent-executive/asset-advisory essay should remain as-is, be revised, or be replaced, plus official publication date.
   * Preserved internal status: 'Submitted Essay (Topic Pending Confirmation)'
   */
  {
    id: '01',
    slug: 'beyond-transactions-credibility-and-trust',
    featured: true,
    category: 'Professional Credibility & Trust',
    title: 'Beyond Transactions: The Power of Credibility and Trust',
    subtitle:
      'Reflections on why reputation, judgment, and sincere recommendations endure long after individual transactions are complete.',
    excerpt:
      'In professional life, titles may open doors, but trust is what keeps them open. Trust cannot be built through persuasive words alone—it is earned through listening, transparency, and judgment when the stakes are high.',
    pullQuote:
      'In professional life, titles may open doors, but trust is what keeps them open.',
    highlightParagraphIndexes: [4, 9],
    paragraphs: [
      'In professional life, titles may open doors, but trust is what keeps them open.',
      'Working as an independent executive comes with a unique responsibility. Unlike positions where credibility is automatically associated with an organization or brand, independence requires you to establish your own identity, build your own reputation, and earn confidence through every interaction.',
      'For me, trust was built through the quality of the accounts I brought forward, the sincerity of my recommendations, and the consistency with which I approached every opportunity. It was never merely about presenting an option or closing a transaction. It was about understanding what mattered to the people involved and ensuring that my recommendations reflected their expectations, priorities, and interests.',
      "This responsibility becomes even greater when the decision involves an asset that holds personal significance for its owner. An asset is not always just a financial investment, a property, or a business opportunity. Sometimes it represents years of hard work, memories, security, dreams, or a family's future. In such situations, the value of a recommendation goes far beyond numbers or market considerations.",
      'That is where credibility truly matters.',
      'When someone trusts you with something they hold close to their heart, they are not simply evaluating your expertise. They are trusting your judgment, your integrity, and your intentions. That trust cannot be built through persuasive words alone. It comes from listening carefully, understanding the bigger picture, being transparent about possibilities and limitations, and having the courage to recommend what is right rather than what is convenient.',
      "Being independent also means having the freedom to think, assess, and advise without being confined by someone else's agenda. But with that freedom comes accountability. Every recommendation carries your reputation with it, and every decision has the potential to strengthen or weaken the relationship you have built.",
      'Over time, I have come to believe that the strongest professional relationships are not created by the number of transactions completed, but by the confidence people place in you when the stakes are high.',
      'Success, to me, is not simply about what you deliver. It is about how people feel after trusting you with a decision that matters to them.',
      'Because in the end, your greatest professional asset is not the account you bring in, the deal you close, or the position you hold. It is the trust people place in your judgment when it matters most.',
    ],
  },
  /*
   * TODO: Confirm final editorial approval and publication date for Article 02.
   * Section: Insights - Article 02
   * Pending: Client sign-off on draft essay wording and official publication date.
   * Preserved internal status: 'Draft Essay'
   */
  {
    id: '02',
    slug: 'beyond-compliance-security-accountability',
    featured: false,
    category: 'Information Security & Leadership',
    title: 'Beyond Compliance: Building a Culture of Security and Accountability',
    subtitle:
      'Why lasting enterprise security depends less on audit checklists and more on shared clarity, business alignment, and everyday responsibility.',
    excerpt:
      'A secure organization is not built simply by implementing a framework or passing an audit. It is built when people understand why security matters and recognize their individual responsibility in protecting the organization.',
    pullQuote:
      'Lasting security is not achieved through compliance alone. It is achieved when responsibility becomes part of the culture.',
    highlightParagraphIndexes: [1, 9],
    paragraphs: [
      'Information security is often viewed through the lens of policies, audits, certifications and technical controls. While these elements are essential, I believe that effective security goes much deeper than compliance requirements.',
      'A secure organization is not built simply by implementing a framework or passing an audit. It is built when people understand why security matters and recognize their individual responsibility in protecting the organization.',
      'Technology can provide safeguards, processes can establish consistency, and policies can define expectations. But their effectiveness ultimately depends on how consistently they are understood, followed and reinforced across the organization.',
      'In my experience, one of the most important aspects of information security is connecting technical requirements with business priorities. Security decisions should not exist in isolation. They must consider operational realities, organizational objectives, potential risks and the impact that a security incident could have on people, customers and business continuity.',
      'This requires collaboration across teams. Information security cannot be treated as the responsibility of a single department. It involves leadership, technology teams, operations, employees, vendors and every stakeholder who interacts with organizational information and systems.',
      'I also believe that accountability must be supported by clarity. People need to understand their responsibilities, the risks they are expected to manage and the processes available to help them make informed decisions.',
      'Audits and assessments play an important role in identifying gaps, but their real value lies in what an organization learns and improves afterward. A finding should not simply become another item on a compliance checklist. It should create an opportunity to strengthen controls, improve processes and reduce the possibility of similar issues occurring again.',
      'As technology and business environments continue to evolve, security practices must evolve with them. A framework that was effective yesterday may require reassessment as new risks, systems and operational dependencies emerge.',
      'For me, the objective is not simply to demonstrate that an organization meets a particular standard. It is to help build an environment where security becomes part of everyday decision-making.',
      'Because lasting security is not achieved through compliance alone. It is achieved when responsibility becomes part of the culture.',
    ],
  },
  /*
   * TODO: Confirm final editorial approval and publication date for Article 03.
   * Section: Insights - Article 03
   * Pending: Client sign-off on draft essay wording and official publication date.
   * Preserved internal status: 'Draft Essay'
   */
  {
    id: '03',
    slug: 'quality-more-than-a-process',
    featured: false,
    category: 'Quality Management & Leadership',
    title: 'Quality Is More Than a Process: A Leadership Perspective',
    subtitle:
      'How shared ownership, meaningful metrics, and open communication turn quality standards into lasting operational excellence.',
    excerpt:
      'Quality is often associated with testing, documentation, standards and process compliance. These are important elements, but I believe that quality begins much earlier than the final stage of delivery.',
    pullQuote:
      'Sustainable quality is not created by processes alone. It is created when people take ownership of the standards they are expected to uphold.',
    highlightParagraphIndexes: [4, 10],
    paragraphs: [
      'Quality is often associated with testing, documentation, standards and process compliance. These are important elements, but I believe that quality begins much earlier than the final stage of delivery.',
      'It begins with the way we understand requirements, define expectations, make decisions and take responsibility for the outcomes we create.',
      'A well-designed process can establish consistency, but a process alone cannot guarantee quality. The people working within that process must understand its purpose and recognize how their decisions affect the final outcome.',
      'Throughout my professional journey, I have come to appreciate the connection between quality, communication and leadership. When teams have clarity about objectives, responsibilities and expectations, they are better positioned to identify issues early, manage risks and deliver dependable results.',
      'Quality should not be treated as the responsibility of a separate testing team. It is a shared responsibility across development, project management, operations, leadership and every function involved in delivering a product or service.',
      'This is also why meaningful metrics matter. Measurements should help us understand performance, identify patterns and make better decisions. They should not become numbers collected merely to satisfy reporting requirements.',
      'When an issue occurs, the objective should not be limited to identifying who made the mistake. I believe greater value comes from understanding why it happened, what conditions contributed to it and how the underlying process can be improved.',
      'Leadership plays an important role in creating this environment. Teams should be encouraged to communicate openly, raise concerns early and focus on improvement rather than hiding problems.',
      'Continuous improvement also requires discipline. Processes must be reviewed, practices must evolve and lessons from previous outcomes must influence future decisions.',
      'For me, quality is not a final checkpoint or a certificate displayed after an assessment. It is a way of thinking that influences how an organization plans, works, communicates and delivers.',
      'Because sustainable quality is not created by processes alone. It is created when people take ownership of the standards they are expected to uphold.',
    ],
  },
]

export const INSIGHTS_ARTICLES = RAW_ARTICLES.map((article) => {
  const reading = calculateReadingTime(article.paragraphs)
  return {
    ...article,
    author: 'Mohan Shankar S R',
    wordCount: reading.words,
    readingMinutes: reading.minutes,
    readingTime: reading.label,
    path: `/insights/${article.slug}`,
  }
})

export function getArticleBySlug(slug) {
  return INSIGHTS_ARTICLES.find((article) => article.slug === slug) || null
}
