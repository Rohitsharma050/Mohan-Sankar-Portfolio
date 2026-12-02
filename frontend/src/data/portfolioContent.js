export const SITE_BRAND = {
  name: 'Mohan Shankar S R',
  fullName: 'Mohan Shankar S R',
  role: 'CISO & Head of Information Security',
  monogram: 'MS',
  positioning:
    'I am a Chief Information Security Officer, technology executive, and quality leadership specialist dedicated to building resilient, secure, and board-aligned digital environments.',
}

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Expertise', to: '/expertise' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
]

export const HERO_CONTENT = {
  eyebrow: 'TECHNOLOGY LEADERSHIP • INFORMATION SECURITY',
  name: 'Mohan Shankar',
  designation: 'CISO | Technology Executive | Information Security Leader',
  introduction:
    'I bring over two decades of experience across software engineering, quality management, enterprise technology, and information security. My focus is on building secure, resilient, and effective technology environments through steady leadership and continuous improvement.',
  primaryCta: {
    label: 'Explore My Journey',
    href: '#career-highlights',
  },
  secondaryCta: {
    label: "Let's Connect",
    to: '/contact',
  },
  portrait: {
    src: '/images/executive-placeholder.jpg',
    alt: 'Portrait of Mohan Shankar S R, Chief Information Security Officer and Technology Executive',
    dossierLabel: 'PORTFOLIO DOSSIER',
  },
  /*
   * TODO: Confirm total years of executive experience and final portrait filename.
   * Section: Home - Hero Highlights & Floating Badge
   * Pending: Reconcile conflicting 20+ vs 25+ years references with the client and confirm whether to replace '/images/executive-placeholder.jpg'.
   * Current placeholder: '20+ Years' / 'Over Two Decades of Leadership' and '/images/executive-placeholder.jpg'.
   */
  floatingBadge: {
    title: 'Over Two Decades of Leadership',
    subtitle: 'Enterprise IT Architecture & Strategic Cybersecurity',
  },
  highlights: [
    {
      value: '20+ Years',
      label: 'ENTERPRISE EXPERIENCE',
    },
    {
      value: 'Global',
      label: 'SECURITY GOVERNANCE',
    },
    {
      value: 'Board & C-Suite',
      label: 'RISK ADVISORY',
    },
  ],
}

export const ABOUT_PREVIEW_CONTENT = {
  eyebrow: 'Executive Profile',
  heading: 'Over Two Decades at the Seam of Technology, Quality & Trust.',
  summaryParagraphs: [
    'With academic foundations in Computer Software Engineering (2003) and Business Administration (2014), I have spent over two decades bridging technical delivery teams, enterprise clients, and executive leadership.',
    'From directing large-scale quality assurance practices and building engineering Centres of Excellence to implementing global Information Security Management Systems and serving as CISO at eNoah since 2019, my work is rooted in accountability, operational discipline, and principled governance.',
  ],
  credentials: [
    {
      label: 'Current Role',
      value: 'CISO & Head of Information Security, eNoah',
    },
    {
      label: 'Education',
      value: "Master's in Computer Software Engineering (2003) · MBA (2014)",
    },
    {
      label: 'Leadership Focus',
      value: 'Enterprise Security Governance, Quality Excellence & Board Alignment',
    },
  ],
  cta: {
    label: 'Read Full Biography',
    to: '/about',
  },
}

export const CAREER_HIGHLIGHTS_CONTENT = {
  eyebrow: 'Career Highlights',
  heading: 'Leadership Forged Across Global Engineering & Security Environments.',
  description:
    'Selected milestones across my career in enterprise software delivery, global quality assurance leadership, product security engineering, and CISO governance.',
  impactMetrics: [
    {
      value: '100+',
      label: 'Professionals Led in QA & Testing',
    },
    {
      value: '35+',
      label: 'Projects & Verticals Coordinated',
    },
    {
      value: '44-Member',
      label: 'Data Centre Migration Project Led',
    },
    {
      value: '2 COEs',
      label: 'Automation & Performance Centres Built',
    },
  ],
  milestones: [
    {
      organization: 'Cognizant Technologies',
      role: 'Associate Projects (Module Lead)',
      period: 'June 2006 – October 2007',
      summary:
        'I served as Module Lead for a team of 20 and led a 44-member Data Centre Migration Project, coordinating cross-functional work packages from proposal initiation through operational handoff.',
    },
    {
      organization: 'Infosys',
      role: 'Senior Test Lead',
      period: 'January 2008 – May 2009',
      summary:
        'I led a 16-member team across eight Microsoft applications, serving as single point of contact for BICOE applications while overseeing test strategy, cost estimation, and test environments.',
    },
    {
      organization: 'Zylog Systems',
      role: 'Head – Quality Assurance and Testing Services',
      period: 'June 2009 – November 2013',
      summary:
        'I directed a 100+ member testing organization across 35+ projects and six verticals, strengthening QA workflows and establishing Centres of Excellence for Automation and Performance Testing.',
    },
    {
      organization: 'Temenos',
      role: 'Associate Vice President',
      period: 'August 2016 – November 2019',
      summary:
        'Working across the T24 Transact and Wealth Suite, I helped establish Secure Development Methodology and led end-to-end ISMS initiatives across the UK, Australia, Romania, the US, and India.',
    },
    {
      organization: 'eNoah',
      role: 'CISO & Head of Information Security',
      period: 'November 2019 – Present',
      summary:
        'I lead enterprise information security, application security architecture, and risk governance—alongside an additional concurrent QA Practice Manager and CISO mandate (January 2023 – August 2026) overseeing a 41-member QC team across five regions.',
    },
  ],
  cta: {
    label: 'View Full Experience',
    to: '/experience',
  },
}

