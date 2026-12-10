export interface NavItem {
  id: string;
  chapter: string;
  label: string;
  href: string;
}

export interface LifecycleMetric {
  value: string;
  label: string;
  detail: string;
}

export interface LifecycleStage {
  step: string;
  domain: string;
  title: string;
  description: string;
  focusPoints: {
    index: string;
    text: string;
  }[];
}

export interface FlagshipPillar {
  index: string;
  label: string;
  title: string;
  description: string;
  tags: string[];
}

export type CapabilityCategory =
  | "All"
  | "Revenue & Growth"
  | "Client & Operations"
  | "Information & Systems";

export interface SpecializedCapability {
  id: string;
  index: string;
  category: Exclude<CapabilityCategory, "All">;
  title: string;
  summary: string;
  executiveContext: string;
}

export interface StackItem {
  id: string;
  name: string;
  role: string;
  category: Exclude<CapabilityCategory, "All">;
}

export type SpatialSkillCategory =
  | "All"
  | "Commercial"
  | "Web & Product"
  | "Data & Systems";

export interface SpatialSkillTerm {
  id: string;
  index: string;
  label: string;
  category: Exclude<SpatialSkillCategory, "All">;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  badge: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  summary: string;
  highlights: {
    index: string;
    text: string;
  }[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  year: string;
  degree: string;
  field?: string;
  institution: string;
  credentialType: string;
  distinction?: string;
  description?: string;
}

export interface LeadershipItem {
  id: string;
  role: string;
  category: string;
  organization: string;
  description: string;
}

export interface PracticeShowcase {
  id: string;
  index: string;
  category: string;
  role: string;
  timeline: string;
  status: string;
  title: string;
  organization: string;
  impactHook: string;
  description: string;
  challenge: string;
  solution: string;
  deliverables: {
    index: string;
    text: string;
  }[];
  tags: string[];
  liveUrl: string;
  liveLabel: string;
  isExternal?: boolean;
  diagramKey: "key-account" | "pipeline" | "product-builds" | "records";
}

export interface DirectChannel {
  id: string;
  index: string;
  label: string;
  value: string;
  href?: string;
  copyValue: string;
  external?: boolean;
}

export const portfolioData = {
  identity: {
    fullName: "Mainul Islam Anik",
    brandName: "MAINUL ISLAM ANIK",
    monogram: "MA",
    title: "Sales Executive & Key Account Manager",
    shortRole: "Key Account Manager",
    company: "Be-Up Tech Agency (Betopia Group)",
    location: "Banasree, Dhaka, Bangladesh",
    cityShort: "Dhaka, Bangladesh",
    established: "EST. 2026",
    profileImage: "/images/profile.jpg",
    profileCutout: "/images/profile-cutout.png",
    profileAlt: "Mainul Islam Anik — Key Account Manager & Business Development",
    resumeUrl: "/Mainul_Islam_Anik_Resume.pdf",
    resumeFilename: "Mainul_Islam_Anik_Resume.pdf",
    statusBadge: "Available for Freelance & Product Builds",
    availabilityNote: "Open for Partnerships · Reply < 24h",
    heroEyebrow: "Key Account Manager · Be-Up Tech Agency (Betopia Group) · Dhaka",
    heroBio:
      "Business development and key account specialist for IT services. University of Dhaka MA, Information Science.",
    metaTitle:
      "Mainul Islam Anik — Key Account Manager & Business Development | Dhaka",
    metaDescription:
      "Official executive portfolio of Mainul Islam Anik — Sales Executive & Key Account Manager at Be-Up Tech Agency (Betopia Group), Dhaka. University of Dhaka MA alumnus specializing in business development, client relations, and key account growth.",
    philosophyQuote:
      "Account growth is never accidental. It is built where analytical rigor meets human-centered stewardship.",
    coreDomains: [
      "Key Account Management",
      "Business Development",
      "Client Relationship Management",
      "IT & Tech Services",
      "Betopia Group",
      "University of Dhaka",
    ],
  },

  navigation: [
    { id: "overview", chapter: "01", label: "Overview", href: "#overview" },
    { id: "about", chapter: "02", label: "About", href: "#about" },
    { id: "lifecycle", chapter: "03", label: "Growth", href: "#lifecycle" },
    { id: "competencies", chapter: "04", label: "Skills", href: "#competencies" },
    { id: "experience", chapter: "05", label: "Experience", href: "#experience" },
    { id: "practice", chapter: "06", label: "Practice", href: "#practice" },
    { id: "contact", chapter: "07", label: "Contact", href: "#contact" },
  ] satisfies NavItem[],

  lifecycle: {
    eyebrow: "Commercial Lifecycle",
    subtitle:
      "Four stages from first qualification to lasting key account partnerships.",
    metrics: [
      {
        value: "04",
        label: "Lifecycle Stages",
        detail: "End-to-end commercial playbook",
      },
      {
        value: "<24h",
        label: "Executive SLA",
        detail: "Direct stakeholder turnaround",
      },
      {
        value: "360°",
        label: "Account Ownership",
        detail: "Sales-to-delivery continuity",
      },
      {
        value: "B2B",
        label: "Core Vertical",
        detail: "IT & technology services",
      },
    ] satisfies LifecycleMetric[],
    stages: [
      {
        step: "01",
        domain: "Business Development",
        title: "Lead Generation & Qualification",
        description:
          "Spotting opportunities early and turning leads into a clean CRM pipeline.",
        focusPoints: [
          {
            index: "01",
            text: "Proactive B2B lead generation.",
          },
          {
            index: "02",
            text: "Disciplined CRM pipeline tracking.",
          },
          {
            index: "03",
            text: "Services aligned to client priorities.",
          },
        ],
      },
      {
        step: "02",
        domain: "Commercial Conversion",
        title: "Consultative Negotiation",
        description:
          "Consultative discovery and clear scope turn prospects into long-term clients.",
        focusPoints: [
          {
            index: "01",
            text: "Business challenges into clear proposals.",
          },
          {
            index: "02",
            text: "Calm negotiation of scope and timelines.",
          },
          {
            index: "03",
            text: "Opportunities into durable partnerships.",
          },
        ],
      },
      {
        step: "03",
        domain: "Internal Orchestration",
        title: "Cross-Functional Delivery",
        description:
          "Working with engineering, design and ops for on-time delivery and happy clients.",
        focusPoints: [
          {
            index: "01",
            text: "One bridge between client and delivery.",
          },
          {
            index: "02",
            text: "Clean records and clear milestones.",
          },
          {
            index: "03",
            text: "Bottlenecks solved early.",
          },
        ],
      },
      {
        step: "04",
        domain: "Account Stewardship",
        title: "Key Account Retention & Growth",
        description:
          "Owning key accounts end to end: retention, reporting and steady revenue growth.",
        focusPoints: [
          {
            index: "01",
            text: "Primary steward of priority accounts.",
          },
          {
            index: "02",
            text: "Sales strategy, pipeline and reporting.",
          },
          {
            index: "03",
            text: "Long-term partnerships, measurable results.",
          },
        ],
      },
    ] satisfies LifecycleStage[],
  },

  competencies: {
    subtitle:
      "Core commercial pillars, plus the tools I build with.",
    flagshipPillars: [
      {
        index: "01",
        label: "Flagship Pillar 01",
        title: "Sales & Key Account Management",
        description:
          "Primary contact for strategic client portfolios: trust, satisfaction, expansion.",
        tags: ["Portfolio Stewardship", "Retention & Growth"],
      },
      {
        index: "02",
        label: "Flagship Pillar 02",
        title: "Business Development & Pipeline",
        description:
          "New business across IT services, CRM pipelines and leadership reporting.",
        tags: ["Opportunity Mapping", "Deal Forecasting"],
      },
      {
        index: "03",
        label: "Flagship Pillar 03",
        title: "Client Relationship Management",
        description:
          "Durable partnerships built on clear communication and accountability.",
        tags: ["Executive Trust", "Long-Term Partnerships"],
      },
    ] satisfies FlagshipPillar[],

    specializedCapabilities: [
      {
        id: "lead-generation",
        index: "01",
        category: "Revenue & Growth",
        title: "Lead Generation",
        summary: "Targeted B2B prospecting across IT & tech services.",
        executiveContext:
          "Finds high-potential opportunities and converts leads into long-term clients.",
      },
      {
        id: "negotiation",
        index: "02",
        category: "Revenue & Growth",
        title: "Negotiation",
        summary: "Consultative terms alignment and win-win closing.",
        executiveContext:
          "Balances client priorities and delivery scope with clear communication.",
      },
      {
        id: "cross-functional",
        index: "03",
        category: "Client & Operations",
        title: "Cross-functional Coordination",
        summary: "Synchronizing clients with internal delivery teams.",
        executiveContext:
          "Aligns engineering, creative and ops for on-time delivery.",
      },
      {
        id: "crm-systems",
        index: "04",
        category: "Information & Systems",
        title: "CRM Systems",
        summary: "Organized deal stages, contacts & account history.",
        executiveContext:
          "Clean CRM data for accurate pipeline visibility.",
      },
      {
        id: "records-management",
        index: "05",
        category: "Information & Systems",
        title: "Documentation & Records Management",
        summary: "Structured records governance and archival accuracy.",
        executiveContext:
          "Keeps briefs, contracts and records audit-ready.",
      },
      {
        id: "ms-office",
        index: "06",
        category: "Information & Systems",
        title: "MS Office (Word, Excel, PowerPoint)",
        summary: "Executive proposals, pipeline sheets & pitch decks.",
        executiveContext:
          "Sharp proposals, Excel trackers and pitch decks.",
      },
    ] satisfies SpecializedCapability[],

    commercialStack: [
      {
        id: "crm-pipeline",
        name: "CRM & Pipeline Systems",
        role: "Deal Tracking",
        category: "Information & Systems",
      },
      {
        id: "ms-excel",
        name: "Microsoft Excel",
        role: "Sales Reporting",
        category: "Information & Systems",
      },
      {
        id: "ms-powerpoint",
        name: "Microsoft PowerPoint",
        role: "Pitch Decks",
        category: "Revenue & Growth",
      },
      {
        id: "ms-word",
        name: "Microsoft Word",
        role: "Executive Proposals",
        category: "Revenue & Growth",
      },
      {
        id: "marc-opac",
        name: "MARC / OPAC Systems",
        role: "Cataloguing",
        category: "Information & Systems",
      },
      {
        id: "digital-archiving",
        name: "Digital Archiving",
        role: "Records Governance",
        category: "Information & Systems",
      },
      {
        id: "b2b-lead-intel",
        name: "B2B Lead Intelligence",
        role: "Prospecting",
        category: "Revenue & Growth",
      },
      {
        id: "pipeline-analytics",
        name: "Pipeline Analytics",
        role: "Forecasting",
        category: "Revenue & Growth",
      },
      {
        id: "cross-functional-workflows",
        name: "Cross-Functional Workflows",
        role: "Delivery Ops",
        category: "Client & Operations",
      },
      {
        id: "key-account-frameworks",
        name: "Key Account Frameworks",
        role: "Client Retention",
        category: "Client & Operations",
      },
    ] satisfies StackItem[],

    spatialTerms: [
      {
        id: "key-account-strategy",
        index: "01",
        label: "KEY ACCOUNTS",
        category: "Commercial",
        detail:
          "Account stewardship and steady B2B portfolio growth.",
      },
      {
        id: "b2b-negotiation",
        index: "02",
        label: "B2B GROWTH",
        category: "Commercial",
        detail:
          "Consultative discovery and clear scope, sharpened in DU debate.",
      },
      {
        id: "crm-pipeline",
        index: "03",
        label: "CRM PIPELINE",
        category: "Data & Systems",
        detail:
          "Clean deal stages, forecasting and leadership reporting.",
      },
      {
        id: "react-nextjs",
        index: "04",
        label: "NEXT.JS",
        category: "Web & Product",
        detail:
          "Fast, SEO-clean App Router builds.",
      },
      {
        id: "typescript",
        index: "05",
        label: "TYPESCRIPT",
        category: "Web & Product",
        detail:
          "Typed, resilient front-end codebases.",
      },
      {
        id: "tailwind-css",
        index: "06",
        label: "TAILWIND",
        category: "Web & Product",
        detail:
          "Editorial design tokens, flawless on every screen.",
      },
      {
        id: "gsap-threejs",
        index: "07",
        label: "GSAP",
        category: "Web & Product",
        detail:
          "60fps scroll choreography and light WebGL depth.",
      },
      {
        id: "wordpress-shopify",
        index: "08",
        label: "WP / SHOPIFY",
        category: "Web & Product",
        detail:
          "Conversion-focused storefronts, fast handoff.",
      },
      {
        id: "supabase",
        index: "09",
        label: "SUPABASE",
        category: "Data & Systems",
        detail:
          "Relational backends, auth and realtime data.",
      },
      {
        id: "seo-ai-search",
        index: "10",
        label: "SEO",
        category: "Commercial",
        detail:
          "Metadata and JSON-LD for discoverability.",
      },
      {
        id: "records-marc",
        index: "11",
        label: "RECORDS",
        category: "Data & Systems",
        detail:
          "DU Information Science and BANSDOC rigor for client records.",
      },
      {
        id: "cross-functional-ops",
        index: "12",
        label: "DELIVERY",
        category: "Commercial",
        detail:
          "Client leadership bridged to engineering and design.",
      },
    ] satisfies SpatialSkillTerm[],
  },

  experience: {
    subtitle:
      "Commercial ownership in IT services, independent product delivery and records discipline.",
    roles: [
      {
        id: "be-up-tech",
        index: "01",
        badge: "Current Position · On-Site",
        role: "Sales Executive & Key Account Manager",
        company: "Be-Up Tech Agency (Betopia Group)",
        location: "Dhaka, Bangladesh",
        period: "Apr 2025 – Present",
        summary:
          "Key account stewardship, B2B acquisition and delivery coordination in IT services.",
        highlights: [
          {
            index: "01",
            text: "Own a portfolio of key accounts as primary contact.",
          },
          {
            index: "02",
            text: "Convert new leads into long-term clients.",
          },
          {
            index: "03",
            text: "Coordinate internal teams for timely delivery.",
          },
          {
            index: "04",
            text: "Support sales strategy, pipeline and reporting.",
          },
        ],
        tags: [
          "Key Accounts",
          "Business Development",
          "Pipeline Reporting",
          "Cross-Functional Coordination",
        ],
      },
      {
        id: "freelance-product-builds",
        index: "02",
        badge: "Independent · Remote",
        role: "Product Strategy & Freelance Web Builds",
        company: "Independent Advisory & Digital Builds",
        location: "Dhaka · Remote",
        period: "2024 – Present",
        summary:
          "Scoping and building client-facing web platforms with founders.",
        highlights: [
          {
            index: "01",
            text: "Discovery and proposals that turn goals into deliverables.",
          },
          {
            index: "02",
            text: "Coordinate design and build for on-time launches.",
          },
          {
            index: "03",
            text: "Light CRM workflows, decks and post-launch support.",
          },
        ],
        tags: [
          "Product Builds",
          "Consultative Scoping",
          "Client Advisory",
          "Digital Delivery",
        ],
      },
      {
        id: "bansdoc-du",
        index: "03",
        badge: "Institutional Foundation",
        role: "Intern, Documentation & Library Services",
        company: "BANSDOC / Dhaka University Library",
        location: "Dhaka, Bangladesh",
        period: "Dec 2019 – Apr 2020",
        summary:
          "Archive management, digital cataloguing and information governance.",
        highlights: [
          {
            index: "01",
            text: "Hands-on archive and records management in government and academic settings.",
          },
          {
            index: "02",
            text: "Supported digitalization, cataloguing (MARC/OPAC), and reference services.",
          },
        ],
        tags: ["Archive & Records", "MARC / OPAC", "Digitalization"],
      },
    ] satisfies ExperienceItem[],
  },

  education: [
    {
      id: "ma-du",
      year: "2022",
      degree: "Master of Arts (MA)",
      field: "Information Science and Library Management",
      institution: "University of Dhaka",
      credentialType: "Postgraduate Degree",
      description:
        "Graduate specialization in structured information governance, organizational knowledge systems, and analytical documentation.",
    },
    {
      id: "ba-du",
      year: "2021",
      degree: "Bachelor of Arts (BA)",
      field: "Information Science and Library Management",
      institution: "University of Dhaka",
      credentialType: "Honours Degree",
      description:
        "Comprehensive academic grounding in information architecture, digital cataloguing, records management, and research methodology.",
    },
    {
      id: "hsc-barisal",
      year: "2016",
      degree: "Higher Secondary Certificate (HSC)",
      field: "Humanities",
      institution: "Amrita Lal Day College, Barisal",
      credentialType: "Higher Secondary",
    },
    {
      id: "ssc-jhalakathi",
      year: "2014",
      degree: "Secondary School Certificate (SSC)",
      field: "Humanities",
      institution: "Jhalakathi Govt. High School, Jhalakathi",
      credentialType: "Secondary Certificate",
      distinction: "Academic Distinction",
    },
  ] satisfies EducationItem[],

  leadership: [
    {
      id: "sugandha",
      role: "Former General Secretary",
      category: "Executive Governance",
      organization:
        "Dhaka University Students Association of Jhalakathi Sadar Upazila (Sugandha)",
      description:
        "Led member coordination, community programs, and institutional representation.",
    },
    {
      id: "information-parliament",
      role: "Former President",
      category: "Hall Community Leadership",
      organization: "“Information Parliament” hall community, University of Dhaka",
      description:
        "Presided over student dialogue forums, structured community governance, and collaborative initiatives.",
    },
    {
      id: "debating-club",
      role: "Former Member",
      category: "Persuasive Oratory",
      organization: "Sheikh Mujibur Rahman Hall Debating Club, University of Dhaka",
      description:
        "Sharpened persuasive argumentation, executive presence, and structured negotiation.",
    },
  ] satisfies LeadershipItem[],

  practiceShowcases: [
    {
      id: "key-account-growth",
      index: "01",
      category: "Strategic Stewardship",
      role: "Key Account Manager",
      timeline: "Apr 2025 – Present",
      status: "Active Portfolio",
      title: "Key Account Portfolio Growth",
      organization: "Be-Up Tech Agency (Betopia Group)",
      impactHook:
        "Single-point commercial stewardship expanding strategic B2B technology client retainers and delivery confidence.",
      description:
        "Serving as primary commercial steward for strategic IT & technology accounts—protecting satisfaction, coordinating delivery, and expanding enduring client partnerships.",
      challenge:
        "Enterprise IT engagements often fracture between initial sales promises and downstream technical delivery, risking scope drift and reduced client retention.",
      solution:
        "Instituted unified account ownership combining executive check-ins, clear milestone documentation, and proactive internal coordination across engineering and operations teams.",
      deliverables: [
        {
          index: "01",
          text: "Single point of executive accountability for strategic IT & technology accounts.",
        },
        {
          index: "02",
          text: "Proactive account health reviews, retention cadence, and expansion roadmaps.",
        },
        {
          index: "03",
          text: "Seamless handoff between client leadership and internal engineering squads.",
        },
      ],
      tags: ["Key Accounts", "Client Retention", "IT Services", "Delivery Ops"],
      liveUrl: "https://www.linkedin.com/in/mainul-islam-anik",
      liveLabel: "Visit LinkedIn Profile",
      isExternal: true,
      diagramKey: "key-account",
    },
    {
      id: "b2b-pipeline",
      index: "02",
      category: "Commercial Conversion",
      role: "Business Development Lead",
      timeline: "2025 – Present",
      status: "Operational System",
      title: "B2B Pipeline & Negotiation Architecture",
      organization: "Business Development & Sales Operations",
      impactHook:
        "CRM stage discipline and consultative scoping that turn leads into retainers.",
      description:
        "Lead qualification, consultative proposals and CRM tracking for long-term retainers.",
      challenge:
        "Ad-hoc outreach creates noisy pipelines and stalled negotiations.",
      solution:
        "A repeatable four-stage qualification framework with clean CRM stages.",
      deliverables: [
        {
          index: "01",
          text: "Disciplined CRM deal-stage tracking and transparent leadership forecasting.",
        },
        {
          index: "02",
          text: "Consultative scoping aligning budget, technical deliverables, and timelines.",
        },
        {
          index: "03",
          text: "Repeatable lead-to-retainer qualification playbook for IT services.",
        },
      ],
      tags: ["Lead Generation", "Consultative Sales", "CRM Pipeline", "Forecasting"],
      liveUrl: "https://mi-anik.vercel.app/",
      liveLabel: "Visit Live Portfolio",
      isExternal: true,
      diagramKey: "pipeline",
    },
    {
      id: "product-build-advisory",
      index: "03",
      category: "Freelance & Product Builds",
      role: "Product Strategy & Delivery Lead",
      timeline: "2024 – Present",
      status: "Available for Builds",
      title: "Executive Web & Product Build Advisory",
      organization: "Independent Advisory & Digital Builds",
      impactHook:
        "Scoping, positioning and launch for founder-led platforms.",
      description:
        "Turning founder goals into converting web platforms and clean onboarding.",
      challenge:
        "Early-stage brands ship fragmented sites that fail to convert.",
      solution:
        "Editorial architecture plus commercial discovery: clear positioning and direct inquiry flows.",
      deliverables: [
        {
          index: "01",
          text: "Executive positioning briefs, sitemap hierarchy, and commercial copy architecture.",
        },
        {
          index: "02",
          text: "Cross-functional milestone tracking from visual prototype to live production launch.",
        },
        {
          index: "03",
          text: "Conversion-ready direct contact & WhatsApp/email brief workflows.",
        },
      ],
      tags: ["Product Builds", "Web Architecture", "Client Advisory", "Conversion UX"],
      liveUrl: "https://mi-anik.vercel.app/",
      liveLabel: "Visit Live Showcase",
      isExternal: true,
      diagramKey: "product-builds",
    },
    {
      id: "institutional-systems",
      index: "04",
      category: "Information Governance",
      role: "Documentation & Library Intern",
      timeline: "Dec 2019 – Apr 2020",
      status: "Institutional Foundation",
      title: "Institutional Records & Knowledge Systems",
      organization: "BANSDOC & Dhaka University Library",
      impactHook:
        "Archival precision applied to audit-ready commercial records.",
      description:
        "MARC/OPAC cataloguing and digitalization applied to client documentation.",
      challenge:
        "Institutional archives lose discoverability without standard metadata.",
      solution:
        "Standard MARC/OPAC cataloguing and digital archiving, now in every client dossier.",
      deliverables: [
        {
          index: "01",
          text: "Audit-ready commercial briefs, contracts, and structured client delivery records.",
        },
        {
          index: "02",
          text: "Hands-on MARC/OPAC cataloguing and institutional digitalization execution.",
        },
        {
          index: "03",
          text: "Standardized knowledge accessibility across cross-functional teams.",
        },
      ],
      tags: ["MARC / OPAC", "Digitalization", "Records Governance", "Information Science"],
      liveUrl: "/Mainul_Islam_Anik_Resume.pdf",
      liveLabel: "Open Full Resume PDF",
      isExternal: true,
      diagramKey: "records",
    },
  ] satisfies PracticeShowcase[],

  contact: {
    headingLead: "LET’S",
    headingItalic: "make it",
    headingEnd: "REAL.",
    subtitle:
      "Key accounts, business development or a freelance build. Reach out directly.",
    email: "mainul.anik.du@gmail.com",
    phoneDisplay: "+880 1865-633433",
    phoneRaw: "+8801865633433",
    whatsappUrl: "https://wa.me/8801865633433?text=Hi%20Mainul%2C%20I%20just%20visited%20your%20portfolio%20and%20would%20love%20to%20connect.",
    linkedinUrl: "https://www.linkedin.com/in/mainul-islam-anik",
    linkedinDisplay: "linkedin.com/in/mainul-islam-anik",
    githubUrl: "https://github.com/mainulanikdu",
    githubDisplay: "github.com/mainulanikdu",
    location: "Banasree, Dhaka, Bangladesh",
    inquiryTopics: [
      "Key Account Partnership",
      "Business Development",
      "Client Consultation",
      "General Inquiry",
    ],
    channels: [
      {
        id: "email",
        index: "01",
        label: "Direct Email",
        value: "mainul.anik.du@gmail.com",
        href: "mailto:mainul.anik.du@gmail.com",
        copyValue: "mainul.anik.du@gmail.com",
      },
      {
        id: "whatsapp",
        index: "02",
        label: "WhatsApp Direct",
        value: "+880 1865-633433",
        href: "https://wa.me/8801865633433?text=Hi%20Mainul%2C%20I%20just%20visited%20your%20portfolio%20and%20would%20love%20to%20connect.",
        copyValue: "+8801865633433",
        external: true,
      },
      {
        id: "linkedin",
        index: "03",
        label: "LinkedIn Profile",
        value: "linkedin.com/in/mainul-islam-anik",
        href: "https://www.linkedin.com/in/mainul-islam-anik",
        copyValue: "https://www.linkedin.com/in/mainul-islam-anik",
        external: true,
      },
      {
        id: "github",
        index: "04",
        label: "GitHub Profile",
        value: "github.com/mainulanikdu",
        href: "https://github.com/mainulanikdu",
        copyValue: "https://github.com/mainulanikdu",
        external: true,
      },
      {
        id: "location",
        index: "05",
        label: "Location",
        value: "Banasree, Dhaka, Bangladesh",
        copyValue: "Banasree, Dhaka, Bangladesh",
      },
    ] satisfies DirectChannel[],
  },
} as const;
