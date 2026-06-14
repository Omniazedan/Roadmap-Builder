const roadmaps = {
  "full-stack": {
    icon: "💻",
    title: "Full-Stack Web Developer",
    duration: "8-12 months",
    skillsCount: 24,
    description: "Become a developer who can build complete web applications, from the user interface to the database and server.",
    stages: [
      {
        title: "Foundations",
        items: ["HTML & Semantic Markup", "CSS & Responsive Design", "Git & GitHub", "JavaScript Basics"]
      },
      {
        title: "Frontend Development",
        items: ["Advanced JavaScript (ES6+)", "React Fundamentals", "State Management", "API Integration"]
      },
      {
        title: "Backend Development",
        items: ["Node.js & Express", "Databases (SQL & NoSQL)", "Authentication & Security", "RESTful API Design"]
      },
      {
        title: "Deployment & Beyond",
        items: ["Testing Fundamentals", "CI/CD Pipelines", "Cloud Deployment", "Performance Optimization"]
      }
    ]
  },

  "data-analyst": {
    icon: "📊",
    title: "Data Analyst",
    duration: "6-9 months",
    skillsCount: 18,
    description: "Learn to collect, clean, analyze, and visualize data to support business decisions.",
    stages: [
      {
        title: "Foundations",
        items: ["Excel & Spreadsheets", "Statistics Basics", "SQL Fundamentals", "Data Cleaning"]
      },
      {
        title: "Analysis Tools",
        items: ["Python for Data Analysis", "Pandas & NumPy", "Data Visualization", "Exploratory Data Analysis"]
      },
      {
        title: "Business Intelligence",
        items: ["Power BI / Tableau", "Dashboard Design", "KPI Reporting", "Storytelling with Data"]
      },
      {
        title: "Advanced Topics",
        items: ["A/B Testing", "Forecasting Basics", "Data Pipelines Intro", "Portfolio Projects"]
      }
    ]
  },

  "ai-engineer": {
    icon: "🧠",
    title: "AI Engineer",
    duration: "10-14 months",
    skillsCount: 22,
    description: "Build and deploy machine learning and AI models that solve real-world problems.",
    stages: [
      {
        title: "Foundations",
        items: ["Python Programming", "Linear Algebra & Calculus", "Probability & Statistics", "Data Structures & Algorithms"]
      },
      {
        title: "Machine Learning",
        items: ["Supervised Learning", "Unsupervised Learning", "Model Evaluation", "Scikit-learn"]
      },
      {
        title: "Deep Learning",
        items: ["Neural Networks", "PyTorch / TensorFlow", "Computer Vision", "Natural Language Processing"]
      },
      {
        title: "Production & Deployment",
        items: ["Model Deployment", "MLOps Basics", "API Integration for AI Models", "Capstone Project"]
      }
    ]
  },

  "ui-ux-designer": {
    icon: "🎨",
    title: "UI/UX Designer",
    duration: "5-8 months",
    skillsCount: 15,
    description: "Design intuitive, beautiful, and user-friendly digital products from research to final visuals.",
    stages: [
      {
        title: "Foundations",
        items: ["Design Principles", "Color Theory & Typography", "User Research Basics", "Wireframing"]
      },
      {
        title: "UX Design",
        items: ["User Personas", "User Flows", "Information Architecture", "Usability Testing"]
      },
      {
        title: "UI Design",
        items: ["Figma Mastery", "Design Systems", "Prototyping", "Responsive Design"]
      },
      {
        title: "Portfolio & Career",
        items: ["Case Studies", "Portfolio Building", "Handoff to Developers", "Freelancing Basics"]
      }
    ]
  },

  "cybersecurity": {
    icon: "🛡️",
    title: "Cybersecurity Specialist",
    duration: "9-12 months",
    skillsCount: 20,
    description: "Protect systems, networks, and data from digital attacks and security threats.",
    stages: [
      {
        title: "Foundations",
        items: ["Networking Basics", "Operating Systems", "Linux Fundamentals", "Security Concepts"]
      },
      {
        title: "Core Security Skills",
        items: ["Network Security", "Cryptography Basics", "Threat Analysis", "Security Tools"]
      },
      {
        title: "Offensive & Defensive Security",
        items: ["Ethical Hacking Basics", "Penetration Testing", "Incident Response", "Security Monitoring"]
      },
      {
        title: "Certifications & Career",
        items: ["Security+ Prep", "Compliance & Risk", "Cloud Security Basics", "Hands-on Labs"]
      }
    ]
  },

  "devops-cloud": {
    icon: "☁️",
    title: "DevOps / Cloud Engineer",
    duration: "8-10 months",
    skillsCount: 19,
    description: "Automate, deploy, and manage infrastructure and applications at scale using cloud platforms.",
    stages: [
      {
        title: "Foundations",
        items: ["Linux & Shell Scripting", "Networking Basics", "Git & Version Control", "Cloud Fundamentals (AWS/Azure)"]
      },
      {
        title: "Containers & Orchestration",
        items: ["Docker", "Kubernetes Basics", "Container Registries", "Microservices Concepts"]
      },
      {
        title: "Automation & CI/CD",
        items: ["Infrastructure as Code (Terraform)", "CI/CD Pipelines", "Configuration Management", "Monitoring & Logging"]
      },
      {
        title: "Advanced Cloud",
        items: ["Cloud Security Basics", "Cost Optimization", "Scalability & Load Balancing", "Capstone Project"]
      }
    ]
  }
};

export default roadmaps;