export const EXPERTISE_PREVIEW_CONTENT = {
  eyebrow: 'Areas of Expertise',
  heading: 'Disciplined Capabilities Across Security, Quality & Delivery.',
  description:
    'Core capabilities I have developed through hands-on engineering leadership, global compliance programs, and enterprise transformation.',
  domains: [
    {
      number: '01',
      title: 'Information Security & Cybersecurity',
      summary:
        'I lead enterprise security initiatives designed to protect organizational assets, strengthen operational resilience, and align security controls with business priorities.',
    },
    {
      number: '02',
      title: 'Governance, Risk & Compliance',
      summary:
        'My governance work spans designing and auditing Information Security Management Systems (ISMS) across international jurisdictions with clear executive accountability.',
    },
    {
      number: '03',
      title: 'Quality Management & Process Excellence',
      summary:
        'I have built enterprise QA standards, structured testing lifecycles, and dedicated Centres of Excellence for automation and performance engineering.',
    },
    {
      number: '04',
      title: 'Product Security & Secure Development',
      summary:
        'Across enterprise software suites, I embed secure coding standards and Secure Development Methodology directly into engineering lifecycles.',
    },
    {
      number: '05',
      title: 'Business Continuity Management',
      summary:
        'I focus on operational resilience and continuity readiness so critical technology services remain dependable under pressure.',
    },
    {
      number: '06',
      title: 'IT Project & Delivery Management',
      summary:
        'My delivery experience covers leading cross-functional teams from proposal initiation through migration, cost estimation, and operational transition.',
    },
  ],
  cta: {
    label: 'Explore Expertise',
    to: '/expertise',
  },
}

export const FEATURED_INSIGHTS_CONTENT = {
  eyebrow: 'Featured Insights',
  heading: 'Perspectives on Trust, Technology, Quality and Leadership.',
  description:
    'Through these reflections, I share perspectives shaped by my professional experiences across technology, information security, quality management, and organizational leadership.',
  cta: {
    label: 'Explore All Insights',
    to: '/insights',
  },
}

export const CONTACT_CTA_CONTENT = {
  eyebrow: 'Executive Dialogue',
  heading: "Let's Start a Meaningful Conversation.",
  description:
    'I welcome thoughtful conversations around information security leadership, enterprise risk governance, quality transformation, and strategic advisory.',
  cta: {
    label: 'Get in Touch',
    to: '/contact',
  },
}

/*
 * TODO: Archived Phase 1 placeholder route copy (now superseded by implemented pages).
 * Preserved for reference:
 *   expertise: 'Core Domains & Capabilities'
 *   insights: 'Executive Essays & Perspectives'
 *   contact: 'Executive Inquiries & Correspondence'
 */

