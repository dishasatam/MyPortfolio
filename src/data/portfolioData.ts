import { Project, SkillItem, ExperienceItem, EducationItem, CertificationItem } from '../types';

const baseUrl = (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL || '/';
const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

export const personalInfo = {
  name: "Disha Dattaguru Satam",
  shortName: "Disha Satam",
  tagline: "BEYOND CODE",
  title: "Building Digital Experiences Beyond Imagination.",
  subtitle: "I'm Disha Satam — a developer passionate about creating intelligent applications, beautiful interfaces, and technology-driven solutions.",
  roles: [
    "Full-Stack Developer",
    "Final-Year MCA Student",
    "Flutter & Android Developer",
    "Cloud & AI Enthusiast",
    "Software Engineer"
  ],
  bio: "I'm an MCA student and aspiring Full-Stack Developer with a passion for transforming ideas into practical digital solutions. My interests span full-stack development, mobile applications, cloud computing, artificial intelligence and UI/UX design. I enjoy exploring new technologies, solving real-world problems and building applications that combine functionality with meaningful user experiences.",
  email: "dishasatam8@gmail.com",
  phone: "+91 8379897105",
  location: "Sindhudurg, Maharashtra, India",
  linkedin: "https://linkedin.com/in/disha-satam",
  github: "https://github.com/dishasatam",
  resumePath: `${cleanBase}files/Disha_Satam_Resume.pdf`,
  photoPath: `${cleanBase}images/disha-satam.png`,
  availability: "Final-Year MCA Student • Seeking 6-Month Internship (Jan – Jun 2027)",
  stats: [
    { label: "Independent Projects", value: "6", suffix: "+", desc: "End-to-end built & deployed" },
    { label: "Master of Computer App.", value: "MCA", suffix: "", desc: "2025–2027 • CGPA 8.07" },
    { label: "Cloud & AI Internship", value: "6", suffix: " Wks", desc: "BharatCares / AICTE on AWS" },
    { label: "Bachelor of Comp. App.", value: "84%", suffix: "", desc: "Kamala College, Kolhapur" },
  ]
};

export const skillsData: SkillItem[] = [
  // Frontend
  { name: "HTML5", category: "frontend", featured: true },
  { name: "CSS3", category: "frontend", featured: true },
  { name: "JavaScript (Basic)", category: "frontend", featured: true },
  { name: "UI/UX Design", category: "frontend", featured: true },
  { name: "Responsive Design", category: "frontend" },
  
  // Backend & Mobile
  { name: "Java", category: "backend", featured: true },
  { name: "Flutter & Dart (Basic)", category: "backend", featured: true },
  { name: "Android SDK", category: "backend", featured: true },
  { name: "PHP", category: "backend", featured: true },
  { name: "C#", category: "backend", featured: true },
  { name: "ASP.NET", category: "backend", featured: true },
  { name: ".NET MAUI", category: "backend", featured: true },
  { name: "Python", category: "backend", featured: true },
  { name: "RESTful APIs", category: "backend" },

  // Database
  { name: "SQL", category: "database", featured: true },
  { name: "MySQL", category: "database", featured: true },
  { name: "SQLite", category: "database", featured: true },
  { name: "Relational Database Design", category: "database" },

  // Cloud & AI
  { name: "Machine Learning", category: "cloud_ai", featured: true },
  { name: "Scikit-learn & CatBoost", category: "cloud_ai", featured: true },
  { name: "XGBoost", category: "cloud_ai", featured: true },
  { name: "AWS (Cloud Deployment)", category: "cloud_ai", featured: true },
  { name: "Generative AI", category: "cloud_ai", featured: true },
  { name: "Prompt Engineering", category: "cloud_ai", featured: true },
  { name: "Google Colab", category: "cloud_ai", featured: true },

  // Tools
  { name: "Android Studio", category: "tools", featured: true },
  { name: "VS Code", category: "tools", featured: true },
  { name: "Visual Studio", category: "tools", featured: true },
  { name: "Git", category: "tools", featured: true },
  { name: "GitHub", category: "tools", featured: true },
  { name: "Eclipse", category: "tools" },
];

export const skillCategories = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'frontend', label: 'Frontend & UI/UX' },
  { id: 'backend', label: 'Backend & Mobile' },
  { id: 'database', label: 'Database & SQL' },
  { id: 'cloud_ai', label: 'Cloud & GenAI' },
  { id: 'tools', label: 'Dev Tools & Systems' },
];

