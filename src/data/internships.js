const internships = [

  // ================= TECHNICAL =================

  {
    id: 1,
    slug: "web-development-internship",
    category: "Technical",
    mode: "Both",
    title: "Web Development Internship",
    duration: "6 Weeks",
    rating: 4.8,
    students: "3100+",
    price: 4999,
    oldPrice: 8999,
    image: "/course3.webp",
    description:
      "Work on real client websites and web apps using HTML, CSS, JavaScript and React.",
    learn: ["HTML & CSS", "JavaScript", "React Basics", "Git & GitHub", "Live Client Project"],
    curriculum: ["Web Fundamentals", "JavaScript Essentials", "React Basics", "Version Control", "Live Project Work", "Final Presentation"]
  },

  {
    id: 2,
    slug: "app-development-internship",
    category: "Technical",
    mode: "Online",
    title: "App Development Internship",
    duration: "6 Weeks",
    rating: 4.7,
    students: "1800+",
    price: 4999,
    oldPrice: 8999,
    image: "/course4.webp",
    description:
      "Build and ship a real cross-platform mobile app using Flutter under mentor guidance.",
    learn: ["Dart Basics", "Flutter Widgets", "State Management", "API Integration", "App Store Deployment"],
    curriculum: ["Flutter Setup & Dart Basics", "UI With Widgets", "State Management", "Connecting APIs", "Testing & Deployment"]
  },

  {
    id: 3,
    slug: "backend-development-internship",
    category: "Technical",
    mode: "Both",
    title: "Backend Development Internship",
    duration: "6 Weeks",
    rating: 4.8,
    students: "2000+",
    price: 4999,
    oldPrice: 8999,
    image: "/course9.webp",
    description:
      "Build and deploy real backend services and REST APIs using Node.js and Express.",
    learn: ["Node.js", "Express.js", "REST APIs", "Databases", "Deployment"],
    curriculum: ["Node.js & Express Basics", "Building REST APIs", "Working With Databases", "Authentication", "Live Project & Deployment"]
  },

  {
    id: 4,
    slug: "data-analytics-internship",
    category: "Technical",
    mode: "Online",
    title: "Data Analytics Internship",
    duration: "4 Weeks",
    rating: 4.6,
    students: "1500+",
    price: 3999,
    oldPrice: 6999,
    image: "/course19.webp",
    description:
      "Work with real datasets using SQL and Excel to build reports and dashboards.",
    learn: ["SQL Queries", "Excel & Reporting", "Data Cleaning", "Dashboards", "Presenting Insights"],
    curriculum: ["SQL Fundamentals", "Data Cleaning", "Queries & Reporting", "Dashboard Building", "Final Case Study"]
  },

  {
    id: 9,
    slug: "frontend-development-internship",
    category: "Technical",
    mode: "Both",
    title: "Frontend Development Internship",
    duration: "4 Weeks",
    rating: 4.7,
    students: "2200+",
    price: 3499,
    oldPrice: 5999,
    image: "/course8.webp",
    description:
      "Build real, responsive user interfaces with HTML, CSS, JavaScript and React under mentor guidance.",
    learn: ["HTML & CSS", "JavaScript", "React Basics", "Responsive Design"],
    curriculum: ["Frontend Foundations", "JavaScript Essentials", "React Components", "Live UI Project"]
  },

  {
    id: 10,
    slug: "full-stack-development-internship",
    category: "Technical",
    mode: "Both",
    title: "Full Stack Development (MERN) Internship",
    duration: "6 Weeks",
    rating: 4.8,
    students: "2000+",
    price: 4999,
    oldPrice: 8999,
    image: "/mern.webp",
    description:
      "Work across the full stack — MongoDB, Express, React and Node — on a real client-style project.",
    learn: ["React Frontend", "Node & Express", "MongoDB", "Full Project Deployment"],
    curriculum: ["Frontend With React", "Backend With Node/Express", "Database With MongoDB", "Integration & Deployment"]
  },

  {
    id: 11,
    slug: "java-development-internship",
    category: "Technical",
    mode: "Online",
    title: "Java Development Internship",
    duration: "6 Weeks",
    rating: 4.7,
    students: "1500+",
    price: 4499,
    oldPrice: 7999,
    image: "/java.webp",
    description:
      "Apply core Java and Spring Boot to build a real backend application with mentor code reviews.",
    learn: ["Core Java", "OOP Concepts", "Spring Boot", "REST APIs"],
    curriculum: ["Java Refresher", "Spring Boot Basics", "Building APIs", "Live Project"]
  },

  {
    id: 12,
    slug: "python-development-internship",
    category: "Technical",
    mode: "Online",
    title: "Python Development Internship",
    duration: "4 Weeks",
    rating: 4.7,
    students: "1700+",
    price: 3999,
    oldPrice: 6999,
    image: "/course15.webp",
    description:
      "Write real Python scripts and a small Django application while learning industry practices.",
    learn: ["Python Basics", "OOP In Python", "Django Basics", "APIs"],
    curriculum: ["Python Fundamentals", "Django Setup", "Building Features", "Final Mini Project"]
  },

  {
    id: 13,
    slug: "android-app-development-internship",
    category: "Technical",
    mode: "Online",
    title: "Android App Development Internship",
    duration: "6 Weeks",
    rating: 4.6,
    students: "1200+",
    price: 4499,
    oldPrice: 7999,
    image: "/course4.webp",
    description:
      "Build a native Android app end-to-end and publish a working build to the Play Store.",
    learn: ["Kotlin Basics", "Android UI", "APIs & Data", "Play Store Publishing"],
    curriculum: ["Kotlin & Android Studio", "Building Screens", "Connecting APIs", "Testing & Publishing"]
  },

  {
    id: 14,
    slug: "machine-learning-internship",
    category: "Technical",
    mode: "Online",
    title: "Machine Learning Internship",
    duration: "6 Weeks",
    rating: 4.8,
    students: "1600+",
    price: 5999,
    oldPrice: 9999,
    image: "/course19.webp",
    description:
      "Train and evaluate real machine learning models on practical datasets using Python.",
    learn: ["Python For ML", "Data Preprocessing", "ML Algorithms", "Model Evaluation"],
    curriculum: ["ML Foundations", "Data Preprocessing", "Building Models", "Evaluation & Case Study"]
  },

  {
    id: 15,
    slug: "artificial-intelligence-internship",
    category: "Technical",
    mode: "Online",
    title: "Artificial Intelligence Internship",
    duration: "6 Weeks",
    rating: 4.8,
    students: "1400+",
    price: 5999,
    oldPrice: 9999,
    image: "/chatgpt.webp",
    description:
      "Explore practical AI applications and build a working project using modern AI tools and APIs.",
    learn: ["AI Fundamentals", "Working With AI APIs", "Prompt Engineering", "Building AI Features"],
    curriculum: ["Introduction To AI", "AI Tools & APIs", "Building An AI Feature", "Final Project"]
  },

  {
    id: 16,
    slug: "data-science-internship",
    category: "Technical",
    mode: "Both",
    title: "Data Science Internship",
    duration: "6 Weeks",
    rating: 4.7,
    students: "1500+",
    price: 5499,
    oldPrice: 8999,
    image: "/course3.webp",
    description:
      "Analyze real datasets and present business insights using Python and data visualization.",
    learn: ["Python For Data", "Data Cleaning", "Visualization", "Insights & Reporting"],
    curriculum: ["Data Science Basics", "Cleaning & Analysis", "Visualization", "Final Case Study"]
  },

  {
    id: 17,
    slug: "cloud-computing-aws-internship",
    category: "Technical",
    mode: "Online",
    title: "Cloud Computing (AWS) Internship",
    duration: "4 Weeks",
    rating: 4.6,
    students: "1100+",
    price: 4999,
    oldPrice: 8499,
    image: "/course17.webp",
    description:
      "Get hands-on with core AWS services and deploy a real project to the cloud.",
    learn: ["AWS Basics", "EC2 & S3", "Deployment", "Cloud Security Basics"],
    curriculum: ["Introduction To AWS", "Core Services", "Deploying A Project", "Monitoring & Security"]
  },

  {
    id: 18,
    slug: "devops-internship",
    category: "Technical",
    mode: "Online",
    title: "DevOps Internship",
    duration: "4 Weeks",
    rating: 4.6,
    students: "900+",
    price: 4999,
    oldPrice: 8499,
    image: "/course9.webp",
    description:
      "Learn CI/CD and containerization by setting up a real deployment pipeline.",
    learn: ["Git & CI/CD", "Docker Basics", "Deployment Pipelines", "Monitoring"],
    curriculum: ["Version Control & CI/CD", "Docker Fundamentals", "Building A Pipeline", "Live Deployment"]
  },

  {
    id: 19,
    slug: "cybersecurity-internship",
    category: "Technical",
    mode: "Both",
    title: "Cybersecurity Internship",
    duration: "4 Weeks",
    rating: 4.7,
    students: "1300+",
    price: 4999,
    oldPrice: 8499,
    image: "/course7.webp",
    description:
      "Learn practical security fundamentals and work on real vulnerability assessment exercises.",
    learn: ["Security Fundamentals", "Network Security", "Vulnerability Assessment", "Security Tools"],
    curriculum: ["Cybersecurity Basics", "Network Security", "Assessment Practice", "Reporting Findings"]
  },

  {
    id: 20,
    slug: "ethical-hacking-internship",
    category: "Technical",
    mode: "Offline",
    title: "Ethical Hacking Internship",
    duration: "4 Weeks",
    rating: 4.7,
    students: "1000+",
    price: 5499,
    oldPrice: 8999,
    image: "/course20.webp",
    description:
      "Practice ethical hacking techniques in a controlled lab environment under mentor supervision.",
    learn: ["Reconnaissance", "Scanning & Enumeration", "Common Exploits", "Reporting"],
    curriculum: ["Ethical Hacking Basics", "Lab Setup & Scanning", "Practical Exploits", "Final Report"]
  },

  {
    id: 21,
    slug: "software-testing-qa-internship",
    category: "Technical",
    mode: "Both",
    title: "Software Testing & QA Internship",
    duration: "4 Weeks",
    rating: 4.6,
    students: "1100+",
    price: 3999,
    oldPrice: 6999,
    image: "/course21.webp",
    description:
      "Test real applications and learn manual and automated QA practices used in the industry.",
    learn: ["Manual Testing", "Test Case Writing", "Bug Tracking", "Automation Basics"],
    curriculum: ["QA Fundamentals", "Manual Testing Practice", "Bug Tracking Tools", "Intro To Automation"]
  },

  {
    id: 22,
    slug: "database-management-internship",
    category: "Technical",
    mode: "Online",
    title: "Database Management Internship",
    duration: "4 Weeks",
    rating: 4.6,
    students: "900+",
    price: 3999,
    oldPrice: 6999,
    image: "/course17.webp",
    description:
      "Design and manage real databases, writing production-style SQL queries.",
    learn: ["Database Design", "SQL Queries", "Joins & Indexing", "Backup & Security"],
    curriculum: ["Database Fundamentals", "Writing SQL", "Optimization", "Real Project"]
  },

  {
    id: 23,
    slug: "blockchain-development-internship",
    category: "Technical",
    mode: "Online",
    title: "Blockchain Development Internship",
    duration: "6 Weeks",
    rating: 4.6,
    students: "700+",
    price: 5999,
    oldPrice: 9999,
    image: "/course12.webp",
    description:
      "Build and deploy a simple smart contract while learning blockchain fundamentals.",
    learn: ["Blockchain Basics", "Smart Contracts", "Solidity Basics", "Testing & Deployment"],
    curriculum: ["Blockchain Fundamentals", "Solidity Basics", "Writing Smart Contracts", "Deployment"]
  },

  {
    id: 24,
    slug: "game-development-internship",
    category: "Technical",
    mode: "Online",
    title: "Game Development Internship",
    duration: "6 Weeks",
    rating: 4.6,
    students: "800+",
    price: 4999,
    oldPrice: 8499,
    image: "/course13.webp",
    description:
      "Design and build a working 2D game from scratch using a modern game engine.",
    learn: ["Game Design Basics", "Game Engine Basics", "Scripting", "Publishing A Build"],
    curriculum: ["Game Design Fundamentals", "Engine Basics", "Building Gameplay", "Final Build"]
  },

  {
    id: 25,
    slug: "wordpress-development-internship",
    category: "Technical",
    mode: "Both",
    title: "WordPress Development Internship",
    duration: "4 Weeks",
    rating: 4.5,
    students: "1000+",
    price: 3499,
    oldPrice: 5999,
    image: "/course2.webp",
    description:
      "Build and customize real WordPress websites for practice client briefs.",
    learn: ["WordPress Basics", "Themes & Plugins", "Elementor", "Website Deployment"],
    curriculum: ["WordPress Setup", "Customizing Themes", "Page Building", "Launching A Site"]
  },

  {
    id: 26,
    slug: "networking-system-administration-internship",
    category: "Technical",
    mode: "Offline",
    title: "Networking & System Administration Internship",
    duration: "4 Weeks",
    rating: 4.5,
    students: "700+",
    price: 3999,
    oldPrice: 6999,
    image: "/course14.webp",
    description:
      "Get hands-on with real networking hardware and system administration tasks.",
    learn: ["Networking Basics", "System Administration", "Linux Basics", "Troubleshooting"],
    curriculum: ["Networking Fundamentals", "Linux Administration", "Hands-On Lab Work", "Troubleshooting Practice"]
  },

  {
    id: 27,
    slug: "iot-internship",
    category: "Technical",
    mode: "Offline",
    title: "IoT (Internet Of Things) Internship",
    duration: "6 Weeks",
    rating: 4.6,
    students: "600+",
    price: 5499,
    oldPrice: 8999,
    image: "/course18.webp",
    description:
      "Build a working IoT prototype connecting sensors, hardware and the cloud.",
    learn: ["IoT Basics", "Microcontrollers", "Sensors", "Cloud Connectivity"],
    curriculum: ["IoT Fundamentals", "Hardware & Sensors", "Programming The Device", "Connecting To Cloud"]
  },

  {
    id: 28,
    slug: "embedded-systems-internship",
    category: "Technical",
    mode: "Offline",
    title: "Embedded Systems Internship",
    duration: "6 Weeks",
    rating: 4.5,
    students: "500+",
    price: 5499,
    oldPrice: 8999,
    image: "/course10.webp",
    description:
      "Work hands-on with microcontrollers to build a real embedded systems project.",
    learn: ["Embedded C", "Microcontroller Basics", "Circuit Interfacing", "Project Build"],
    curriculum: ["Embedded Systems Basics", "Microcontroller Programming", "Interfacing Hardware", "Final Build"]
  },

  // ================= NON TECHNICAL =================

  {
    id: 5,
    slug: "digital-marketing-internship",
    category: "Non Technical",
    mode: "Both",
    title: "Digital Marketing Internship",
    duration: "4 Weeks",
    rating: 4.7,
    students: "2700+",
    price: 3999,
    oldPrice: 6999,
    image: "/course20.webp",
    description:
      "Run real SEO, social media and ad campaigns for live client accounts.",
    learn: ["SEO Basics", "Social Media Marketing", "Meta Ads", "Content Calendar", "Analytics & Reporting"],
    curriculum: ["Marketing Fundamentals", "SEO & Content", "Meta Ads Manager", "Campaign Execution", "Analytics & Reporting"]
  },

  {
    id: 6,
    slug: "business-development-internship",
    category: "Non Technical",
    mode: "Offline",
    title: "Business Development Internship",
    duration: "4 Weeks",
    rating: 4.6,
    students: "1700+",
    price: 3999,
    oldPrice: 6999,
    image: "/course2.webp",
    description:
      "Shadow the sales team and work on real lead generation and client outreach.",
    learn: ["Lead Generation", "Cold Outreach", "Sales Pitching", "CRM Tools", "Client Follow-Up"],
    curriculum: ["Business Development Basics", "Market & Lead Research", "Outreach & Pitching", "CRM Tools", "Client Interaction Practice"]
  },

  {
    id: 7,
    slug: "ui-ux-design-internship",
    category: "Non Technical",
    mode: "Online",
    title: "UI/UX Design Internship",
    duration: "4 Weeks",
    rating: 4.8,
    students: "1900+",
    price: 3999,
    oldPrice: 6999,
    image: "/course7.webp",
    description:
      "Design real screens and prototypes in Figma for live product briefs.",
    learn: ["Wireframing", "Figma", "Prototyping", "Design Systems", "User Research Basics"],
    curriculum: ["UI/UX Foundations", "Wireframing In Figma", "Prototyping", "Design Handoff", "Portfolio Case Study"]
  },

  {
    id: 8,
    slug: "content-social-media-internship",
    category: "Non Technical",
    mode: "Both",
    title: "Content Writing & Social Media Internship",
    duration: "4 Weeks",
    rating: 4.6,
    students: "1600+",
    price: 2999,
    oldPrice: 5999,
    image: "/course21.webp",
    description:
      "Write real content and manage social media calendars for live client brands.",
    learn: ["Content Writing", "SEO Writing", "Social Media Calendars", "Basic Design Tools", "Brand Voice"],
    curriculum: ["Content Writing Basics", "SEO-Friendly Writing", "Social Media Planning", "Brand Voice & Guidelines", "Live Content Project"]
  },

  {
    id: 29,
    slug: "graphic-design-internship",
    category: "Non Technical",
    mode: "Both",
    title: "Graphic Design Internship",
    duration: "4 Weeks",
    rating: 4.7,
    students: "2000+",
    price: 3499,
    oldPrice: 5999,
    image: "/course6.webp",
    description:
      "Design real marketing creatives and branding assets using Photoshop and Illustrator.",
    learn: ["Photoshop", "Illustrator", "Branding Basics", "Portfolio Building"],
    curriculum: ["Design Fundamentals", "Photoshop Practice", "Illustrator Practice", "Live Design Project"]
  },

  {
    id: 30,
    slug: "video-editing-internship",
    category: "Non Technical",
    mode: "Online",
    title: "Video Editing Internship",
    duration: "4 Weeks",
    rating: 4.6,
    students: "1300+",
    price: 3499,
    oldPrice: 5999,
    image: "/course11.webp",
    description:
      "Edit real short-form videos and reels for social media and marketing use.",
    learn: ["Editing Software Basics", "Cuts & Transitions", "Color & Audio", "Exporting For Platforms"],
    curriculum: ["Editing Fundamentals", "Working On Real Clips", "Color & Sound", "Final Showreel"]
  },

  {
    id: 31,
    slug: "content-writing-internship",
    category: "Non Technical",
    mode: "Online",
    title: "Content Writing Internship",
    duration: "4 Weeks",
    rating: 4.6,
    students: "1800+",
    price: 2999,
    oldPrice: 5499,
    image: "/course21.webp",
    description:
      "Write real blogs, website copy and social captions for practice client briefs.",
    learn: ["Writing Fundamentals", "SEO Writing", "Content Planning", "Editing & Proofreading"],
    curriculum: ["Content Writing Basics", "SEO-Friendly Writing", "Practice Assignments", "Portfolio Pieces"]
  },

  {
    id: 32,
    slug: "technical-writing-internship",
    category: "Non Technical",
    mode: "Online",
    title: "Technical Writing Internship",
    duration: "4 Weeks",
    rating: 4.5,
    students: "700+",
    price: 2999,
    oldPrice: 5499,
    image: "/course20.webp",
    description:
      "Write clear documentation and guides for real technical products and features.",
    learn: ["Technical Writing Basics", "Documentation Structure", "Writing Tools", "Editing For Clarity"],
    curriculum: ["Technical Writing Fundamentals", "Writing Docs", "Using Documentation Tools", "Review & Polish"]
  },

  {
    id: 33,
    slug: "seo-internship",
    category: "Non Technical",
    mode: "Online",
    title: "SEO Internship",
    duration: "4 Weeks",
    rating: 4.6,
    students: "1400+",
    price: 3499,
    oldPrice: 5999,
    image: "/course16.webp",
    description:
      "Work on real on-page and off-page SEO tasks for live websites.",
    learn: ["On Page SEO", "Off Page SEO", "Keyword Research", "SEO Reporting"],
    curriculum: ["SEO Fundamentals", "Keyword Research", "On/Off Page Practice", "Reporting Results"]
  },

  {
    id: 34,
    slug: "email-marketing-internship",
    category: "Non Technical",
    mode: "Online",
    title: "Email Marketing Internship",
    duration: "4 Weeks",
    rating: 4.5,
    students: "800+",
    price: 2999,
    oldPrice: 5499,
    image: "/course12.webp",
    description:
      "Plan and send real email campaigns and track their performance.",
    learn: ["Campaign Planning", "Email Tools", "Segmentation", "Performance Tracking"],
    curriculum: ["Email Marketing Basics", "Building A Campaign", "Segmentation Practice", "Analyzing Results"]
  },

  {
    id: 35,
    slug: "social-media-management-internship",
    category: "Non Technical",
    mode: "Both",
    title: "Social Media Management Internship",
    duration: "4 Weeks",
    rating: 4.7,
    students: "2100+",
    price: 3499,
    oldPrice: 5999,
    image: "/course18.webp",
    description:
      "Manage real social media calendars and run small ad campaigns for practice brands.",
    learn: ["Content Calendars", "Meta Ads Basics", "Community Management", "Analytics"],
    curriculum: ["Social Media Basics", "Planning A Calendar", "Running Ads", "Reporting & Analytics"]
  },

  {
    id: 36,
    slug: "hr-internship",
    category: "Non Technical",
    mode: "Offline",
    title: "Human Resources (HR) Internship",
    duration: "4 Weeks",
    rating: 4.5,
    students: "900+",
    price: 2999,
    oldPrice: 5499,
    image: "/course14.webp",
    description:
      "Assist with real recruitment, onboarding and HR coordination tasks.",
    learn: ["Recruitment Basics", "Interview Coordination", "Onboarding", "HR Documentation"],
    curriculum: ["HR Fundamentals", "Sourcing & Screening", "Onboarding Process", "HR Tools & Records"]
  },

  {
    id: 37,
    slug: "finance-accounting-internship",
    category: "Non Technical",
    mode: "Offline",
    title: "Finance & Accounting Internship",
    duration: "4 Weeks",
    rating: 4.5,
    students: "800+",
    price: 2999,
    oldPrice: 5499,
    image: "/course17.webp",
    description:
      "Work on real bookkeeping and basic financial reporting tasks.",
    learn: ["Bookkeeping Basics", "Excel For Finance", "Invoicing", "Financial Reporting"],
    curriculum: ["Accounting Fundamentals", "Excel & Tools", "Invoicing Practice", "Basic Reporting"]
  },

  {
    id: 38,
    slug: "operations-management-internship",
    category: "Non Technical",
    mode: "Offline",
    title: "Operations Management Internship",
    duration: "4 Weeks",
    rating: 4.5,
    students: "600+",
    price: 2999,
    oldPrice: 5499,
    image: "/course9.webp",
    description:
      "Support day-to-day operations and process coordination across teams.",
    learn: ["Process Coordination", "Vendor Communication", "Documentation", "Reporting"],
    curriculum: ["Operations Basics", "Process Mapping", "Coordination Practice", "Reporting"]
  },

  {
    id: 39,
    slug: "event-management-internship",
    category: "Non Technical",
    mode: "Offline",
    title: "Event Management Internship",
    duration: "4 Weeks",
    rating: 4.6,
    students: "900+",
    price: 2999,
    oldPrice: 5499,
    image: "/course3.webp",
    description:
      "Help plan and execute a real event from start to finish.",
    learn: ["Event Planning", "Vendor Coordination", "Budgeting", "On-Ground Execution"],
    curriculum: ["Event Planning Basics", "Vendor & Budget Coordination", "Promotion", "Live Event Execution"]
  },

  {
    id: 40,
    slug: "public-relations-internship",
    category: "Non Technical",
    mode: "Offline",
    title: "Public Relations Internship",
    duration: "4 Weeks",
    rating: 4.5,
    students: "500+",
    price: 2999,
    oldPrice: 5499,
    image: "/course20.webp",
    description:
      "Draft real press content and support media outreach for practice campaigns.",
    learn: ["PR Basics", "Press Releases", "Media Outreach", "Brand Messaging"],
    curriculum: ["PR Fundamentals", "Writing Press Releases", "Media Outreach Practice", "Campaign Wrap-Up"]
  },

  {
    id: 41,
    slug: "journalism-mass-communication-internship",
    category: "Non Technical",
    mode: "Both",
    title: "Journalism & Mass Communication Internship",
    duration: "4 Weeks",
    rating: 4.5,
    students: "700+",
    price: 2999,
    oldPrice: 5499,
    image: "/course21.webp",
    description:
      "Research and write real news-style stories and features under editorial guidance.",
    learn: ["News Writing", "Research & Fact-Checking", "Interviewing", "Editing"],
    curriculum: ["Journalism Basics", "Research & Reporting", "Writing Stories", "Editing & Review"]
  },

  {
    id: 42,
    slug: "photography-internship",
    category: "Non Technical",
    mode: "Offline",
    title: "Photography Internship",
    duration: "4 Weeks",
    rating: 4.6,
    students: "800+",
    price: 3499,
    oldPrice: 5999,
    image: "/course4.webp",
    description:
      "Shoot and edit real photography assignments for products and events.",
    learn: ["Camera Basics", "Composition & Lighting", "Editing Basics", "Portfolio Building"],
    curriculum: ["Photography Fundamentals", "Shooting Practice", "Photo Editing", "Final Portfolio"]
  },

  {
    id: 43,
    slug: "animation-vfx-internship",
    category: "Non Technical",
    mode: "Online",
    title: "Animation & VFX Internship",
    duration: "6 Weeks",
    rating: 4.6,
    students: "700+",
    price: 4999,
    oldPrice: 8499,
    image: "/course13.webp",
    description:
      "Create short animated sequences and basic visual effects for real briefs.",
    learn: ["Animation Basics", "Motion Graphics", "VFX Basics", "Rendering & Export"],
    curriculum: ["Animation Fundamentals", "Motion Graphics Practice", "Basic VFX", "Final Showreel"]
  },

  {
    id: 44,
    slug: "3d-modeling-internship",
    category: "Non Technical",
    mode: "Online",
    title: "3D Modeling Internship",
    duration: "6 Weeks",
    rating: 4.5,
    students: "500+",
    price: 4999,
    oldPrice: 8499,
    image: "/course19.webp",
    description:
      "Model and texture real 3D assets using industry-standard software.",
    learn: ["3D Modeling Basics", "Texturing", "Lighting & Rendering", "Portfolio Assets"],
    curriculum: ["3D Fundamentals", "Modeling Practice", "Texturing & Rendering", "Final Asset"]
  },

  {
    id: 45,
    slug: "teaching-training-internship",
    category: "Non Technical",
    mode: "Offline",
    title: "Teaching & Training Internship",
    duration: "4 Weeks",
    rating: 4.6,
    students: "700+",
    price: 2999,
    oldPrice: 5499,
    image: "/course7.webp",
    description:
      "Assist trainers in delivering real sessions and mentoring junior students.",
    learn: ["Session Planning", "Presentation Skills", "Doubt Resolution", "Feedback & Assessment"],
    curriculum: ["Training Basics", "Assisting Live Sessions", "Mentoring Practice", "Feedback & Review"]
  },

  {
    id: 46,
    slug: "legal-corporate-law-internship",
    category: "Non Technical",
    mode: "Offline",
    title: "Legal (Corporate Law) Internship",
    duration: "4 Weeks",
    rating: 4.5,
    students: "400+",
    price: 3499,
    oldPrice: 5999,
    image: "/course2.webp",
    description:
      "Assist with real contract review and basic corporate compliance documentation.",
    learn: ["Contract Basics", "Compliance Documentation", "Legal Research", "Drafting Practice"],
    curriculum: ["Corporate Law Basics", "Legal Research", "Contract Review Practice", "Documentation"]
  },

  {
    id: 47,
    slug: "product-management-internship",
    category: "Non Technical",
    mode: "Both",
    title: "Product Management Internship",
    duration: "4 Weeks",
    rating: 4.7,
    students: "900+",
    price: 3999,
    oldPrice: 6999,
    image: "/course10.webp",
    description:
      "Work with real product requirements, roadmaps and cross-team coordination.",
    learn: ["Product Basics", "Requirement Writing", "Roadmapping", "Stakeholder Communication"],
    curriculum: ["Product Management Basics", "Writing Requirements", "Roadmap Practice", "Team Coordination"]
  },

  {
    id: 48,
    slug: "market-research-internship",
    category: "Non Technical",
    mode: "Both",
    title: "Market Research Internship",
    duration: "4 Weeks",
    rating: 4.5,
    students: "600+",
    price: 2999,
    oldPrice: 5499,
    image: "/course9.webp",
    description:
      "Conduct real market and competitor research to support business decisions.",
    learn: ["Research Methods", "Surveys & Data Collection", "Competitor Analysis", "Reporting"],
    curriculum: ["Market Research Basics", "Data Collection", "Competitor Analysis", "Final Report"]
  },

  {
    id: 49,
    slug: "ecommerce-management-internship",
    category: "Non Technical",
    mode: "Online",
    title: "E-commerce Management Internship",
    duration: "4 Weeks",
    rating: 4.6,
    students: "1000+",
    price: 3499,
    oldPrice: 5999,
    image: "/course11.webp",
    description:
      "Manage real product listings, orders and storefront operations for an online store.",
    learn: ["Store Setup", "Product Listings", "Order Management", "Basic Analytics"],
    curriculum: ["E-commerce Basics", "Listing Products", "Managing Orders", "Store Analytics"]
  }

];

export default internships;