export const ABOUT_PAGE_CONTENT = {
  hero: {
    eyebrow: 'ABOUT',
    name: 'Mohan Shankar S R',
    positioning: 'Bridging Technology, Security, Quality and Business Leadership.',
    intro:
      'I bring over two decades of experience across software engineering, quality management, enterprise technology, and information security. Working alongside executive teams and boards, I focus on building resilient, well-governed technology environments.',
    portrait: {
      src: '/images/executive-placeholder.jpg',
      alt: 'Portrait of Mohan Shankar S R, Chief Information Security Officer and Technology Executive',
      caption: 'Mohan Shankar S R · Executive Portrait',
    },
  },
  story: {
    eyebrow: 'Professional Story',
    heading: 'My Evolution from Engineering Foundations to Enterprise Governance.',
    lead:
      'Across software delivery, large-scale quality assurance leadership, product security engineering, and CISO governance, my career has grown steadily toward enterprise-wide accountability.',
    paragraphs: [
      'Early in my career, I developed a strong foundation in structured execution and client-facing delivery. Leading cross-functional teams from proposal initiation through operational handoff—including directing a 44-member Data Centre Migration Project—taught me the value of thorough preparation, clear sequencing, and timely responsiveness.',
      'Through project and testing leadership roles at Cognizant Technologies and Infosys, my responsibilities expanded into complex enterprise delivery and stakeholder coordination. Acting as single point of contact for business intelligence and Microsoft application portfolios strengthened my capabilities in test strategy, cost estimation, and multi-environment governance.',
      'At Zylog Systems, my scope shifted from individual engagements to organizational scale. As Head of Quality Assurance and Testing Services, I led a testing organization of more than 100 professionals across 35+ projects and six verticals, standardized QA workflows, and established Centres of Excellence in Automation and Performance Testing.',
      'Moving into product quality and senior management at FE and later as Associate Vice President at Temenos brought engineering governance and product security together. Across the T24 Transact and Wealth Suite, I helped establish Secure Development Methodology and led end-to-end Information Security Management System (ISMS) initiatives spanning the UK, Australia, Romania, the US, and India.',
      'Since November 2019, serving as Chief Information Security Officer and Head of Information Security at eNoah has centered my work on enterprise security architecture, governance, and risk management—combining operational discipline with transparent, board-conscious perspective where decisions carry enduring organizational importance.',
    ],
  },
  /*
   * TODO: Client confirmation requested on specific phrasing and details in executiveBiography.
   * Section: About - ExecutiveBiography (Client-Provided Narrative)
   * Pending clarification:
   *   1. Duration claim ('Twenty five years' / 'twenty five years') vs 'Over 20 years' / 2003–2026 timeline.
   *   2. Family-controlled business, local markets/properties, asset facilities, board/shareholders, and portfolio decisions phrasing under the eNoah (2019) section.
   *   3. Whether minor grammar/spelling quirks should remain verbatim or be copy-edited later.
   * Note: Included word-for-word as supplied without alteration per client instruction.
   */
  executiveBiography: {
    eyebrow: 'Executive Biography',
    heading: 'Twenty five years on the seam between IT Engineers and their Clients',
    milestones: [
      { year: '2003', label: 'Master in Computer Software Engineering' },
      { year: '2006', label: 'Module Lead · Data Centre Migration Project' },
      { year: '2008', label: 'Senior Test Lead · Infosys' },
      { year: '2009', label: 'Head – QA & Testing Services · Zylog Systems' },
      { year: '2014', label: "Master's of Business Administration" },
      { year: '2016', label: 'Associate Vice President · T24 & Wealth Suite' },
      { year: '2019', label: 'CISO & Head of Information Security · eNoah' },
    ],
    paragraphs: [
      'In the year 2006, I started working as a module lead and managed a team of 20 members. I planned directly and co-ordinated a cross functional team’s activities to manage and implement project and interrelated work packages from contract/proposal initiation to final operational stage. I used to led a team of 44 members for Data Centre Migration Project. My first project manager taught me to walk a proposed sequence of work before defending it in a meeting.',
      'I grew up in South Indian Family. I graduated my Master in Computer Software Engineering in 2003. I have done Master’s of Business Administration in 2014. I supported my team, progress records and preparation of information for my Client’s meetings.',
      'My early assignments taught me to ask how a constant follow up will help in building Customer Relations and what a late response will led to the loss.',
      'I also learnt to respect the boundary of my role. An observation could be valuable without giving me the authority to improvise a technical change or make a commercial commitment.',
      'In 2008, I moved to Tamil Nadu, I became a Senior Test Lead in one of the MNC - “Infosys”. I led a team of 16 members and handled 8 applications for Microsoft. Provided strategic direction, undertook test planning, Worked on the documentation, Cost Estimation, Requirements etc. Worked as a single point of contact for all the BICOE applications. This work helped me to learn stakeholder management as single handedly I established and maintained various test environments to ensure proper coverage throughout all testing phases.',
      'I moved to Zylog Systems in June 2009 as a Head - Quality Assurance and Testing Services. I led a team of more than 100 members in the testing horizontal. I managed end-to-end workflows and drive Quality Assurance Best Practices and Processes. I served as a single point of contact for all testing related activities in 35+ projects and verticals. I spent there half of decades and formed two COE’s for Automation and Performance Testing.',
      'My promotion to Associate Vice President in 2016 brought responsibility to monitor all the activites across the Product Development Organization for T24 transact and wealth suite - TAP, TDS and TTI. The timing made capital descipline particularly tangible. We needed to distinguish work necessary to maintain a useful environment. I implemented the new concept for the Product Security team, Secure Development Methodology. I also implemented end to end Information Security Management System for the United Kingdom, Australia, US and India.',
      'Since 2019, I am working in eNoah as a CISO and a Head of Information Security. The company is was a family controlled, with a substantial History in its local markets and properties whose significance went beyond their financial contribution. My task is to strengthen Information Security activities, operating management of the organization. I worked with asset facilities and project teams to showcase a consistent growth of the organization. My role required a clear understanding of the decisions delegated to management and those reserved for the board and shareholders.',
      'I could bring an independent professional perspective to a proposal without describing my executive seat as independent. Trust developed through the quality of the account I provided, particularly when the recommendation concerned an asset with personal importance to the owners.',
      'The portfolio decisions since then have reinforced the value of looking beyond completion. After twenty five years in IT software and solutions, I still consider everyday as a new opportunity to learn new things and enhance my potential in all the way possible.',
    ],
  },
  philosophy: {
    eyebrow: 'Leadership Philosophy',
    heading: 'Principled Judgment in Practice.',
    description:
      'Core principles I have shaped over two decades of working at the intersection of engineering teams, executive leadership, and client stakeholders.',
    principles: [
      {
        number: '01',
        title: 'Trust Through Quality & Accountability',
        description:
          'Titles may open initial conversations, but lasting confidence is earned through the rigor, sincerity, and consistency of the recommendations I stand behind.',
      },
      {
        number: '02',
        title: 'Business Context Before Technical Solutions',
        description:
          'I believe effective technology and security leadership starts with understanding operational priorities, commercial realities, and what matters most to stakeholders.',
      },
      {
        number: '03',
        title: 'Transparency in Professional Relationships',
        description:
          'Being straightforward about possibilities, trade-offs, and operational risks builds stronger decisions than persuasive language alone.',
      },
      {
        number: '04',
        title: 'Respect for Governance Boundaries',
        description:
          'Recognizing where operational execution ends and where executive management, board, or shareholder authority begins preserves clarity and institutional trust.',
      },
      {
        number: '05',
        title: 'Structured Sequence & Continuous Improvement',
        description:
          'Walking through proposed sequences carefully before defending them, standardizing best practices, and refining workflows keep complex systems dependable.',
      },
      {
        number: '06',
        title: 'Commitment to Continuous Learning',
        description:
          'Even after more than two decades in IT solutions and security leadership, I treat every engagement as an opportunity to sharpen my perspective and capability.',
      },
    ],
  },
  focus: {
    eyebrow: 'Professional Focus',
    heading: 'Core Pillars Across the Enterprise Lifecycle.',
    description:
      'Six interconnected areas that reflect my delivery background, quality management leadership, and executive security governance.',
    areas: [
      {
        number: '01',
        title: 'Information Security & Cybersecurity',
        description:
          'I lead initiatives that strengthen enterprise security posture, safeguard critical assets, and integrate practical security controls into everyday operations.',
      },
      {
        number: '02',
        title: 'Governance, Risk & Compliance',
        description:
          'I design, implement, and audit Information Security Management Systems across international jurisdictions with clear risk accountability.',
      },
      {
        number: '03',
        title: 'Quality Management & Process Excellence',
        description:
          'My quality leadership focuses on enterprise QA frameworks, end-to-end testing workflows, and Centres of Excellence for automation and performance.',
      },
      {
        number: '04',
        title: 'Product Security & Secure Development',
        description:
          'I work with engineering teams to embed secure coding standards and Secure Development Methodology across product lifecycles.',
      },
      {
        number: '05',
        title: 'Business Continuity Management',
        description:
          'I support operational resilience and continuity planning so essential technology environments remain dependable under disruption.',
      },
      {
        number: '06',
        title: 'Technology & Project Management',
        description:
          'My delivery background spans guiding cross-functional teams from proposal initiation through migration, cost estimation, and operational readiness.',
      },
    ],
  },
  education: {
    eyebrow: 'Education',
    heading: 'Academic Foundations.',
    degrees: [
      {
        year: '2003',
        degree: "Master's in Computer Software Engineering",
        focus:
          'Provided my technical grounding in software engineering principles, system architecture, and structured delivery.',
      },
      {
        year: '2014',
        degree: 'Master of Business Administration (MBA)',
        focus:
          'Broadened my executive perspective around operational discipline, capital awareness, and organizational strategy.',
      },
    ],
  },
  certifications: {
    eyebrow: 'Certifications & Professional Development',
    heading: 'Verified Credentials & Governance Standards.',
    description:
      'Industry credentials verified in executive profile records across information security, auditing, IT service management, and project governance.',
    items: [
      {
        code: 'CISA',
        title: 'Certified Information Systems Auditor',
        domain: 'Information Systems Audit & Control',
      },
      {
        code: 'ISO 27001',
        title: 'ISO 27001 Lead Auditor & Lead Implementer',
        domain: 'Information Security Management Systems',
      },
      {
        code: 'BCM',
        title: 'Business Continuity Management (ISO Lead Implementation & Auditing)',
        domain: 'Operational Resilience & Continuity',
      },
      {
        code: 'CEH',
        title: 'Certified Ethical Hacker',
        domain: 'Offensive Security & Vulnerability Assessment',
      },
      {
        code: 'CHFI',
        title: 'Computer Hacking Forensic Investigator',
        domain: 'Digital Forensics & Investigation',
      },
      {
        code: 'PRINCE2',
        title: 'PRINCE2 (Projects IN Controlled Environments)',
        domain: 'Structured Project Governance',
      },
      {
        code: 'ITIL',
        title: 'ITIL (Information Technology Infrastructure Library)',
        domain: 'IT Service Delivery & Operations',
      },
    ],
    /*
     * TODO: Confirm unverified certifications, issuing organizations, and renewal dates.
     * Section: About - Certifications & Professional Development
     * Pending: Verify status of Six Sigma Green Belt, ISO 22301, ISO 27701, and SSAE 18 / SOC 2, plus issuing bodies and validity dates for all listed credentials.
     * Current placeholder footnote removed from UI: 'Additional credentials and specific issuing-body renewal details are pending direct confirmation.'
     */
  },
  cta: {
    eyebrow: 'Continue Exploring',
    heading: 'Experience Built on Trust, Quality and Continuous Progress.',
    description:
      'Explore the milestones that have shaped my work across enterprise engineering, quality leadership, and cybersecurity governance, or reach out to start a conversation.',
    primaryAction: {
      label: 'Explore Professional Experience',
      to: '/experience',
    },
    secondaryAction: {
      label: "Let's Connect",
      to: '/contact',
    },
  },
}

