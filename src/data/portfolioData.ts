// ==========================================
// CONFIGURATION: SOCIAL PROFILES
// Replace these placeholders with your actual public URLs
// ==========================================
export const GITHUB_URL = "https://github.com/workwithved12";
export const LINKEDIN_URL = "https://www.linkedin.com/in/vedant-lokhande-ab190a351/";
export const INSTAGRAM_URL = "https://www.instagram.com/itx_.vedant/";
export const LOVABLE_PROJECT_URL = "https://lovable.dev/projects/9b3a25d4-9326-4111-bb8e-2ca061974f09";
export const EMAIL_ADDRESS = "workwithved12@gmail.com";
export const PHONE_NUMBER = "+91 8482922271";

export interface GalleryMedia {
  id: string;
  url: string;
  caption: string;
  alt: string;
  isCertificate?: boolean;
}

export interface AchievementExperience {
  id: string;
  title: string;
  subtitle: string;
  category: 'Hackathons & Competitions' | 'Certifications' | 'Tech Events & Summits' | 'Speaking & Recognition' | 'Leadership & Community';
  organization: string;
  date: string;
  description: string;
  keyHighlights: string[];
  certificateDetails?: {
    issuer: string;
    courseName: string;
    completionDate: string;
    poweredBy?: string;
    certificateId?: string;
  };
  eventLocation?: string;
  media: GalleryMedia[];
  cursorLabel: string;
  badge: string;
  accentColor: string;
}

export interface LeadershipCommunityRole {
  id: string;
  entity: string;
  role: string;
  type: 'Leadership' | 'Community' | 'Hackathon';
  year?: string;
  summary: string;
  highlights: string[];
  cursorLabel: string;
  accentColor: string;
  eventContext?: {
    isEventFact: true;
    title: string;
    metrics: string[];
    recordNote?: string;
  };
}

export interface AchievementItem {
  id: string;
  title: string;
  roleOrCategory: string;
  hierarchyType: 'ACHIEVEMENTS' | 'LEADERSHIP' | 'COMMUNITY';
  description: string;
  year?: string;
  cursorLabel: string;
  badge?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  status: string;
  period: string;
  description: string;
  highlights: string[];
}

