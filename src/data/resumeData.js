export const resumeData = {
  hero: {
    name: "Prabhnoor Singh",
    title: "Full Stack Developer | React Developer | Computer Science Undergraduate",
    introduction: "Computer Science undergraduate focused on building scalable and high-performance frontend applications using React and modern JavaScript. Passionate about creating clean, maintainable, and efficient user experiences.",
    ctas: {
      viewProjects: "View Projects",
      downloadResume: "Download Resume",
      contactMe: "Contact Me"
    }
  },
  about: {
    degree: "B.E. Computer Science and Engineering",
    university: "Chitkara University, Punjab",
    gpa: "8.56 / 10",
    foundations: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (OOP)",
      "Database Management Systems (DBMS)",
      "Operating Systems",
      "Computer Networks",
      "Cloud Computing",
      "Software Design & Architecture"
    ],
    interests: [
      "Frontend Development",
      "Full Stack Development",
      "DevOps",
      "Cloud Technologies"
    ]
  },
  skills: {
    languages: [
      { name: "JavaScript", level: 90, description: "Core programming language used extensively in React, Node.js, and browser scripting." },
      { name: "Java", level: 85, description: "Used for object-oriented programming foundations and data structures assignments." },
      { name: "C++", level: 80, description: "Utilized for competitive programming and core algorithm optimization." },
      { name: "Python", level: 75, description: "Used for scripting, small automation tasks, and data engineering introductions." },
      { name: "SQL", level: 85, description: "Database queries, schema designs, and optimization in PostgreSQL and MySQL." },
      { name: "Bash", level: 80, description: "Shell automation scripts, disk monitoring, and log cleanup processes." }
    ],
    frontend: [
      { name: "React", level: 90, description: "Main library of choice for building SPAs, state management, and high-performance interactive UIs." },
      { name: "HTML5", level: 95, description: "Semantic layouts, canvas structures, and standard document compliance." },
      { name: "CSS3", level: 90, description: "Responsive layouts, flexbox, grid system, animations, and typography control." },
      { name: "Bootstrap", level: 85, description: "Rapid responsive styling interface and layout component construction." },
      { name: "TypeScript", level: 80, description: "Type safety, custom interface modeling, and improved linting verification." }
    ],
    backend: [
      { name: "Node.js", level: 85, description: "Backend execution environment for web APIs, package utilities, and dev servers." },
      { name: "REST APIs", level: 90, description: "Designing end points, handling parameters, and payload serialization." },
      { name: "Prisma ORM", level: 80, description: "Interfacing with relational databases, writing model migrations, and schema validation." }
    ],
    database: [
      { name: "PostgreSQL", level: 85, description: "Relational database used for complex queries and JSON document serialization." },
      { name: "MySQL", level: 80, description: "Used in e-commerce database design and transaction logging systems." },
      { name: "Firebase", level: 75, description: "Serverless authentication, Firestore database, and app hosting." }
    ],
    devopsCloud: [
      { name: "AWS EC2", level: 75, description: "Virtual machines setup, security groups, and cloud server deployment." },
      { name: "AWS S3", level: 80, description: "Object storage used for images, backups, and media asset pipelines." },
      { name: "Docker", level: 75, description: "Containerization of services, Dockerfiles, and multi-container environment configurations." },
      { name: "CI/CD", level: 70, description: "GitHub Actions automation workflows for linting, testing, and Vercel hosting deployment." },
      { name: "Git", level: 90, description: "Version control system, branching strategies, and collaboration workflows." },
      { name: "Linux", level: 85, description: "Daily driver OS for servers and deployment, shell commands, and kernel properties." },
      { name: "Networking", level: 80, description: "VPC setups, IP routing, subnet masks, DNS records, and secure ports configuration." }
    ],
    tools: [
      { name: "Postman", level: 85, description: "API design testing, collections parameters, and header verification." },
      { name: "GitHub", level: 90, description: "Remote code repository management, code reviews, issues, and pages deployments." },
      { name: "Vercel", level: 85, description: "Serverless web hosting with automated previews and production deployments." }
    ]
  },
  projects: [
    {
      id: "bewkoof",
      title: "BewKoof E-Commerce Website",
      category: "Frontend",
      tech: ["HTML", "CSS", "JavaScript"],
      image: "/src/assets/bewkoof_preview.png",
      features: [
        "Responsive e-commerce platform",
        "Dynamic search functionality",
        "Real-time cart updates",
        "Optimized rendering performance",
        "Cross-device compatibility"
      ],
      github: "https://github.com/SinghPrabhnoor"
    },
    {
      id: "admin-dashboard",
      title: "Admin Product Dashboard",
      category: "Full Stack",
      tech: ["React", "Node.js", "Express", "Tailwind CSS"],
      image: "/src/assets/admin_dashboard_preview.png",
      features: [
        "Secure admin panel",
        "MVC architecture",
        "Product management workflows",
        "Session-based authentication",
        "Enterprise-grade UI"
      ],
      github: "https://github.com/SinghPrabhnoor"
    },
    {
      id: "vellum",
      title: "Vellum Dynamic Form Builder",
      category: "Full Stack",
      tech: ["React", "Node.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
      image: "/src/assets/vellum_preview.png",
      features: [
        "Real-time dynamic forms",
        "Live response analytics",
        "Aggregated data queries",
        "JWT Authentication",
        "Role-Based Access Control"
      ],
      github: "https://github.com/SinghPrabhnoor"
    },
    {
      id: "linux-toolkit",
      title: "Linux System Maintenance Toolkit",
      category: "DevOps",
      tech: ["Bash Scripting", "Linux"],
      image: "/src/assets/linux_toolkit_preview.png",
      features: [
        "Automated maintenance tasks",
        "Disk monitoring",
        "Log rotation",
        "Health validation scripts",
        "Improved system uptime"
      ],
      github: "https://github.com/SinghPrabhnoor"
    }
  ],
  education: [
    {
      degree: "Bachelor of Engineering in Computer Science and Engineering",
      institution: "Chitkara University",
      period: "2023 - 2027",
      grade: "CGPA: 8.56/10"
    }
  ],
  certifications: {
    technical: [
      { name: "Red Hat Admin (RH124)", provider: "Red Hat" },
      { name: "Cloud Data Engineering", provider: "Duke University" },
      { name: "Intro to DevOps", provider: "IBM" },
      { name: "Networking", provider: "Akamai" }
    ],
    professional: [
      { name: "Communication for Engineers", provider: "Rice University" },
      { name: "English Writing", provider: "Coursera" }
    ]
  },
  leadership: [
    {
      role: "Class Representative (CR)",
      description: [
        "Coordinated academic communication for 60+ students",
        "Resolved student concerns",
        "Facilitated faculty-student collaboration"
      ]
    }
  ],
  contact: {
    email: "prabhnoornoor01@gmail.com",
    phone: "+91-8877220722",
    location: "Yamunanagar, Haryana, India",
    linkedin: "https://linkedin.com/in/prabhnoor-singh-553947301",
    github: "https://github.com/SinghPrabhnoor",
    leetcode: "https://leetcode.com/u/prabhnoor01"
  }
};