export const EXPERIENCE_PAGE_CONTENT = {
  hero: {
    eyebrow: 'PROFESSIONAL EXPERIENCE',
    heading: 'Experience Across Technology, Quality & Security Leadership.',
    intro:
      'Over two decades of progressive responsibility—moving from hands-on software delivery and enterprise testing leadership to global product security, ISMS governance, and executive CISO accountability.',
  },
  timeline: {
    eyebrow: 'Career Progression',
    heading: 'Chronological Leadership Journey.',
    description:
      'Full-time leadership roles across enterprise technology, quality assurance, product engineering, and information security.',
    roles: [
      {
        index: '01',
        organization: 'Cognizant Technologies',
        role: 'Associate Projects',
        duration: 'June 2006 – October 2007',
        summary:
          'Early leadership in structured delivery and large-scale infrastructure migration, coordinating cross-functional teams from initial proposal through live operation.',
        highlights: [
          'Served as Module Lead managing a team of 20 members.',
          'Led a 44-member Data Centre Migration Project.',
          'Coordinated cross-functional work packages across delivery phases.',
          'Managed project planning, delivery coordination, and operational challenges.',
          'Supported team development and structured issue resolution.',
        ],
      },
      {
        index: '02',
        organization: 'Infosys',
        role: 'Senior Test Lead',
        duration: 'January 2008 – May 2009',
        summary:
          'Expanded into enterprise test leadership and client stakeholder management across multi-application Microsoft environments.',
        highlights: [
          'Led a 16-member testing team across 8 Microsoft applications.',
          'Developed test strategies, test plans, scope definitions, and cost estimates.',
          'Served as single point of contact (SPOC) for BICOE applications.',
          'Established and maintained dedicated test environments across testing phases.',
        ],
      },
      {
        index: '03',
        organization: 'Zylog Systems',
        role: 'Head – Quality Assurance and Testing Services',
        duration: 'June 2009 – November 2013',
        summary:
          'Scaled organizational quality engineering across dozens of concurrent projects, establishing dedicated capabilities in automation and performance testing.',
        highlights: [
          'Led a 100+ member testing organization across the QA horizontal.',
          'Coordinated testing activities across 35+ projects and 6 verticals.',
          'Improved end-to-end QA workflows and quality engineering practices.',
          'Established two Centres of Excellence: Automation Testing and Performance Testing.',
          'Participated in planning, estimation, and project monitoring.',
          'Contributed to CMMI implementation and organization-wide process improvement.',
        ],
      },
      {
        index: '04',
        organization: 'Syntel',
        role: 'Test Manager B4',
        duration: 'December 2013 – January 2014',
        summary:
          'Focused engagement within the Banking and Financial Services practice.',
        highlights: [
          'Worked within the Banking and Financial Services practice.',
          'Contributed to domain alignment and testing strategy.',
        ],
      },
      /*
       * TODO: Confirm whether 'FE' should remain abbreviated or be expanded to full organization name.
       * Section: Experience - Career Journey Timeline
       * Pending: Client confirmation on full organization name and January 2014 transition overlap with Syntel.
       */
      {
        index: '05',
        organization: 'FE',
        role: 'Manager – Quality Assurance & Testing',
        duration: 'January 2014 – August 2016',
        summary:
          'Directed multi-product quality assurance across software products and client solutions, overseeing full lifecycle governance and release readiness.',
        highlights: [
          'Managed quality and testing activities across 8 products and 10 solutions.',
          'Led a team of 20+ quality assurance and testing professionals.',
          'Oversaw testing lifecycle planning, execution, and release sign-offs.',
          'Managed functional, regression, negative, and usability testing.',
          'Coordinated risk mitigation, escalations, and executive progress monitoring.',
        ],
      },
      {
        index: '06',
        organization: 'Temenos',
        role: 'Associate Vice President',
        duration: 'August 2016 – November 2019',
        summary:
          'Combined product development oversight with enterprise product security and multi-region ISMS implementation across core banking and wealth platforms.',
        highlights: [
          'Worked across T24 Transact and Wealth Suite products (TAP, TDS, TTI).',
          'Contributed to product security grounded in OWASP Top 10 and SANS 25.',
          'Helped establish secure coding standards and Secure Development Methodology.',
          'Led end-to-end ISMS activities across the UK, Australia, Romania, the US, and India.',
          'Contributed to GDPR implementation alongside global quality, security, and compliance initiatives.',
          'Supported CMMI, ISO 9001, ISO 27001, and ISO 22301-related initiatives.',
        ],
      },
      {
        index: '07',
        organization: 'eNoah',
        role: 'CISO & Head of Information Security',
        duration: 'November 2019 – Present',
        summary:
          'Leading enterprise information security strategy, architecture, and risk governance across operational teams and executive stakeholders.',
        highlights: [
          'Lead organization-wide information security responsibilities and governance.',
          'Direct application security, security architecture, and secure design practices.',
          'Review security assessment reports and evaluate technical and operational controls.',
          'Drive information security governance and enterprise risk management.',
          'Work with security frameworks and standards including OWASP and relevant ISO/NIST practices.',
        ],
        /*
         * TODO: Confirm end date for concurrent QA Practice Manager and CISO responsibility.
         * Section: Experience - eNoah Concurrent Leadership Responsibility
         * Pending: Verify whether 'January 2023 – August 2026' reflects a completed or ongoing mandate.
         */
        concurrentResponsibility: {
          badge: 'Additional Concurrent Responsibility',
          role: 'Quality Assurance Practice Manager and CISO',
          duration: 'January 2023 – August 2026',
          summary:
            'Held as an overlapping leadership mandate within eNoah alongside my primary CISO responsibilities, uniting quality engineering practice management with security governance.',
          highlights: [
            'Provided software testing and information security consulting across engagements.',
            'Directed QA and QC management, leading a QC team of 41 across 5 regions.',
            'Structured JIRA workflows, methodologies, and operational delivery metrics.',
            'Advanced ISMS, compliance, enterprise risk management, and vendor risk management initiatives.',
            'Aligned delivery practices with relevant security and quality frameworks.',
          ],
        },
      },
    ],
  },
  engagements: {
    eyebrow: 'Additional Professional Engagements',
    heading: 'Concurrent External Audit & Advisory Engagements.',
    description:
      'Independent and part-time auditing roles held concurrently alongside my primary executive responsibilities, kept distinct from full-time employment history.',
    items: [
      {
        organization: 'Visionstack Pty Ltd',
        role: 'Auditor — Contract',
        duration: 'September 2024 – Present',
        highlights: [
          'Conduct ISO 27001 certification audits.',
          'Perform ISMS documentation and policy reviews.',
          'Execute risk and control assessments.',
          'Lead audit interviews and deliver formal findings and recommendations.',
        ],
      },
      {
        organization: 'IRCLASS Systems and Solutions Pvt Ltd',
        role: 'Information Technology Auditor — Part-time',
        duration: 'October 2020 – Present',
        highlights: [
          'Conduct ISO 27001:2013 audits.',
          'Deliver internal audit training.',
          'Lead audit planning and execution.',
          'Prepare structured audit reporting.',
        ],
      },
    ],
  },
  impact: {
    eyebrow: 'Career Impact',
    heading: 'Verified Scale & Delivery Milestones.',
    description:
      'Selected operational figures reflecting the teams, migrations, and Centres of Excellence I have led across my career.',
    metrics: [
      {
        value: '100+',
        label: 'Professionals led in the testing organization at Zylog Systems',
      },
      {
        value: '44',
        label: 'Member Data Centre Migration Project led at Cognizant Technologies',
      },
      {
        value: '35+ / 6',
        label: 'Projects coordinated across 6 verticals at Zylog Systems',
      },
      {
        value: '41 / 5',
        label: 'Member QC team led across 5 regions at eNoah',
      },
      {
        value: '2',
        label: 'Centres of Excellence established (Automation & Performance Testing)',
      },
      {
        value: '8',
        label: 'Microsoft applications managed at Infosys',
      },
    ],
  },
  cta: {
    eyebrow: 'Next Chapter',
    heading: 'Every Experience Has Shaped How I Lead Today.',
    description:
      'Explore the technical, security, and quality domains built across these roles, or connect with me directly to discuss leadership and advisory opportunities.',
    primaryAction: {
      label: 'Explore My Expertise',
      to: '/expertise',
    },
    secondaryAction: {
      label: "Let's Connect",
      to: '/contact',
    },
  },
}

