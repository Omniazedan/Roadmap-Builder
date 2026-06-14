// Real, stable study resources mapped by roadmap id -> stage index -> skill name
const learningResources = {
  "full-stack": [
    {
      title: "Foundations",
      items: [
        { skill: "HTML & Semantic Markup", link: "https://www.freecodecamp.org/learn/2022/responsive-web-design/", source: "freeCodeCamp" },
        { skill: "CSS & Responsive Design", link: "https://www.freecodecamp.org/learn/responsive-web-design/", source: "freeCodeCamp" },
        { skill: "Git & GitHub", link: "https://docs.github.com/en/get-started/quickstart/hello-world", source: "GitHub Docs" },
        { skill: "JavaScript Basics", link: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/", source: "freeCodeCamp" }
      ]
    },
    {
      title: "Frontend Development",
      items: [
        { skill: "Advanced JavaScript (ES6+)", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", source: "MDN Web Docs" },
        { skill: "React Fundamentals", link: "https://react.dev/learn", source: "react.dev" },
        { skill: "State Management", link: "https://react.dev/learn/managing-state", source: "react.dev" },
        { skill: "API Integration", link: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Client-side_web_APIs/Fetching_data", source: "MDN Web Docs" }
      ]
    },
    {
      title: "Backend Development",
      items: [
        { skill: "Node.js & Express", link: "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs", source: "Node.js Docs" },
        { skill: "Databases (SQL & NoSQL)", link: "https://www.freecodecamp.org/learn/relational-database/", source: "freeCodeCamp" },
        { skill: "Authentication & Security", link: "https://developer.mozilla.org/en-US/docs/Web/Security", source: "MDN Web Docs" },
        { skill: "RESTful API Design", link: "https://www.freecodecamp.org/learn/back-end-development-and-apis/", source: "freeCodeCamp" }
      ]
    },
    {
      title: "Deployment & Beyond",
      items: [
        { skill: "Testing Fundamentals", link: "https://www.freecodecamp.org/learn/quality-assurance/", source: "freeCodeCamp" },
        { skill: "CI/CD Pipelines", link: "https://docs.github.com/en/actions/learn-github-actions", source: "GitHub Docs" },
        { skill: "Cloud Deployment", link: "https://vercel.com/docs", source: "Vercel Docs" },
        { skill: "Performance Optimization", link: "https://web.dev/learn/performance", source: "web.dev" }
      ]
    }
  ],

  "data-analyst": [
    {
      title: "Foundations",
      items: [
        { skill: "Excel & Spreadsheets", link: "https://support.microsoft.com/en-us/excel", source: "Microsoft Support" },
        { skill: "Statistics Basics", link: "https://www.khanacademy.org/math/statistics-probability", source: "Khan Academy" },
        { skill: "SQL Fundamentals", link: "https://www.freecodecamp.org/learn/relational-database/", source: "freeCodeCamp" },
        { skill: "Data Cleaning", link: "https://www.kaggle.com/learn/data-cleaning", source: "Kaggle Learn" }
      ]
    },
    {
      title: "Analysis Tools",
      items: [
        { skill: "Python for Data Analysis", link: "https://www.freecodecamp.org/learn/scientific-computing-with-python/", source: "freeCodeCamp" },
        { skill: "Pandas & NumPy", link: "https://pandas.pydata.org/docs/getting_started/index.html", source: "pandas Docs" },
        { skill: "Data Visualization", link: "https://www.freecodecamp.org/learn/data-visualization/", source: "freeCodeCamp" },
        { skill: "Exploratory Data Analysis", link: "https://www.kaggle.com/learn/data-visualization", source: "Kaggle Learn" }
      ]
    },
    {
      title: "Business Intelligence",
      items: [
        { skill: "Power BI / Tableau", link: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi", source: "Microsoft Learn" },
        { skill: "Dashboard Design", link: "https://www.tableau.com/learn/training", source: "Tableau Learning" },
        { skill: "KPI Reporting", link: "https://www.coursera.org/learn/google-data-analytics", source: "Google Data Analytics (Coursera)" },
        { skill: "Storytelling with Data", link: "https://www.storytellingwithdata.com/blog", source: "storytellingwithdata.com" }
      ]
    },
    {
      title: "Advanced Topics",
      items: [
        { skill: "A/B Testing", link: "https://www.khanacademy.org/math/statistics-probability/significance-tests-one-sample", source: "Khan Academy" },
        { skill: "Forecasting Basics", link: "https://otexts.com/fpp3/", source: "Forecasting: Principles and Practice" },
        { skill: "Data Pipelines Intro", link: "https://www.freecodecamp.org/learn/data-analysis-with-python/", source: "freeCodeCamp" },
        { skill: "Portfolio Projects", link: "https://www.kaggle.com/datasets", source: "Kaggle Datasets" }
      ]
    }
  ],

  "ai-engineer": [
    {
      title: "Foundations",
      items: [
        { skill: "Python Programming", link: "https://www.freecodecamp.org/learn/scientific-computing-with-python/", source: "freeCodeCamp" },
        { skill: "Linear Algebra & Calculus", link: "https://www.khanacademy.org/math/linear-algebra", source: "Khan Academy" },
        { skill: "Probability & Statistics", link: "https://www.khanacademy.org/math/statistics-probability", source: "Khan Academy" },
        { skill: "Data Structures & Algorithms", link: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/", source: "freeCodeCamp" }
      ]
    },
    {
      title: "Machine Learning",
      items: [
        { skill: "Supervised Learning", link: "https://www.coursera.org/specializations/machine-learning-introduction", source: "Andrew Ng (Coursera)" },
        { skill: "Unsupervised Learning", link: "https://scikit-learn.org/stable/modules/clustering.html", source: "scikit-learn Docs" },
        { skill: "Model Evaluation", link: "https://scikit-learn.org/stable/modules/model_evaluation.html", source: "scikit-learn Docs" },
        { skill: "Scikit-learn", link: "https://scikit-learn.org/stable/tutorial/index.html", source: "scikit-learn Docs" }
      ]
    },
    {
      title: "Deep Learning",
      items: [
        { skill: "Neural Networks", link: "https://www.freecodecamp.org/learn/machine-learning-with-python/", source: "freeCodeCamp" },
        { skill: "PyTorch / TensorFlow", link: "https://pytorch.org/tutorials/", source: "PyTorch Tutorials" },
        { skill: "Computer Vision", link: "https://www.tensorflow.org/tutorials/images/cnn", source: "TensorFlow Docs" },
        { skill: "Natural Language Processing", link: "https://huggingface.co/learn/nlp-course", source: "Hugging Face" }
      ]
    },
    {
      title: "Production & Deployment",
      items: [
        { skill: "Model Deployment", link: "https://www.tensorflow.org/tfx/guide", source: "TensorFlow Docs" },
        { skill: "MLOps Basics", link: "https://ml-ops.org/", source: "ml-ops.org" },
        { skill: "API Integration for AI Models", link: "https://fastapi.tiangolo.com/", source: "FastAPI Docs" },
        { skill: "Capstone Project", link: "https://www.kaggle.com/competitions", source: "Kaggle Competitions" }
      ]
    }
  ],

  "ui-ux-designer": [
    {
      title: "Foundations",
      items: [
        { skill: "Design Principles", link: "https://www.interaction-design.org/literature", source: "Interaction Design Foundation" },
        { skill: "Color Theory & Typography", link: "https://www.figma.com/resource-library/", source: "Figma Resources" },
        { skill: "User Research Basics", link: "https://www.nngroup.com/articles/", source: "Nielsen Norman Group" },
        { skill: "Wireframing", link: "https://www.figma.com/best-practices/", source: "Figma Best Practices" }
      ]
    },
    {
      title: "UX Design",
      items: [
        { skill: "User Personas", link: "https://www.nngroup.com/articles/persona/", source: "Nielsen Norman Group" },
        { skill: "User Flows", link: "https://www.nngroup.com/articles/user-flows/", source: "Nielsen Norman Group" },
        { skill: "Information Architecture", link: "https://www.nngroup.com/articles/information-architecture-study-guide/", source: "Nielsen Norman Group" },
        { skill: "Usability Testing", link: "https://www.nngroup.com/articles/usability-testing-101/", source: "Nielsen Norman Group" }
      ]
    },
    {
      title: "UI Design",
      items: [
        { skill: "Figma Mastery", link: "https://help.figma.com/hc/en-us/categories/360002042553-Getting-started", source: "Figma Help Center" },
        { skill: "Design Systems", link: "https://www.designsystems.com/", source: "designsystems.com" },
        { skill: "Prototyping", link: "https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma", source: "Figma Help Center" },
        { skill: "Responsive Design", link: "https://www.freecodecamp.org/learn/responsive-web-design/", source: "freeCodeCamp" }
      ]
    },
    {
      title: "Portfolio & Career",
      items: [
        { skill: "Case Studies", link: "https://www.coursera.org/articles/ux-case-study", source: "Coursera Guide" },
        { skill: "Portfolio Building", link: "https://www.behance.net/", source: "Behance" },
        { skill: "Handoff to Developers", link: "https://www.figma.com/dev-mode/", source: "Figma Dev Mode" },
        { skill: "Freelancing Basics", link: "https://www.upwork.com/resources", source: "Upwork Resources" }
      ]
    }
  ],

  "cybersecurity": [
    {
      title: "Foundations",
      items: [
        { skill: "Networking Basics", link: "https://www.freecodecamp.org/learn/information-security/", source: "freeCodeCamp" },
        { skill: "Operating Systems", link: "https://www.coursera.org/learn/os-power-user", source: "Google IT Support (Coursera)" },
        { skill: "Linux Fundamentals", link: "https://linuxjourney.com/", source: "Linux Journey" },
        { skill: "Security Concepts", link: "https://www.cisa.gov/cybersecurity", source: "CISA" }
      ]
    },
    {
      title: "Core Security Skills",
      items: [
        { skill: "Network Security", link: "https://www.cybrary.it/catalog/", source: "Cybrary" },
        { skill: "Cryptography Basics", link: "https://www.khanacademy.org/computing/computer-science/cryptography", source: "Khan Academy" },
        { skill: "Threat Analysis", link: "https://owasp.org/www-project-top-ten/", source: "OWASP" },
        { skill: "Security Tools", link: "https://www.freecodecamp.org/learn/information-security/", source: "freeCodeCamp" }
      ]
    },
    {
      title: "Offensive & Defensive Security",
      items: [
        { skill: "Ethical Hacking Basics", link: "https://tryhackme.com/", source: "TryHackMe" },
        { skill: "Penetration Testing", link: "https://www.hackthebox.com/", source: "Hack The Box" },
        { skill: "Incident Response", link: "https://www.sans.org/white-papers/", source: "SANS Institute" },
        { skill: "Security Monitoring", link: "https://www.elastic.co/guide/en/security/current/index.html", source: "Elastic Security Docs" }
      ]
    },
    {
      title: "Certifications & Career",
      items: [
        { skill: "Security+ Prep", link: "https://www.comptia.org/certifications/security", source: "CompTIA" },
        { skill: "Compliance & Risk", link: "https://www.nist.gov/cyberframework", source: "NIST" },
        { skill: "Cloud Security Basics", link: "https://aws.amazon.com/security/", source: "AWS Security" },
        { skill: "Hands-on Labs", link: "https://tryhackme.com/", source: "TryHackMe" }
      ]
    }
  ],

  "devops-cloud": [
    {
      title: "Foundations",
      items: [
        { skill: "Linux & Shell Scripting", link: "https://linuxjourney.com/", source: "Linux Journey" },
        { skill: "Networking Basics", link: "https://www.cloudflare.com/learning/network-layer/what-is-the-network-layer/", source: "Cloudflare Learning" },
        { skill: "Git & Version Control", link: "https://docs.github.com/en/get-started/quickstart/hello-world", source: "GitHub Docs" },
        { skill: "Cloud Fundamentals (AWS/Azure)", link: "https://aws.amazon.com/getting-started/", source: "AWS Getting Started" }
      ]
    },
    {
      title: "Containers & Orchestration",
      items: [
        { skill: "Docker", link: "https://docs.docker.com/get-started/", source: "Docker Docs" },
        { skill: "Kubernetes Basics", link: "https://kubernetes.io/docs/tutorials/kubernetes-basics/", source: "Kubernetes Docs" },
        { skill: "Container Registries", link: "https://docs.docker.com/docker-hub/", source: "Docker Docs" },
        { skill: "Microservices Concepts", link: "https://microservices.io/", source: "microservices.io" }
      ]
    },
    {
      title: "Automation & CI/CD",
      items: [
        { skill: "Infrastructure as Code (Terraform)", link: "https://developer.hashicorp.com/terraform/tutorials", source: "HashiCorp Docs" },
        { skill: "CI/CD Pipelines", link: "https://docs.github.com/en/actions/learn-github-actions", source: "GitHub Docs" },
        { skill: "Configuration Management", link: "https://docs.ansible.com/ansible/latest/getting_started/index.html", source: "Ansible Docs" },
        { skill: "Monitoring & Logging", link: "https://prometheus.io/docs/introduction/overview/", source: "Prometheus Docs" }
      ]
    },
    {
      title: "Advanced Cloud",
      items: [
        { skill: "Cloud Security Basics", link: "https://aws.amazon.com/security/", source: "AWS Security" },
        { skill: "Cost Optimization", link: "https://aws.amazon.com/aws-cost-management/", source: "AWS Cost Management" },
        { skill: "Scalability & Load Balancing", link: "https://aws.amazon.com/elasticloadbalancing/", source: "AWS Docs" },
        { skill: "Capstone Project", link: "https://kubernetes.io/docs/tutorials/", source: "Kubernetes Docs" }
      ]
    }
  ]
};

export default learningResources;