export const projectsData: Project[] = [
  {
    id: "konkan-mewa",
    number: "01",
    title: "KONKAN MEWA",
    subtitle: "Konkani Products E-Commerce Platform",
    category: "Full Stack",
    description: "A full-stack e-commerce platform featuring product catalog, cart, wishlist, authentication, order management and an administrative dashboard.",
    longDescription: "Designed and engineered an end-to-end commerce experience celebrating regional Konkani products. Features complete customer flows including real-time catalog browsing, shopping cart state management, user authentication, wishlist persistence, and a multi-step checkout workflow. Includes an administrative control center for real-time inventory management, order fulfillment tracking, and customer database operations.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    features: [
      "Dynamic Product Catalog with filter & category search",
      "Persistent Shopping Cart and Wishlist management",
      "Secure user authentication and credential hashing",
      "End-to-end Order Placement & tracking workflow",
      "Full Administrator Dashboard for product/order CRUD"
    ],
    metrics: "Full-Stack Architecture • Relational DB with Admin Suite",
    iconName: "ShoppingBag",
    gradient: "from-amber-500/20 via-orange-500/10 to-red-500/20",
    accentColor: "#F59E0B",
    hasGithub: true,
    githubUrl: "https://github.com/dishasatam/Konkan-Meva",
    hasLiveDemo: true,
    liveUrl: "https://dishasatam.github.io/Konkan-Meva/",
  },
  {
    id: "ranaraghini",
    number: "02",
    title: "RANARAGHINI",
    subtitle: "Women Safety Cross-Platform SOS Application",
    category: "Mobile App",
    description: "A cross-platform women safety application with single-tap SOS functionality, live location sharing and emergency-contact integration.",
    longDescription: "Engineered a life-critical cross-platform mobile application within the .NET MAUI ecosystem addressing core UX barriers in emergency situations. Built around an ultra-responsive single-tap SOS trigger that instantly captures device GPS coordinates, dispatches automated emergency notifications, and streams live geographic location to pre-configured trusted contacts and rapid responders.",
    technologies: ["C#", ".NET MAUI", "Visual Studio", "GPS / Geo-location API"],
    features: [
      "Ultra-low latency Single-Tap SOS Emergency Trigger",
      "Real-time GPS Coordinate Acquisition & Live Location Sharing",
      "Automated Emergency Contact Dispatcher via SMS/Notification",
      "Discreet quick-action background triggers",
      "Cross-platform support targeting Android & iOS via .NET MAUI"
    ],
    metrics: "Emergency-Ready UX • Real-Time Location Telemetry",
    iconName: "ShieldAlert",
    gradient: "from-rose-500/20 via-pink-500/10 to-violet-500/20",
    accentColor: "#EC4899",
    hasGithub: true,
    githubUrl: "https://github.com/dishasatam/Ranaraghini",
    hasLiveDemo: true,
    liveUrl: "https://dishasatam.github.io/Ranaraghini/",
  },
  {
    id: "blood-mitra",
    number: "03",
    title: "BLOOD MITRA",
    subtitle: "Blood Donor & Request Management Network",
    category: "UI/UX",
    description: "A UI project designed to connect blood donors and requesters through a structured and searchable interface.",
    longDescription: "A specialized healthcare interface focused on rapid matching between emergency blood requesters and eligible regional donors. Designed with high-urgency UX heuristics, eliminating visual clutter so that critical blood groups, hospital locations, donor availability statuses, and direct communication bridges can be navigated in seconds during emergency care.",
    technologies: ["UI/UX Design", "HTML", "CSS", "JavaScript"],
    features: [
      "Structured Blood Group matching & availability index",
      "Emergency Request workflow with urgency classification",
      "Donor registry with geographic filtering",
      "Clean, accessible high-contrast design for medical emergencies",
      "Mobile-first responsive interaction model"
    ],
    metrics: "High-Urgency UX Heuristics • Search & Filter Architecture",
    iconName: "HeartPulse",
    gradient: "from-red-500/20 via-rose-500/10 to-purple-500/20",
    accentColor: "#EF4444",
    hasGithub: true,
    githubUrl: "https://github.com/dishasatam",
    hasLiveDemo: true,
    liveUrl: `${cleanBase}blood-mitra-demo.html`,
    demoMedia: {
      videoUrl: `${cleanBase}videos/blood-mitra-demo.mp4`,
      videoPoster: `${cleanBase}images/blood-mitra-poster.jpg`,
      videoCaption: "Muted Blood Mitra mobile UI prototype walkthrough demonstrating login, donor lookup, blood-group selection, and emergency request flow."
    }
  },
  {
    id: "smart-water-detection",
    number: "04",
    title: "SMART WATER WASTE DETECTION",
    subtitle: "IoT Real-Time Water Monitoring & Alert System",
    category: "IoT / Hardware",
    description: "An IoT-based water monitoring system using sensor feedback, buzzer alerts and an LCD display.",
    longDescription: "An embedded systems project designed to combat water loss in residential and community infrastructure. Interfaced an ultrasonic distance sensor with an Arduino UNO micro-controller to continuously monitor storage tank levels and pipeline overflows. Features immediate audio-visual alarm triggering via integrated buzzer and real-time metric visualization on an HD44780 LCD display module.",
    technologies: ["Arduino UNO", "Ultrasonic Sensor", "C", "Embedded Systems"],
    features: [
      "Real-time ultrasonic water level distance calculation",
      "Autonomous overflow detection and cutoff logic",
      "Instant multi-level acoustic alerts via buzzer",
      "Real-time 16x2 LCD status display for tank metrics",
      "Low-power embedded micro-controller architecture"
    ],
    metrics: "Embedded C Logic • Hardware-Sensor Telemetry",
    iconName: "Cpu",
    gradient: "from-cyan-500/20 via-blue-500/10 to-teal-500/20",
    accentColor: "#06B6D4",
    hasGithub: true,
    githubUrl: "https://github.com/dishasatam",
    hasLiveDemo: true,
    liveUrl: `${cleanBase}iot-water-demo.html`,
    demoMedia: {
      videoUrl: `${cleanBase}videos/iot-water-demo.mp4`,
      videoPoster: `${cleanBase}images/iot-water/full-setup.jpg`,
      videoCaption: "Live hardware demonstration (muted) showing ultrasonic water-level sensing, Arduino UNO processing, buzzer alert, and 16x2 LCD percentage display.",
      images: [
        {
          src: `${cleanBase}images/iot-water/lcd-reading.jpg`,
          caption: "16x2 LCD Module displaying real-time Water Level: 70% with bar graph and Arduino UNO controller."
        },
        {
          src: `${cleanBase}images/iot-water/full-setup.jpg`,
          caption: "Complete IoT bench setup: ultrasonic sensor mounted on water container, breadboard wiring, battery pack, buzzer, and live LCD feedback."
        },
        {
          src: `${cleanBase}images/iot-water/top-view.jpg`,
          caption: "Top-down circuit layout connecting HC-SR04 ultrasonic sensor, buzzer, 16x2 LCD, and Arduino UNO."
        }
      ]
    }
  },
  {
    id: "swargatil-konkan",
    number: "05",
    title: "SWARGATIL KONKAN",
    subtitle: "Coastal Tourism & Resort Experience Portal",
    category: "Web App",
    description: "A tourism and resort website showcasing hospitality and tourism opportunities in the Konkan region.",
    longDescription: "An immersive digital portal celebrating the pristine coastline, cultural heritage, and resort hospitality of the Konkan belt. Features rich media showcases, dynamic resort packages, regional attraction guides, inquiry booking flows, and an aesthetic coastal visual identity tailored to promote eco-tourism.",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive Web Design"],
    features: [
      "Interactive Resort & Cottage showcases with gallery",
      "Regional Tourism itinerary planner and attractions guide",
      "Seamless booking inquiry and contact consultation flow",
      "Fluid responsive animations and high-fidelity layouts",
      "Performance-optimized imagery and local SEO structure"
    ],
    metrics: "Tourism Digital Presence • Rich Media Showcase",
    iconName: "Palmtree",
    gradient: "from-teal-500/20 via-emerald-500/10 to-cyan-500/20",
    accentColor: "#10B981",
    hasGithub: true,
    githubUrl: "https://github.com/dishasatam/Swargatil-Konkan-Resort",
    hasLiveDemo: true,
    liveUrl: "https://dishasatam.github.io/Swargatil-Konkan-Resort/html/web.html",
  },
  {
    id: "konkan-sagar-suraksha",
    number: "06",
    title: "KONKAN SAGAR SURAKSHA",
    subtitle: "AI Rip-Current Prediction & Coastal Safety App",
    category: "Mobile App",
    description: "An AI-powered Android app comparing 6 ML models on INCOIS marine data (CatBoost: 99.53% accuracy, 100% recall) covering 137 Konkan beaches with 1–3h forecasts, offline SQLite cache, and SOS dialers.",
    longDescription: "Trained and compared 6 Machine Learning models on INCOIS marine/weather data with anti-leakage time splits where CatBoost achieved 99.53% accuracy, 100% recall, and 93.83% F1-score (1,073 test records). Built the companion Java Android application covering 137 monitoring stations across Palghar, Raigad, Ratnagiri, and Sindhudurg with 1–3h risk forecasts, push alerts, GPS nearest-beach detection, offline SQLite cache, and one-tap SOS dialers (112, 1554, 108).",
    technologies: ["Java", "Android SDK", "Python", "CatBoost", "XGBoost", "Scikit-learn", "SQLite"],
    features: [
      "Trained & compared 6 ML models on INCOIS marine data (CatBoost: 99.53% accuracy, 100% recall, 93.83% F1)",
      "Live Open-Meteo marine telemetry across 137 Konkan coastal stations with 1–3h forecasts",
      "Live GPS nearest-beach detection with distance in km & Google Maps directions",
      "Persistent on-device SQLite cache (konkan_sagar_suraksha.db) for offline startup",
      "Reactive hydrodynamic pulse radar, rip-current anatomy views & configurable push alerts",
      "One-tap SOS lifeline cards (112, 1554, 108) with live GPS pin dispatch & rescue siren"
    ],
    metrics: "99.53% CatBoost Accuracy • 137 Konkan Coastal Stations",
    iconName: "Waves",
    gradient: "from-sky-500/20 via-blue-600/10 to-cyan-500/20",
    accentColor: "#0EA5E9",
    hasGithub: true,
    githubUrl: "https://github.com/dishasatam/KonkanSagarSuraksha",
    hasLiveDemo: true,
    liveUrl: "https://dishasatam.github.io/KonkanSagarSuraksha/",
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: "intern-bharatcares",
    role: "Virtual Intern — Generative AI & Cloud Computing",
    organization: "BharatCares / CSRBOX",
    association: "In association with AICTE (Internship ID: IBMBHAE27840)",
    period: "22 June 2026 – 30 July 2026",
    type: "Remote (6 Weeks)",
    internshipId: "IBMBHAE27840",
    highlights: [
      "Selected for a highly competitive 6-week virtual academic internship covering Artificial Intelligence, Prompt Engineering, AI application development, Cloud Computing, and API architecture.",
      "Engineered and deployed cloud workloads on Amazon Web Services (AWS), mastering scalability and serverless paradigms.",
      "Completed intensive hands-on masterclasses in Prompt Engineering, LLM system design, and API integrations.",
      "Delivered a capstone AI application project specifically aligned with the United Nations Sustainable Development Goals (SDGs)."
    ],
    badge: "AICTE Recognized"
  },
  {
    id: "pr-media-director",
    role: "PR & Media Director",
    organization: "Cyber Security Outreach Initiative",
    location: "Pune, Maharashtra",
    period: "August 2024 – November 2025",
    type: "Leadership & Communications",
    highlights: [
      "Organized and spearheaded high-impact cyber security awareness campaigns reaching student audiences across multiple institutions.",
      "Coordinated cross-functional teams, overseeing campaign content, outreach strategies, and stakeholder communication.",
      "Nominated for the prestigious Best PR Media Director Award, 2025, in recognition of outstanding leadership, advocacy, and measurable campaign impact."
    ],
    badge: "Award Nominee 2025"
  }
];