export const EXPERTISE_PAGE_CONTENT = {
  hero: {
    eyebrow: 'AREAS OF EXPERTISE',
    heading: 'Where Technology, Security and Quality Come Together.',
    intro:
      'Over two decades across software delivery, quality assurance leadership, product security, and CISO governance have taught me that technical rigor only endures when it serves clear business objectives. My practice connects security, operational quality, and governance into cohesive enterprise execution.',
    indexHeading: 'Practice Disciplines',
    quickLinks: [
      { label: 'Core Domains', href: '#expertise-overview' },
      { label: 'Focused Deep Dives', href: '#detailed-expertise' },
      { label: 'Frameworks & Standards', href: '#frameworks-standards' },
      { label: 'Technology & Industry', href: '#domain-experience' },
      { label: 'Leadership Breadth', href: '#leadership-impact' },
    ],
  },
  overview: {
    eyebrow: 'Core Expertise Overview',
    heading: 'Six Interconnected Pillars of Leadership.',
    description:
      'Each discipline below reflects responsibilities I have led across delivery organizations, global product suites, and enterprise security governance.',
    domains: [
      {
        code: 'A',
        title: 'Information Security & Cybersecurity',
        summary:
          'I direct enterprise security governance and technical oversight to protect organizational systems and assets.',
        capabilities: [
          'Information security management',
          'Application security',
          'Security architecture and secure design',
          'Security assessments and control reviews',
          'Vulnerability management concepts',
          'Security policies and organizational practices',
          'Information security governance',
        ],
      },
      {
        code: 'B',
        title: 'Governance, Risk & Compliance',
        summary:
          'I align international standards, vendor oversight, and audit readiness with board and management accountability.',
        capabilities: [
          'Governance, Risk and Compliance (GRC)',
          'Enterprise Risk Management',
          'Information Security Management Systems (ISMS)',
          'Vendor risk management',
          'Regulatory and contractual compliance',
          'Internal and external audit coordination',
          'Security and compliance frameworks',
        ],
      },
      {
        code: 'C',
        title: 'Quality Management & Process Excellence',
        summary:
          'I establish disciplined quality frameworks, repeatable workflows, and engineering Centres of Excellence.',
        capabilities: [
          'Quality assurance and quality control',
          'Software testing strategy',
          'Process improvement',
          'Quality management systems',
          'Testing methodologies',
          'Metrics and performance reporting',
          'Root-cause analysis',
          'Organizational process maturity',
        ],
      },
      {
        code: 'D',
        title: 'Product Security & Secure Development',
        summary:
          'I embed secure coding standards and risk-based security practices directly into software engineering lifecycles.',
        capabilities: [
          'Secure Software Development Lifecycle',
          'Secure coding practices',
          'Application security',
          'OWASP-based security practices',
          'Product security reviews',
          'Security architecture and design',
          'Risk-based security assessment',
        ],
      },
      {
        code: 'E',
        title: 'Business Continuity & Operational Resilience',
        summary:
          'I support continuity planning and preparedness initiatives designed to keep critical operations dependable.',
        capabilities: [
          'Business Continuity Management',
          'ISO 22301-related initiatives',
          'Operational risk management',
          'Business continuity planning',
          'Organizational resilience',
          'Security and operational preparedness',
        ],
      },
      {
        code: 'F',
        title: 'Technology & Project Leadership',
        summary:
          'I guide cross-functional engineering and delivery teams from early estimation through complex operational transition.',
        capabilities: [
          'Technology project management',
          'Product development oversight',
          'Requirements management',
          'Project planning and estimation',
          'Testing transformation',
          'Cross-functional team leadership',
          'Delivery coordination',
          'Banking and financial technology products',
        ],
      },
    ],
  },
  deepDives: {
    eyebrow: 'In-Depth Practice Areas',
    heading: 'How Discipline Translates Into Organizational Value.',
    description:
      'A closer look at the four foundational domains where my executive and operational responsibilities have been most concentrated.',
    areas: [
      {
        index: '01',
        title: 'Information Security & Cybersecurity',
        mandate: 'Enterprise Security Architecture & Operational Governance',
        involves:
          'This discipline spans safeguarding enterprise technology environments, defining clear security policies, reviewing technical controls, and guiding architectural decisions that reduce exposure without stalling delivery.',
        experience:
          'Since November 2019, I have served as CISO and Head of Information Security at eNoah, integrating security governance into operational management alongside application security consulting.',
        responsibilities:
          'I oversee security architecture and secure design principles, review security assessment reports and control effectiveness, manage enterprise risk posture, and apply OWASP and ISO/NIST-aligned practices across teams.',
        contribution:
          'By embedding practical security controls into project workflows and facility operations, security becomes a dependable enabler of client confidence and steady organizational growth.',
      },
      {
        index: '02',
        title: 'Governance, Risk & Compliance',
        mandate: 'Multi-Region ISMS, Audit Readiness & Risk Oversight',
        involves:
          'GRC connects enterprise risk management, regulatory and contractual obligations, vendor oversight, and structured audit cycles into a single, transparent system of accountability.',
        experience:
          'I have led end-to-end ISMS programs across five countries at Temenos, directed compliance and vendor risk management at eNoah, and conducted independent ISO 27001 audits concurrently with IRCLASS Systems and Solutions Pvt Ltd and Visionstack Pty Ltd.',
        responsibilities:
          'My work includes policy and ISMS documentation reviews, vendor risk assessments, GDPR and multi-standard compliance coordination, audit planning, stakeholder interviews, and actionable audit reporting.',
        contribution:
          'Structured governance clarifies which decisions belong to operational management and which require board or shareholder visibility, turning compliance from a reactive checklist into reliable institutional discipline.',
      },
      {
        index: '03',
        title: 'Quality Management & Process Excellence',
        mandate: 'Enterprise QA Frameworks, Metrics & Centres of Excellence',
        involves:
          'Quality management goes beyond defect detection—it requires coherent testing methodologies, root-cause analysis, lifecycle visibility, and repeatable processes that hold up across multiple product lines.',
        experience:
          'Across Zylog Systems, FE, and my concurrent QA Practice Manager mandate at eNoah, I scaled testing organizations, drove CMMI and ISO 9001-aligned improvements, and built specialized Centres of Excellence.',
        responsibilities:
          'I have defined testing strategies across functional, regression, negative, and usability phases, structured JIRA workflows and delivery metrics, led root-cause and escalation reviews, and governed release sign-offs.',
        contribution:
          'Predictable quality processes reduce delivery friction, surface operational bottlenecks early, and give leadership accurate visibility into product readiness.',
      },
      {
        index: '04',
        title: 'Product Security & Secure Development',
        mandate: 'Secure SDLC & Application-Level Resilience',
        involves:
          'Product security embeds threat awareness, secure coding standards, and risk-based design reviews directly into software engineering so vulnerabilities are addressed before release.',
        experience:
          'During my tenure as Associate Vice President at Temenos and in my security leadership at eNoah, I worked closely with product development teams to bridge engineering velocity with security rigor.',
        responsibilities:
          'I helped establish Secure Development Methodology and secure coding practices grounded in OWASP Top 10 and SANS Top 25, guided application security reviews, and aligned product teams around risk-based security assessments.',
        contribution:
          'Building security into the development lifecycle lowers remediation cost, strengthens core enterprise software products, and protects client trust at the architectural level.',
      },
    ],
  },
  frameworks: {
    eyebrow: 'Frameworks, Standards & Methodologies',
    heading: 'Distinction Between Credentials, Audits & Organizational Experience.',
    description:
      'Standards and methodologies appear across my career in distinct capacities. Below, I separate formal personal certifications from independent audit work, direct implementation leadership, and broader organizational compliance exposure.',
    /*
     * TODO: Confirm ISO 27001:2022 transition audits and ISO 27701 privacy framework scope.
     * Section: Expertise - Frameworks, Standards & Methodologies
     * Pending: Verify whether ISO 27001:2022 and ISO 27701 should be added once client confirms audit/implementation involvement.
     */
    groups: [
      {
        category: 'Formal Personal Certifications',
        note: 'Verified credentials held in executive profile records.',
        items: [
          { name: 'CISA', detail: 'Certified Information Systems Auditor' },
          { name: 'ISO 27001 Lead Auditor & Lead Implementer', detail: 'Information Security Management' },
          { name: 'Business Continuity Management', detail: 'ISO Lead Implementation & Auditing' },
          { name: 'CEH', detail: 'Certified Ethical Hacker' },
          { name: 'CHFI', detail: 'Computer Hacking Forensic Investigator' },
          { name: 'PRINCE2', detail: 'Projects IN Controlled Environments' },
          { name: 'ITIL', detail: 'IT Service Management' },
        ],
      },
      {
        category: 'Independent Audit Experience',
        note: 'Auditing standards applied through concurrent contract and part-time auditor roles.',
        items: [
          { name: 'ISO 27001 Certification Audits', detail: 'Visionstack Pty Ltd (Contract Auditor)' },
          { name: 'ISO 27001:2013 Audits', detail: 'IRCLASS Systems and Solutions Pvt Ltd (Part-time IT Auditor)' },
          { name: 'Internal Audit Training & Reporting', detail: 'ISMS documentation, risk/control reviews & findings' },
        ],
      },
      {
        category: 'Implementation & Program Leadership',
        note: 'Standards and methodologies I have helped implement or drive across organizations.',
        items: [
          { name: 'ISO 27001 (ISMS)', detail: 'End-to-end multi-region implementation across UK, Australia, Romania, US & India' },
          { name: 'OWASP Top 10 & SANS Top 25', detail: 'Secure coding standards & Secure Development Methodology' },
          { name: 'GDPR', detail: 'Privacy and regulatory compliance implementation support' },
          { name: 'CMMI & ISO 9001', detail: 'Process improvement, QA workflows & quality management initiatives' },
          { name: 'ISO 22301-Related Initiatives', detail: 'Business continuity & resilience support' },
        ],
      },
      {
        category: 'Organizational & Reference Exposure',
        note: 'Frameworks supported within broader enterprise risk/compliance environments (not claimed as personal certifications).',
        items: [
          { name: 'NIST', detail: 'Risk management and information security practices aligned with NIST guidelines' },
          { name: 'SOC 2 / SSAE 18', detail: 'Organizational control assurance and compliance environment at eNoah' },
          { name: 'HITRUST, HIPAA & GLBA', detail: 'Healthcare and financial data-protection compliance environment at eNoah' },
        ],
      },
    ],
  },
  domainExperience: {
    eyebrow: 'Technology & Industry Domain',
    heading: 'Connecting Platform Context with Security & Quality.',
    description:
      'Technical oversight works best when grounded in how enterprise software products, banking platforms, and delivery environments actually operate.',
    pillars: [
      {
        number: '01',
        title: 'Temenos Core Banking & Wealth Platforms',
        tags: ['T24 Transact', 'Temenos Wealth Suite', 'TAP · TDS · TTI'],
        description:
          'In my Associate Vice President role at Temenos, I oversaw product development operations across T24 Transact and the Wealth Suite (TAP, TDS, and TTI), connecting engineering execution with Secure Development Methodology and international ISMS standards.',
      },
      {
        number: '02',
        title: 'Banking & Financial Services Delivery',
        tags: ['BFS Practice', 'Enterprise Product Releases', 'Regulatory Awareness'],
        description:
          'From testing strategy within Syntel’s Banking and Financial Services practice to multi-region compliance coordination for global financial software, I understand the precision and risk sensitivity demanded by regulated financial environments.',
      },
      {
        number: '03',
        title: 'Enterprise Applications & Infrastructure Transitions',
        tags: ['Microsoft Portfolio', 'BICOE Environments', 'Data Centre Migration'],
        description:
          'Earlier roles managing eight Microsoft applications and BICOE test environments at Infosys, alongside leading a 44-member Data Centre Migration Project at Cognizant Technologies, built my practical appreciation for environment stability and handoff discipline.',
      },
      {
        number: '04',
        title: 'Application Security & Quality Engineering',
        tags: ['OWASP Practices', 'Secure Design', 'JIRA & QA Metrics'],
        description:
          'Across multi-product suites at FE and enterprise engagements at eNoah, I have united functional, regression, and usability testing discipline with application security reviews, JIRA workflow metrics, and vendor risk governance.',
      },
    ],
  },
  impact: {
    eyebrow: 'Leadership & Organizational Impact',
    heading: 'Breadth of Scale Across Career Chapters.',
    description:
      'These historical milestones reflect the scale of teams, projects, and capability centres I have led across different chapters of my career—not current organizational headcount.',
    examples: [
      {
        highlight: '100+ Professionals Led',
        context: 'Zylog Systems · 2009–2013',
        detail:
          'Directed the testing horizontal across 35+ projects and 6 verticals, unifying delivery planning, estimation, and quality governance.',
      },
      {
        highlight: 'Two Centres of Excellence Built',
        context: 'Zylog Systems · Automation & Performance',
        detail:
          'Established dedicated Automation Testing and Performance Testing Centres of Excellence to institutionalize repeatable engineering practices.',
      },
      {
        highlight: '41-Member Regional QC Team',
        context: 'eNoah · Concurrent Mandate (2023–2026)',
        detail:
          'Led a 41-member quality control team across 5 regions alongside CISO duties, aligning JIRA workflows, metrics, and risk management.',
      },
      {
        highlight: '44-Member Migration Leadership',
        context: 'Cognizant Technologies · 2006–2007',
        detail:
          'Led a 44-member Data Centre Migration Project alongside a 20-member module team, coordinating work packages through operational transition.',
      },
    ],
  },
  cta: {
    eyebrow: 'Continue the Dialogue',
    heading: 'Bringing Security, Quality and Technology into Focus.',
    description:
      'Review the full chronology of roles behind these capabilities, or reach out directly to explore how my experience aligns with your governance and leadership priorities.',
    primaryAction: {
      label: 'Explore My Professional Experience',
      to: '/experience',
    },
    secondaryAction: {
      label: "Let's Connect",
      to: '/contact',
    },
  },
}

