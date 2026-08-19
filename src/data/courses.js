const courses = [

  // ================= AI TOOLS =================

  {
    id: 1,
    slug: "chatgpt-mastery",
    category: "AI Tools",
    title: "ChatGPT Mastery",
    duration: "2 Months",
    rating: 4.9,
    students: "2500+",
    price: 1999,
    oldPrice: 3999,
    image: "/chatgpt.webp",
    description:
      "Master ChatGPT from beginner to advanced level with real-world projects.",

    learn: [
      "Prompt Engineering",
      "Content Writing",
      "AI Automation",
      "Business Use Cases",
      "Real Projects"
    ],

    curriculum: [
      "Introduction to ChatGPT",
      "Prompt Techniques",
      "Advanced Prompting",
      "Automation Tools",
      "Final Project"
    ]
  },

  {
    id: 2,
    slug: "google-gemini-ai",
    category: "AI Tools",
    title: "Google Gemini AI",
    duration: "1 Month",
    rating: 4.8,
    students: "1800+",
    price: 999,
    oldPrice: 1999,
    image: "/gemini.webp",
    description:
      "Learn Google Gemini AI and create powerful AI workflows.",

    learn: [
      "Gemini Basics",
      "Image Generation",
      "Research",
      "AI Workflows",
      "Projects"
    ],

    curriculum: [
      "Getting Started",
      "Gemini Features",
      "AI Workflows",
      "Real Applications",
      "Mini Project"
    ]
  },

  {
    id: 3,
    slug: "claude-ai",
    category: "AI Tools",
    title: "Claude AI",
    duration: "1 Month",
    rating: 4.8,
    students: "1500+",
    price: 999,
    oldPrice: 1999,
    image: "/claude.webp",
    description:
      "Use Claude AI for content writing, coding and automation.",

    learn: [
      "Claude Basics",
      "Coding Assistance",
      "Writing",
      "Automation",
      "Projects"
    ],

    curriculum: [
      "Introduction",
      "Content Writing",
      "Coding",
      "Automation",
      "Final Assignment"
    ]
  },

  {
    id: 4,
    slug: "midjourney-ai",
    category: "AI Tools",
    title: "Midjourney AI",
    duration: "1 Month",
    rating: 4.9,
    students: "1300+",
    price: 1499,
    oldPrice: 2999,
    image: "/midjourney.webp",
    description:
      "Generate stunning AI images professionally.",

    learn: [
      "Prompt Writing",
      "AI Art",
      "Photography",
      "Commercial Design",
      "Projects"
    ],

    curriculum: [
      "Introduction",
      "Prompt Design",
      "Image Styles",
      "Professional Workflow",
      "Portfolio Project"
    ]
  },

  {
    id: 5,
    slug: "github-copilot",
    category: "AI Tools",
    title: "GitHub Copilot",
    duration: "1 Month",
    rating: 4.7,
    students: "1700+",
    price: 999,
    oldPrice: 1999,
    image: "/copilot.webp",
    description:
      "Become productive using AI coding assistant.",

    learn: [
      "Copilot Setup",
      "Code Generation",
      "Debugging",
      "Productivity",
      "Projects"
    ],

    curriculum: [
      "Getting Started",
      "AI Coding",
      "Debugging",
      "Best Practices",
      "Final Project"
    ]
  },

  // ================= TECHNICAL =================

  {
    id: 6,
    slug: "mern-stack",
    category: "Technical",
    title: "MERN Stack",
    duration: "6 Months",
    rating: 4.9,
    students: "5200+",
    price: 24999,
    oldPrice: 49999,
    image: "/mern.webp",
    description:
      "MongoDB Express React Node complete development.",

    learn: [
      "HTML & CSS",
      "JavaScript",
      "React",
      "Node.js",
      "MongoDB",
      "Projects"
    ],

    curriculum: [
      "Frontend Basics",
      "JavaScript",
      "React",
      "Backend",
      "MongoDB",
      "Authentication",
      "Deployment"
    ]
  },

  {
    id: 7,
    slug: "java-full-stack",
    category: "Technical",
    title: "Java Full Stack",
    duration: "6 Months",
    rating: 4.8,
    students: "4800+",
    price: 24999,
    oldPrice: 49999,
    image: "/java.webp",
    description:
      "Java Spring Boot React MySQL projects.",

    learn: [
      "Core Java",
      "Spring Boot",
      "React",
      "MySQL",
      "REST API",
      "Projects"
    ],

    curriculum: [
      "Java Basics",
      "OOP Concepts",
      "Spring Boot",
      "Database",
      "React Frontend",
      "Deployment"
    ]
  },

  {
    id: 8,
    slug: "react-development",
    category: "Technical",
    title: "React Development",
    duration: "3 Months",
    rating: 4.9,
    students: "3500+",
    price: 12999,
    oldPrice: 19999,
    image: "/course8.webp",
    description:
      "React Hooks Redux Routing API Projects.",

    learn: [
      "React Basics",
      "Hooks",
      "React Router",
      "Redux",
      "API Integration",
      "Projects"
    ],

    curriculum: [
      "React Introduction",
      "Components",
      "Hooks",
      "Routing",
      "Redux",
      "Final Project"
    ]
  },

  {
    id: 9,
    slug: "python-development",
    category: "Technical",
    title: "Python Development",
    duration: "4 Months",
    rating: 4.8,
    students: "3100+",
    price: 19999,
    oldPrice: 29999,
    image: "/course15.webp",
    description:
      "Python programming with Django projects.",

    learn: [
      "Python Basics",
      "OOP",
      "Django",
      "REST API",
      "Projects"
    ],

    curriculum: [
      "Python",
      "Functions",
      "OOP",
      "Django",
      "API",
      "Deployment"
    ]
  },

  {
    id: 13,
    slug: "backend-development",
    category: "Technical",
    title: "Backend Development",
    duration: "3 Months",
    rating: 4.8,
    students: "2400+",
    price: 12999,
    oldPrice: 21999,
    image: "/course9.webp",
    description:
      "Build secure, scalable server-side applications and APIs with Node.js and Express.",

    learn: [
      "Node.js Fundamentals",
      "Express.js",
      "REST API Design",
      "Database Integration",
      "Authentication",
      "Deployment"
    ],

    curriculum: [
      "Node.js Basics",
      "Express Framework",
      "Working With Databases",
      "Building REST APIs",
      "Authentication & Security",
      "Deployment & Hosting"
    ]
  },

  {
    id: 14,
    slug: "flutter-development",
    category: "Technical",
    title: "Flutter Development",
    duration: "3 Months",
    rating: 4.8,
    students: "2100+",
    price: 12999,
    oldPrice: 21999,
    image: "/course13.webp",
    description:
      "Build high-performance Android and iOS apps from one codebase with Flutter and Dart.",

    learn: [
      "Dart Basics",
      "Flutter Widgets",
      "State Management",
      "API Integration",
      "App Deployment"
    ],

    curriculum: [
      "Dart Fundamentals",
      "Flutter UI & Widgets",
      "Navigation & State Management",
      "Connecting APIs",
      "Animations",
      "Publishing To Play Store / App Store"
    ]
  },

  {
    id: 15,
    slug: "sql-server-database-management",
    category: "Technical",
    title: "SQL Server & Database Management",
    duration: "2 Months",
    rating: 4.7,
    students: "1900+",
    price: 9999,
    oldPrice: 16999,
    image: "/course17.webp",
    description:
      "Design, query and manage relational databases using Microsoft SQL Server.",

    learn: [
      "Database Design",
      "T-SQL Queries",
      "Stored Procedures",
      "Performance Tuning",
      "Backup & Security"
    ],

    curriculum: [
      "Database Fundamentals",
      "Writing T-SQL",
      "Joins & Subqueries",
      "Stored Procedures & Triggers",
      "Performance Optimization",
      "Real-World Project"
    ]
  },

  // ================= NON TECHNICAL =================

  {
    id: 10,
    slug: "digital-marketing",
    category: "Non Technical",
    title: "Digital Marketing",
    duration: "4 Months",
    rating: 4.9,
    students: "4000+",
    price: 19999,
    oldPrice: 29999,
    image: "/course11.webp",
    description:
      "SEO Google Ads Meta Ads Email Marketing.",

    learn: [
      "SEO",
      "Google Ads",
      "Facebook Ads",
      "Email Marketing",
      "Analytics"
    ],

    curriculum: [
      "Marketing Basics",
      "SEO",
      "Google Ads",
      "Meta Ads",
      "Analytics",
      "Projects"
    ]
  },

  {
    id: 11,
    slug: "graphic-designing",
    category: "Non Technical",
    title: "Graphic Designing",
    duration: "4 Months",
    rating: 4.8,
    students: "2900+",
    price: 19999,
    oldPrice: 29999,
    image: "/course6.webp",
    description:
      "Photoshop Illustrator Canva Figma.",

    learn: [
      "Photoshop",
      "Illustrator",
      "Canva",
      "Figma",
      "Branding"
    ],

    curriculum: [
      "Design Principles",
      "Photoshop",
      "Illustrator",
      "Canva",
      "Figma",
      "Portfolio"
    ]
  },

  {
    id: 12,
    slug: "seo-mastery",
    category: "Non Technical",
    title: "SEO Mastery",
    duration: "2 Months",
    rating: 4.7,
    students: "2200+",
    price: 9999,
    oldPrice: 14999,
    image: "/course16.webp",
    description:
      "Complete Search Engine Optimization course.",

    learn: [
      "On Page SEO",
      "Off Page SEO",
      "Technical SEO",
      "Keyword Research",
      "Google Search Console"
    ],

    curriculum: [
      "SEO Basics",
      "Keyword Research",
      "On Page",
      "Off Page",
      "Technical SEO",
      "Live Projects"
    ]
  },

  {
    id: 16,
    slug: "business-development",
    category: "Non Technical",
    title: "Business Development",
    duration: "2 Months",
    rating: 4.7,
    students: "2600+",
    price: 8999,
    oldPrice: 14999,
    image: "/course2.webp",
    description:
      "Master client acquisition, lead generation and deal closing for a career in business growth.",

    learn: [
      "Lead Generation",
      "Sales Pitching",
      "Client Acquisition",
      "CRM Tools",
      "Negotiation"
    ],

    curriculum: [
      "Fundamentals Of Business Development",
      "Market Research",
      "Lead Generation Strategies",
      "Sales Pitching",
      "CRM & Deal Tracking",
      "Negotiation & Closing"
    ]
  },

  {
    id: 17,
    slug: "ui-ux-design",
    category: "Non Technical",
    title: "UI/UX Design",
    duration: "3 Months",
    rating: 4.9,
    students: "3200+",
    price: 13999,
    oldPrice: 22999,
    image: "/course10.webp",
    description:
      "Design user-friendly digital products with modern UI/UX principles and Figma.",

    learn: [
      "Design Principles",
      "Wireframing",
      "Figma",
      "Prototyping",
      "User Research"
    ],

    curriculum: [
      "Introduction To UI/UX",
      "Wireframing & Layouts",
      "Figma Essentials",
      "Prototyping & Interaction",
      "Usability Testing",
      "Portfolio Project"
    ]
  },

  {
    id: 18,
    slug: "email-marketing",
    category: "Non Technical",
    title: "Email Marketing",
    duration: "1 Month",
    rating: 4.6,
    students: "1400+",
    price: 5999,
    oldPrice: 9999,
    image: "/course12.webp",
    description:
      "Plan and run email campaigns that engage subscribers and drive conversions.",

    learn: [
      "Campaign Strategy",
      "List Segmentation",
      "Automation",
      "A/B Testing",
      "Analytics"
    ],

    curriculum: [
      "Email Marketing Basics",
      "Building Campaigns",
      "Segmentation & Personalization",
      "Automation Workflows",
      "Analytics & Optimization"
    ]
  },

  {
    id: 19,
    slug: "customer-support-crm",
    category: "Non Technical",
    title: "Customer Support & CRM",
    duration: "1 Month",
    rating: 4.6,
    students: "1600+",
    price: 5999,
    oldPrice: 9999,
    image: "/course14.webp",
    description:
      "Deliver excellent customer service using modern support and CRM tools.",

    learn: [
      "Communication Skills",
      "Ticketing Tools",
      "CRM Software",
      "Conflict Resolution",
      "Reporting"
    ],

    curriculum: [
      "Customer Support Basics",
      "Communication & Etiquette",
      "Ticketing Systems",
      "CRM Tools",
      "Handling Escalations"
    ]
  },

  {
    id: 20,
    slug: "social-media-marketing-meta-ads",
    category: "Non Technical",
    title: "Social Media Marketing (Meta Ads)",
    duration: "2 Months",
    rating: 4.8,
    students: "2800+",
    price: 9999,
    oldPrice: 16999,
    image: "/course18.webp",
    description:
      "Run high-performing Facebook and Instagram ad campaigns with smart audience targeting.",

    learn: [
      "Meta Ads Manager",
      "Audience Targeting",
      "Campaign Optimization",
      "Creative Strategy",
      "Analytics"
    ],

    curriculum: [
      "Social Media Marketing Basics",
      "Meta Ads Manager",
      "Targeting & Budgeting",
      "Creative & Copywriting",
      "Optimization & Reporting"
    ]
  }

];

export default courses;