export const educationData: EducationItem[] = [
  {
    id: "mca",
    degree: "Master of Computer Applications (MCA)",
    institution: "Finolex Academy of Management & Technology",
    period: "2025 – 2027",
    score: "CGPA: 8.07 (80.66%)",
    scoreDetail: "Sem I: 7.71 | Sem II: 8.42",
    details: "Advanced coursework in Full-Stack Development, Cloud Computing, Advanced Database Systems, Software Architecture, and Intelligent Systems.",
    badge: "Pursuing"
  },
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Kamala College, Kolhapur",
    period: "Completed 2025",
    score: "84% (CGPA: 8.6)",
    scoreDetail: "Graduated with First Class with Distinction",
    details: "Comprehensive training in Software Engineering, Object-Oriented Programming (C#, C++), Web Technologies (PHP, JS), and Database Systems (MySQL).",
    badge: "First Class Distinction"
  },
  {
    id: "hsc",
    degree: "Higher Secondary Certificate (12th)",
    institution: "Kankavali College, Kankavali",
    period: "Completed",
    score: "71.50%",
    scoreDetail: "Specialization in Information Technology",
    details: "Fundamental grounding in Computer Science, Information Technology, Algorithm design, and Mathematics."
  },
  {
    id: "ssc",
    degree: "Secondary School Certificate (10th)",
    institution: "Shirgaon Highschool, Shirgaon",
    period: "Completed",
    score: "89.00%",
    scoreDetail: "Distinction Honors",
    details: "Strong academic foundation in Mathematics, Science, and Analytical problem solving."
  }
];

export const certificationsData: CertificationItem[] = [
  {
    id: "cert-gen-ai",
    title: "Introduction to Generative AI",
    category: "ai",
    highlight: true,
  },
  {
    id: "cert-prompt-eng",
    title: "Introduction to Prompt Engineering",
    category: "ai",
    highlight: true,
  },
  {
    id: "cert-github",
    title: "GitHub Basics & Version Control",
    category: "development",
  },
  {
    id: "cert-cyber-sec",
    title: "Internet & Cyber Security",
    category: "security",
  },
  {
    id: "cert-ui-ux",
    title: "UI/UX Designing Principles",
    category: "development",
    highlight: true,
  },
  {
    id: "award-pr-nominee",
    title: "Best PR Media Director Award Nominee — 2025",
    category: "award",
    highlight: true,
  },
  {
    id: "award-cyber-recognition",
    title: "Recognition for Cyber Security Awareness Project",
    category: "award",
    highlight: true,
  }
];

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];