export const CONTACT_PAGE_CONTENT = {
  hero: {
    eyebrow: 'GET IN TOUCH',
    heading: "Let's Start a Meaningful Conversation.",
    intro:
      'I value thoughtful conversations, professional collaboration and opportunities to exchange ideas. If you would like to connect, I would be pleased to hear from you.',
    editorialImage: {
      src: '/images/contact-editorial.jpg',
      alt: 'Portrait of Mohan Shankar S R',
      caption: 'CORRESPONDENCE · MOHAN SHANKAR S R',
    },
  },
  topics: {
    eyebrow: 'Professional Connection',
    heading: 'Conversations I Welcome.',
    intro:
      'I enjoy engaging with peers, executive leaders, and practitioners on topics shaped by my journey across technology, quality, and security leadership.',
    items: [
      'Information Security and Cybersecurity',
      'Governance, Risk and Compliance',
      'Quality Management and Process Excellence',
      'Technology and Leadership',
      'Professional Collaboration',
      'Thought Leadership and Knowledge Exchange',
    ],
  },
  /*
   * TODO: Add verified direct contact details provided by the client.
   * Section: Contact - Direct Channels
   * Pending: Obtain verified professional email address, optional phone number, and city/location if desired for public display.
   * Hidden fields: email (null), phone (null), location (null).
   */
  channels: {
    eyebrow: 'Direct Channels',
    email: null,
    linkedInUrl: 'https://www.linkedin.com/in/srmohanshankar/',
    linkedInLabel: 'linkedin.com/in/srmohanshankar',
    phone: null,
    location: null,
  },
  /*
   * TODO: Configure production form submission provider and enable ContactForm in UI.
   * Section: Contact - Correspondence Form
   * Pending: Connect approved backend endpoint or form relay service (e.g., Formspree, Web3Forms, or custom API with Resend/SES) and set deliveryConfigured to true.
   * Current placeholder notice hidden from UI: 'Online message delivery is not yet connected to a mail or backend service. You can validate your message below, or connect directly via my verified LinkedIn profile.'
   */
  form: {
    eyebrow: 'Send a Message',
    heading: 'Direct Correspondence.',
    deliveryConfigured: false,
  },
  closingCta: {
    eyebrow: 'Thank You for Visiting',
    heading: 'I Look Forward to Connecting.',
    description:
      'Thank you for taking the time to explore my work and perspectives. You may return to the overview or continue reading my thoughts on leadership, security, and quality.',
    primaryAction: {
      label: 'Return to Home',
      to: '/',
    },
    secondaryAction: {
      label: 'Explore Insights',
      to: '/insights',
    },
  },
}