export const PORTFOLIO_DATA = {
  personal: {
    fullName: "Vedant Kisan Lokhande",
    displayName: "VEDANT LOKHANDE",
    primaryIdentity: "DATA SCIENCE • AI • GENAI • BUILDER",
    supportingLine: "Building with data, AI and ambitious teams.",
    alternativeLine: "Exploring data, artificial intelligence and building technology through hackathons and communities.",
    email: EMAIL_ADDRESS,
    phone: PHONE_NUMBER,
    githubUrl: GITHUB_URL,
    linkedinUrl: LINKEDIN_URL,
    location: "India",
    timezone: "IST (UTC+5:30)",
  },

  // Near Hero Metadata / Statistics
  heroStats: [
    { value: "10+", label: "HACKATHONS", detail: "Competitive Sprints", cursor: "10+ BUILDS" },
    { value: "01", label: "TECH LEAD ROLE", detail: "SUNHACKS 2025", cursor: "TECH LEAD" },
    { value: "02+", label: "TECH COMMUNITIES", detail: "Team Nest & Dark Arcane", cursor: "COMMUNITY" },
    { value: "AI / GENAI", label: "CORE FOCUS", detail: "Data & Model Pipelines", cursor: "GENAI" },
  ],

  // Role Badges near hero
  heroRolePills: [
    { role: "CORE TEAM · TECH LEAD", target: "SUNHACKS 2025", cursor: "TECH LEAD" },
    { role: "CORE MEMBER", target: "TEAM NEST", cursor: "CORE MEMBER" },
    { role: "MEMBER", target: "TEAM DARK ARCANE", cursor: "MEMBER" },
    { role: "BUILDER", target: "10+ HACKATHONS", cursor: "10+ BUILDS" },
  ],

  // ==========================================
  // PREMIUM ACHIEVEMENTS, CERTIFICATIONS & EXPERIENCES GALLERY
  // ==========================================
  achievementsAndExperiences: [
    {
      id: "sih-2026-parul",
      title: "Smart India Hackathon 2026",
      subtitle: "Institute-Level Selection Round · Parul University",
      category: "Hackathons & Competitions",
      organization: "Parul University (Host) · Ministry of Education Innovation Cell",
      date: "2026",
      description: "Participated in the Smart India Hackathon (SIH 2026) Institute-Level Internal Selection Round hosted at Parul University. Collaborated with a competitive engineering team to prototype and pitch technical solutions under national competition standards.",
      keyHighlights: [
        "Institute-Level Internal Selection Round at Parul University",
        "Official SIH 2026 Participation Certificate",
        "High-Intensity Problem Solving & Rapid MVP Scoping",
        "Collaborative Sprint Architecture & Team Pitching"
      ],
      certificateDetails: {
        issuer: "Parul University / Smart India Hackathon 2026",
        courseName: "SIH 2026 Institute-Level Internal Hackathon",
        completionDate: "2026",
        poweredBy: "Ministry of Education's Innovation Cell"
      },
      eventLocation: "Parul University Campus",
      cursorLabel: "SIH 2026",
      badge: "Hackathon Certificate",
      accentColor: "from-amber-500 to-orange-600",
      media: [
        {
          id: "sih-cert",
          url: "/achievements/sih-2026-certificate.jpg",
          caption: "SIH 2026 Participation Certificate",
          alt: "Official Certificate of Participation for Smart India Hackathon 2026 Institute-Level Round at Parul University awarded to Vedant Kisan Lokhande.",
          isCertificate: true
        },
        {
          id: "sih-team",
          url: "/achievements/sih-2026-team.jpg",
          caption: "SIH 2026 Engineering Team Sprint",
          alt: "Team collaboration, whiteboarding and system architecture during SIH 2026 at Parul University.",
          isCertificate: false
        },
        {
          id: "sih-event",
          url: "/achievements/sih-2026-event.jpg",
          caption: "Hackathon Arena & Pitch Session",
          alt: "Presentation session and hackathon event moments at Parul University for Smart India Hackathon 2026.",
          isCertificate: false
        }
      ]
    },
    {
      id: "power-bi-microsoft",
      title: "Microsoft Power BI for Beginners",
      subtitle: "Course Completion Certificate · Powered by Microsoft",
      category: "Certifications",
      organization: "Simplilearn SkillUp (Powered by Microsoft)",
      date: "21 November 2026",
      description: "Earned the official Power BI for Beginners certificate issued through Simplilearn SkillUp and powered by Microsoft. Mastered end-to-end business intelligence principles, interactive reporting, data modeling, DAX queries, and visual analytics.",
      keyHighlights: [
        "Issued by Simplilearn SkillUp · Powered by Microsoft",
        "Completion Date: 21 November 2026",
        "Hands-on BI Dashboard Building & Visual Storytelling",
        "Data Transformation, Relationships & DAX Fundamentals"
      ],
      certificateDetails: {
        issuer: "Simplilearn SkillUp",
        courseName: "Power BI for Beginners",
        completionDate: "21 November 2026",
        poweredBy: "Microsoft",
        certificateId: "11064082"
      },
      cursorLabel: "POWER BI",
      badge: "Microsoft Certified",
      accentColor: "from-yellow-500 to-amber-600",
      media: [
        {
          id: "power-bi-cert",
          url: "/achievements/power-bi-certificate.jpg",
          caption: "Power BI for Beginners Certificate",
          alt: "Official Certificate of Course Completion in Power BI for Beginners issued by Simplilearn SkillUp, powered by Microsoft on 21 November 2026 to Vedant Kisan Lokhande (Certificate code: 11064082).",
          isCertificate: true
        }
      ]
    },
    {
      id: "mumbai-tech-week",
      title: "Mumbai Tech Week",
      subtitle: "Industry Networking, Technology Keynotes & Event Experience",
      category: "Tech Events & Summits",
      organization: "Mumbai Tech Week",
      date: "2026",
      description: "Attended Mumbai Tech Week, engaging in high-impact networking with engineers, startup founders, and technical leaders. Participated in deep-dive keynote sessions covering frontier AI systems, developer tooling, and modern tech infrastructure.",
      keyHighlights: [
        "In-Person Networking with Startup Founders & Senior Engineers",
        "Keynote Sessions on Generative AI, Cloud Infrastructure & Systems",
        "Tech Community Exchange & Ecosystem Collaboration",
        "Team & Networking Moments Across Event Stages"
      ],
      eventLocation: "Mumbai, India",
      cursorLabel: "TECH WEEK",
      badge: "Tech Summit",
      accentColor: "from-blue-600 to-indigo-600",
      media: [
        {
          id: "mtw-networking",
          url: "/achievements/mumbai-tech-week-1.jpg",
          caption: "Mumbai Tech Week — Networking & Keynotes",
          alt: "Vedant Kisan Lokhande networking with industry practitioners and participating in technology keynotes at Mumbai Tech Week.",
          isCertificate: false
        },
        {
          id: "mtw-team",
          url: "/achievements/mumbai-tech-week-team.jpg",
          caption: "Team & Builder Meetups at Mumbai Tech Week",
          alt: "Collaborative tech community moments and peer engineering discussions at Mumbai Tech Week.",
          isCertificate: false
        },
        {
          id: "mtw-2",
          url: "/achievements/mumbai-tech-week-2.jpg",
          caption: "Mumbai Tech Week — Team & Community Wall",
          alt: "Vedant Kisan Lokhande with fellow tech builders in front of the Mumbai Tech Week stage backdrop.",
          isCertificate: false
        },
        {
          id: "mtw-3",
          url: "/achievements/mumbai-tech-week-3.jpg",
          caption: "Mumbai Tech Week — Industry Partner Wall",
          alt: "Networking and team photo in front of industry partners at Mumbai Tech Week.",
          isCertificate: false
        }
      ]
    },
    {
      id: "public-speaking-recognition",
      title: "Public Speaking & Presentations",
      subtitle: "Technical Demos, Stage Presentations & Ecosystem Recognition",
      category: "Speaking & Recognition",
      organization: "Tech Summits & University Hackathons",
      date: "2025 — 2026",
      description: "Presented technical architectures, data models, and software prototypes on live stages before academic juries and technology panels. Grounded in genuine speaking experiences, clear communication, and community recognition.",
      keyHighlights: [
        "Live Stage Technical Demonstrations & Architectural Breakdowns",
        "Communicating Data Science & GenAI Solutions to Diverse Audiences",
        "Q&A Defenses with Academic & Industry Panels",
        "Peer & Ecosystem Acknowledgment across Campus & Hackathon Summits"
      ],
      cursorLabel: "SPEAKING",
      badge: "Stage & Demos",
      accentColor: "from-purple-600 to-violet-600",
      media: [
        {
          id: "speaking-stage",
          url: "/achievements/speaking-stage-1.jpg",
          caption: "Live Stage Presentation & Technical Walkthrough",
          alt: "Vedant Kisan Lokhande delivering an architectural stage presentation and live demonstration at a technical summit.",
          isCertificate: false
        },
        {
          id: "speaking-recog",
          url: "/achievements/speaking-recognition.jpg",
          caption: "Stage Recognition & Technical Discourse",
          alt: "Recognition and technical discussion moments during public presentations and hackathon demo stages.",
          isCertificate: false
        },
        {
          id: "speaking-group",
          url: "/achievements/speaking-group.jpg",
          caption: "Stage Group & Certificate Presentation",
          alt: "Group photograph on stage with certificates and fellow participants.",
          isCertificate: false
        }
      ]
    },
    {
      id: "sunhacks-2025-leadership",
      title: "SUNHACKS 2025",
      subtitle: "Core Team Member — Tech Lead · Sandip University",
      category: "Leadership & Community",
      organization: "Sandip University",
      date: "2025",
      description: "Core team member and Tech Lead for SUNHACKS 2025, an Asia-record Generative AI hackathon hosted by Sandip University. Coordinated technical platform operations, live infrastructure, and hackathon execution.",
      keyHighlights: [
        "Core Team & Technical Leadership",
        "Official Sandip University Record: Asia Book of Records for GenAI participants",
        "3,000+ Registrations · 1,746 Attendees (Event Statistic)",
        "Platform Infrastructure & Sprint Coordination"
      ],
      cursorLabel: "TECH LEAD",
      badge: "Tech Lead Role",
      accentColor: "from-amber-400 to-amber-600",
      media: [
        {
          id: "sunhacks-stage",
          url: "/achievements/sunhacks-2025-stage.jpg",
          caption: "SUNHACKS 2025 — Technical Operations & Core Team",
          alt: "Core team technical operations and stage coordination during SUNHACKS 2025 at Sandip University.",
          isCertificate: false
        }
      ]
    }
  ] as AchievementExperience[],

  // "WHERE I BUILD" / "THE ECOSYSTEM" - Dedicated Interactive Timeline Roles
  ecosystemTimeline: [
    {
      id: "sunhacks-2025",
      entity: "SUNHACKS 2025",
      role: "Core Team Member — Tech Lead",
      type: "Leadership",
      year: "2025",
      summary: "Core team member and Tech Lead contributing to the technology, operations, and execution of SUNHACKS 2025, a large-scale Generative AI hackathon hosted by Sandip University.",
      highlights: [
        "Core Team & Technical Leadership",
        "Generative AI Hackathon Architecture",
        "Hackathon Operations & Platform Infrastructure",
        "Collaborative Tech Coordination Across Squads"
      ],
      cursorLabel: "TECH LEAD",
      accentColor: "from-amber-400 to-amber-600",
      eventContext: {
        isEventFact: true,
        title: "Official Event Context (Sandip University)",
        metrics: [
          "Asia's Largest Generative AI Hackathon Initiative",
          "3,000+ Total Registrations",
          "1,800 Shortlisted Applicants",
          "1,746 Attendees"
        ],
        recordNote: "Entered the Asia Book of Records for maximum participants in a Generative AI tech hackathon."
      }
    },
    {
      id: "team-nest",
      entity: "TEAM NEST",
      role: "Core Member",
      type: "Community",
      year: "2024 — Present",
      summary: "Core member of Team Nest, contributing to technology, collaboration, community building and project execution.",
      highlights: [
        "Core Team Membership",
        "Technology & Rapid Engineering",
        "Team Building & Peer Mentorship",
        "Community & Practical Innovation"
      ],
      cursorLabel: "CORE MEMBER",
      accentColor: "from-blue-500 to-indigo-600"
    },
    {
      id: "team-dark-arcane",
      entity: "TEAM DARK ARCANE",
      role: "Team Member / Community Member",
      type: "Community",
      year: "2023 — Present",
      summary: "Member of Team Dark Arcane, contributing to the technology and hackathon ecosystem.",
      highlights: [
        "Team Dark Arcane Member",
        "Technology Community Collaboration",
        "Hackathon Ecosystem Building",
        "Collaborative Sprint Problem Solving"
      ],
      cursorLabel: "MEMBER",
      accentColor: "from-purple-500 to-violet-700"
    },
    {
      id: "techudaan",
      entity: "TECHUDAAN",
      role: "Event Head / Organising Team",
      type: "Leadership",
      year: "2024 — 2025",
      summary: "Served as Event Head on the organising team for TechUdaan, coordinating student technical activities, logistics, and event execution.",
      highlights: [
        "Event Head & Organising Team",
        "Student Technical Event Execution",
        "Cross-Team Coordination & Operations",
        "Campus Technology Community Building"
      ],
      cursorLabel: "EVENT HEAD",
      accentColor: "from-blue-500 to-indigo-600"
    },
    {
      id: "hackathons-10plus",
      entity: "10+ HACKATHONS",
      role: "Builder & Competitor",
      type: "Hackathon",
      year: "Ongoing",
      summary: "Participated in 10+ hackathons, building, experimenting and collaborating under tight timelines. Testing ideas, failing fast, and converting problems into working software.",
      highlights: [
        "10+ Competitive Hackathon Sprints",
        "Building, Experimenting & Collaborating Under Pressure",
        "Rapid Prototyping & Zero-to-One Delivery",
        "Cross-functional Teamwork in 24-48h Windows"
      ],
      cursorLabel: "10+ BUILDS",
      accentColor: "from-emerald-500 to-teal-700"
    }
  ] as LeadershipCommunityRole[],

  // Distinct Hierarchical Categorization
  hierarchy: {
    achievements: [
      {
        id: "ach-sih",
        title: "Smart India Hackathon 2026",
        roleOrCategory: "Institute-Level Selection Round · Parul University",
        hierarchyType: "ACHIEVEMENTS",
        description: "Participated in the SIH 2026 internal selection round at Parul University with official certificate.",
        year: "2026",
        cursorLabel: "SIH 2026",
        badge: "Hackathon Certificate"
      },
      {
        id: "ach-power-bi",
        title: "Microsoft Power BI for Beginners",
        roleOrCategory: "Simplilearn SkillUp · Powered by Microsoft",
        hierarchyType: "ACHIEVEMENTS",
        description: "Official course completion certificate issued on 21 November 2026.",
        year: "2026",
        cursorLabel: "POWER BI",
        badge: "Certified"
      },
      {
        id: "ach-1",
        title: "SUNHACKS 2025",
        roleOrCategory: "Core Team · Tech Lead",
        hierarchyType: "ACHIEVEMENTS",
        description: "Contributed as Core Team Member and Tech Lead to the technical execution of SUNHACKS 2025.",
        year: "2025",
        cursorLabel: "TECH LEAD",
        badge: "Flagship Event"
      },
      {
        id: "ach-2",
        title: "10+ Hackathons Competed",
        roleOrCategory: "Builder & Sprint Participant",
        hierarchyType: "ACHIEVEMENTS",
        description: "Participated in 10+ hackathons, building, experimenting and collaborating under tight timelines.",
        year: "Ongoing",
        cursorLabel: "10+ BUILDS",
        badge: "Practical Grit"
      }
    ] as AchievementItem[],

    leadership: [
      {
        id: "lead-1",
        title: "SUNHACKS 2025",
        roleOrCategory: "Core Team / Tech Lead",
        hierarchyType: "LEADERSHIP",
        description: "Led technical operations, infrastructure, and execution for the large-scale Generative AI hackathon hosted by Sandip University.",
        year: "2025",
        cursorLabel: "TECH LEAD",
        badge: "Leadership"
      }
    ] as AchievementItem[],

    community: [
      {
        id: "comm-mtw",
        title: "Mumbai Tech Week",
        roleOrCategory: "Attendee & Community Networker",
        hierarchyType: "COMMUNITY",
        description: "Engaged with industry practitioners, founders, and keynotes on frontier tech and AI.",
        year: "2026",
        cursorLabel: "TECH WEEK",
        badge: "Tech Summit"
      },
      {
        id: "comm-speaking",
        title: "Public Speaking & Presentations",
        roleOrCategory: "Technical Speaker & Presenter",
        hierarchyType: "COMMUNITY",
        description: "Delivered live stage presentations and technical project demonstrations.",
        year: "2025 — 2026",
        cursorLabel: "SPEAKING",
        badge: "Stage & Demos"
      },
      {
        id: "comm-1",
        title: "Team Nest",
        roleOrCategory: "Core Member",
        hierarchyType: "COMMUNITY",
        description: "Core member contributing to technology, collaboration, community building and execution.",
        cursorLabel: "CORE MEMBER",
        badge: "Core Member"
      },
      {
        id: "comm-2",
        title: "Team Dark Arcane",
        roleOrCategory: "Team Member / Community Member",
        hierarchyType: "COMMUNITY",
        description: "Member of Team Dark Arcane, contributing to the technology and hackathon ecosystem.",
        cursorLabel: "MEMBER",
        badge: "Member"
      }
    ] as AchievementItem[]
  },

  // Academic Degrees
  education: [
    {
      degree: "Master of Science (MSc) in Data Science",
      institution: "Currently Pursuing",
      status: "In Progress",
      period: "Current",
      description: "Deepening theoretical and practical foundations in statistical modeling, machine learning, data engineering, and modern AI algorithms.",
      highlights: [
        "Advanced data analysis and machine learning methodologies",
        "Applied GenAI and data-driven problem solving",
        "Continuous practical exploration through academic & competition projects"
      ]
    },
    {
      degree: "Bachelor's Degree",
      institution: "Sandip University",
      status: "Completed",
      period: "Alum",
      description: "Completed undergraduate degree program from Sandip University, developing core analytical reasoning and foundational computing knowledge.",
      highlights: [
        "Core computational & mathematical fundamentals",
        "Active student participation in university tech initiatives and hackathons",
        "Foundation for specialized postgraduate studies in Data Science"
      ]
    }
  ] as EducationItem[],

  // Honest Technical Competencies
  skills: {
    "Data Science & Analytics": [
      { name: "Python", level: "Primary Language" },
      { name: "Power BI & Dashboards", level: "Certified (Microsoft)" },
      { name: "Data Analysis & Pandas", level: "Applied" },
      { name: "Statistical Modeling", level: "Academic Focus" },
      { name: "Machine Learning Concepts", level: "In Practice" },
      { name: "Data Visualization", level: "Applied" }
    ],
    "AI & Generative AI": [
      { name: "Generative AI Architectures", level: "Hackathon Focus" },
      { name: "Prompt Engineering & Evaluation", level: "Practical" },
      { name: "LLM API Integrations", level: "Applied" },
      { name: "Rapid Prototyping & MVPs", level: "Specialty" }
    ],
    "Development & Hackathon Toolkit": [
      { name: "Modern Web Frontends", level: "Applied" },
      { name: "Git & Version Control", level: "Daily Workflow" },
      { name: "API Consumption & REST", level: "Practical" },
      { name: "Agile Sprint Collaboration", level: "10+ Hackathons" }
    ]
  }
};
