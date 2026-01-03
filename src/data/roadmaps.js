export const roadmaps = [
    {
        id: "data-science",
        title: "Data Science",
        role: "Data Scientist",
        level: "Beginner → Job Ready",
        description: "A comprehensive guide to becoming a Data Scientist, from Python basics to Deep Learning and deployment.",
        icon: "BrainCircuit",
        color: "from-blue-500 to-cyan-500",
        shadowColor: "shadow-cyan-500/10",
        theme: {
            text: "text-cyan-400",
            bg: "bg-cyan-500/10",
            border: "border-cyan-500/20",
            dot: "bg-cyan-400",
            gradient: "from-cyan-400/50",
            ring: "ring-cyan-500/50",
            borderFocus: "border-cyan-500/30"
        },
        sections: [
            {
                id: "ds-0",
                title: "0. Prerequisites & Mindset",
                description: "The non-negotiable foundation before you write a single line of code.",
                topics: [
                    "Basic Computer Skills: File systems, Terminal/Command Line basics",
                    "Problem Solving: Breaking down complex problems into smaller steps",
                    "Git & GitHub: Version control basics (init, add, commit, push)",
                    "Google-Fu: How to effectively search for error messages and documentation"
                ],
                resources: [
                    { name: "CS Dojo", type: "YouTube", link: "https://www.youtube.com/@CSDojo" },
                    { name: "freeCodeCamp", type: "YouTube", link: "https://www.youtube.com/@freecodecamp" },
                    { name: "First Steps in Web", type: "MDN Docs", link: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web" }
                ]
            },
            {
                id: "ds-1",
                title: "1. Python Programming",
                description: "Mastering the language of Data Science.",
                topics: [
                    "Core Syntax: Variables, Loops (for/while), Conditions (if/else)",
                    "Data Structures: Lists, Tuples, Dictionaries, Sets, List Comprehensions",
                    "Functions & Modules: Writing reusable code, lambda functions, imports",
                    "OOP: Classes, Objects, Inheritance",
                    "File Handling: Reading/Writing CSV, JSON, TXT files",
                    "Error Handling: try/except blocks"
                ],
                resources: [
                    { name: "Python for Everybody", type: "Coursera", link: "https://www.coursera.org/specializations/python" },
                    { name: "Corey Schafer", type: "YouTube", link: "https://www.youtube.com/@coreyms" },
                    { name: "Python Docs", type: "Official Docs", link: "https://docs.python.org/3/" }
                ]
            },
            {
                id: "ds-2",
                title: "2. Mathematics & Statistics",
                description: "The mathematical engine behind the algorithms.",
                topics: [
                    "Descriptive Stats: Mean, Median, Mode, Variance, Standard Deviation",
                    "Probability: Distributions (Normal, Binomial), Bayes' Theorem",
                    "Inferential Stats: Hypothesis Testing, p-values, Confidence Intervals",
                    "Linear Algebra: Vectors, Matrices, Dot Products, Eigenvalues",
                    "Calculus: Derivatives, Gradients (for optimization)"
                ],
                resources: [
                    { name: "Khan Academy Stats", type: "YouTube", link: "https://www.youtube.com/playlist?list=PL1328115D3D8A2566" },
                    { name: "StatQuest with Josh Starmer", type: "YouTube", link: "https://www.youtube.com/@statquest" },
                    { name: "3Blue1Brown - Linear Algebra", type: "YouTube", link: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab" }
                ]
            },
            {
                id: "ds-3",
                title: "3. Data Wrangling & Analysis",
                description: "Turning raw, messy data into structured insights.",
                topics: [
                    "NumPy: Array manipulation, broadcasting, vectorization",
                    "Pandas Core: Series, DataFrames, Indexing, Slicing",
                    "Data Cleaning: Handling missing values, duplicates, type conversion",
                    "Transformation: GroupBy, Pivot Tables, Merging/Joining datasets",
                    "Feature Engineering: One-hot encoding, scaling, normalization"
                ],
                resources: [
                    { name: "Pandas Documentation", type: "Docs", link: "https://pandas.pydata.org/docs/" },
                    { name: "Krish Naik - Pandas", type: "YouTube", link: "https://www.youtube.com/@krishnaik06" },
                    { name: "Keith Galli - Pandas", type: "YouTube", link: "https://www.youtube.com/watch?v=vmEHCJofslg" }
                ]
            },
            {
                id: "ds-4",
                title: "4. Data Visualization",
                description: "Storytelling with data.",
                topics: [
                    "Matplotlib: Basic plots (Line, Bar, Scatter)",
                    "Seaborn: Statistical plots (Heatmaps, Boxplots, Pairplots)",
                    "Plotly: Interactive visualizations",
                    "Principles: Color theory, avoiding chart junk"
                ],
                resources: [
                    { name: "Corey Schafer - Matplotlib", type: "YouTube", link: "https://www.youtube.com/watch?v=UO98lJQ3QGI" },
                    { name: "Seaborn Gallery", type: "Docs", link: "https://seaborn.pydata.org/examples/index.html" }
                ]
            },
            {
                id: "ds-5",
                title: "5. Machine Learning",
                description: "Building predictive models.",
                topics: [
                    "Supervised: Linear/Logistic Regression, Decision Trees, Random Forests",
                    "Unsupervised: K-Means Clustering, PCA (Dimensionality Reduction)",
                    "Model Evaluation: Accuracy, Precision, Recall, F1-Score, ROC-AUC",
                    "Scikit-Learn: Pipelines, GridSearch, Cross-Validation"
                ],
                resources: [
                    { name: "Andrew Ng ML Specialization", type: "Coursera", link: "https://www.coursera.org/specializations/machine-learning-introduction" },
                    { name: "Scikit-Learn Docs", type: "Docs", link: "https://scikit-learn.org/stable/" },
                    { name: "Hands-on ML Book", type: "Book", link: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/" }
                ]
            }
        ]
    },
    {
        id: "data-analyst",
        title: "Data Analyst",
        role: "Data Analyst",
        level: "Beginner → Professional",
        description: "Focus on business insights, Excel mastery, SQL, and Dashboarding.",
        icon: "BarChart3",
        color: "from-emerald-500 to-teal-500",
        shadowColor: "shadow-emerald-500/10",
        theme: {
            text: "text-emerald-400",
            bg: "bg-emerald-500/10",
            border: "border-emerald-500/20",
            dot: "bg-emerald-400",
            gradient: "from-emerald-400/50",
            ring: "ring-emerald-500/50",
            borderFocus: "border-emerald-500/30"
        },
        sections: [
            {
                id: "da-1",
                title: "1. Spreadsheet Mastery (Excel/Sheets)",
                description: "The ubiquitous tool for data analysis.",
                topics: [
                    "Advanced Formulas: XLOOKUP, INDEX-MATCH, IF/IFS, SUMIFS",
                    "Pivot Tables: Slicers, Calculated Fields",
                    "Data Cleaning: Text to Columns, Remove Duplicates, Power Query",
                    "Visualization: Conditional Formatting, Sparklines, Combo Charts"
                ],
                resources: [
                    { name: "Leila Gharani", type: "YouTube", link: "https://www.youtube.com/@LeilaGharani" },
                    { name: "ExcelIsFun", type: "YouTube", link: "https://www.youtube.com/@excelisfun" }
                ]
            },
            {
                id: "da-2",
                title: "2. SQL (Structured Query Language)",
                description: "Speaking to databases.",
                topics: [
                    "Basics: SELECT, FROM, WHERE, ORDER BY, LIMIT",
                    "Aggregations: GROUP BY, HAVING, COUNT, SUM, AVG",
                    "Joins: INNER, LEFT, RIGHT, FULL OUTER, Self Joins",
                    "Advanced: Window Functions (RANK, LEAD/LAG), CTEs, Subqueries"
                ],
                resources: [
                    { name: "Alex The Analyst - SQL", type: "YouTube", link: "https://www.youtube.com/@AlexTheAnalyst" },
                    { name: "Mode SQL Tutorial", type: "Interactive", link: "https://mode.com/sql-tutorial/" }
                ]
            },
            {
                id: "da-3",
                title: "3. Business Intelligence (Power BI / Tableau)",
                description: "Enterprise-grade reporting.",
                topics: [
                    "Connecting Data: SQL Servers, Excel, Web sources",
                    "Data Modeling: Star Schema, Snowflake Schema, Relationships",
                    "DAX (Power BI): CALCULATE, FILTER, ALL, Time Intelligence",
                    "Dashboards: Interactive filtering, drill-throughs, storytelling"
                ],
                resources: [
                    { name: "Guy in a Cube", type: "YouTube", link: "https://www.youtube.com/@GuyInACube" },
                    { name: "Tableau Public", type: "Platform", link: "https://public.tableau.com/en-us/s/" }
                ]
            }
        ]
    },
    {
        id: "ai-ml",
        title: "AI & Machine Learning",
        role: "AI Engineer",
        level: "Intermediate → Advanced",
        description: "Deep dive into Neural Networks, NLP, Computer Vision, and Generative AI.",
        icon: "Bot",
        color: "from-violet-500 to-purple-500",
        shadowColor: "shadow-violet-500/10",
        theme: {
            text: "text-violet-400",
            bg: "bg-violet-500/10",
            border: "border-violet-500/20",
            dot: "bg-violet-400",
            gradient: "from-violet-400/50",
            ring: "ring-violet-500/50",
            borderFocus: "border-violet-500/30"
        },
        sections: [
            {
                id: "ai-1",
                title: "1. Deep Learning Foundations",
                description: "Beyond classical Machine Learning.",
                topics: [
                    "Neural Networks: Perceptrons, Activation Functions (ReLU, Sigmoid)",
                    "Training: Backpropagation, Gradient Descent, Loss Functions",
                    "Optimization: Adam, RMSprop, Learning Rate Scheduling",
                    "Regularization: Dropout, Batch Normalization"
                ],
                resources: [
                    { name: "DeepLearning.AI", type: "Website", link: "https://www.deeplearning.ai/" },
                    { name: "Fast.ai", type: "Course", link: "https://www.fast.ai/" }
                ]
            },
            {
                id: "ai-2",
                title: "2. Computer Vision",
                description: "Teaching machines to see.",
                topics: [
                    "CNNs: Conv layers, Pooling, Strides, Padding",
                    "Architectures: ResNet, VGG, Inception, MobileNet",
                    "Object Detection: YOLO, R-CNN series",
                    "Segmentation: U-Net, Mask R-CNN"
                ],
                resources: [
                    { name: "PyTorch Vision", type: "Docs", link: "https://pytorch.org/vision/stable/index.html" },
                    { name: "Stanford CS231n", type: "Course", link: "http://cs231n.stanford.edu/" }
                ]
            },
            {
                id: "ai-3",
                title: "3. NLP & LLMs",
                description: "The era of Generative AI.",
                topics: [
                    "Sequential Models: RNNs, LSTMs, GRUs",
                    "Attention Is All You Need: Transformers, Self-Attention",
                    "LLMs: BERT, GPT architecture, Fine-tuning (PEFT, LoRA)",
                    "Frameworks: Hugging Face Transformers, LangChain"
                ],
                resources: [
                    { name: "Hugging Face", type: "Platform", link: "https://huggingface.co/" },
                    { name: "Jay Alammar - Transformers", type: "Blog", link: "https://jalammar.github.io/illustrated-transformer/" }
                ]
            }
        ]
    },
    {
        id: "full-stack",
        title: "Full Stack Web Dev",
        role: "Full Stack Developer",
        level: "Beginner → Pro",
        description: "Build complete web applications with modern stacks (MERN/Next.js).",
        icon: "Globe",
        color: "from-indigo-500 to-blue-500",
        shadowColor: "shadow-indigo-500/10",
        theme: {
            text: "text-indigo-400",
            bg: "bg-indigo-500/10",
            border: "border-indigo-500/20",
            dot: "bg-indigo-400",
            gradient: "from-indigo-400/50",
            ring: "ring-indigo-500/50",
            borderFocus: "border-indigo-500/30"
        },
        sections: [
            {
                id: "fs-1",
                title: "1. Frontend Fundamentals",
                description: "Building the visual layer.",
                topics: [
                    "HTML5: Semantic tags, Accessibility (a11y), Forms",
                    "CSS3: Flexbox, Grid, Animations, Responsive Design",
                    "JavaScript: ES6+, DOM manipulation, Fetch API, Async/Await"
                ],
                resources: [
                    { name: "MDN Web Docs", type: "Docs", link: "https://developer.mozilla.org/en-US/" },
                    { name: "Frontend Mentor", type: "Practice", link: "https://www.frontendmentor.io/" }
                ]
            },
            {
                id: "fs-2",
                title: "2. Modern Frontend Frameworks",
                description: "Building scalable UIs.",
                topics: [
                    "React: Components, Hooks (useState, useEffect), Context API",
                    "Next.js: Server Components, File-based Routing, SSR/SSG",
                    "Styling: Tailwind CSS, CSS Modules, Styled Components",
                    "State Management: Redux Toolkit, Zustand, React Query"
                ],
                resources: [
                    { name: "React Documentation", type: "Docs", link: "https://react.dev/" },
                    { name: "Tailwind CSS", type: "Docs", link: "https://tailwindcss.com/" }
                ]
            },
            {
                id: "fs-3",
                title: "3. Backend & Database",
                description: "The server side logic.",
                topics: [
                    "Node.js: Event Loop, File System, Built-in modules",
                    "Express.js: Middleware, Routing, REST API design",
                    "Databases: MongoDB (NoSQL) vs PostgreSQL (SQL), ORMs (Prisma, Mongoose)",
                    "Auth: JWT, OAuth, NextAuth.js"
                ],
                resources: [
                    { name: "Node.js Docs", type: "Docs", link: "https://nodejs.org/api/" },
                    { name: "Prisma", type: "Docs", link: "https://www.prisma.io/" }
                ]
            }
        ]
    },
    {
        id: "software-eng",
        title: "Software Engineering",
        role: "Software Engineer",
        level: "Fundamental → Architect",
        description: "Designing, building, testing, scaling, and maintaining systems without losing your sanity.",
        icon: "Cpu",
        color: "from-orange-500 to-red-500",
        shadowColor: "shadow-orange-500/10",
        theme: {
            text: "text-orange-400",
            bg: "bg-orange-500/10",
            border: "border-orange-500/20",
            dot: "bg-orange-400",
            gradient: "from-orange-400/50",
            ring: "ring-orange-500/50",
            borderFocus: "border-orange-500/30"
        },
        sections: [
            {
                id: "se-1",
                title: "1. Programming Foundations",
                description: "Choose One to Start (Java, C++, Python, or JavaScript).",
                topics: [
                    "Core: Variables, Loops, Conditionals, Functions",
                    "OOP Principles: Classes, Inheritance, Polymerphism (SOLID)",
                    "Memory Basics & Error Handling"
                ],
                resources: [
                    { name: "CS50 Introduction to CS", type: "Course", link: "https://pll.harvard.edu/course/cs50-introduction-computer-science" },
                    { name: "CodeWithHarry", type: "YouTube (Hindi)", link: "https://www.youtube.com/@CodeWithHarry" }
                ]
            },
            {
                id: "se-2",
                title: "2. Data Structures & Algorithms",
                description: "The Career Filter.",
                topics: [
                    "Data Structures: Arrays, Linked Lists, Trees, Graphs, Hash Tables",
                    "Algorithms: Sorting, Searching, Recursion, Dynamic Programming",
                    "Graph Traversal: BFS, DFS"
                ],
                resources: [
                    { name: "NeetCode", type: "YouTube", link: "https://www.youtube.com/@NeetCode" },
                    { name: "Abdul Bari", type: "YouTube", link: "https://www.youtube.com/@abdul_bari" }
                ]
            },
            {
                id: "se-3",
                title: "3. Design & Architecture",
                description: "Separates coders from engineers.",
                topics: [
                    "Design Patterns (Singleton, Factory, Observer)",
                    "Clean Code & Modular Design",
                    "Monolith vs Microservices",
                    "System Scalability, Load Balancing, Caching"
                ],
                resources: [
                    { name: "Grokking System Design", type: "Course", link: "https://www.designgurus.io/course/grokking-the-system-design-interview" },
                    { name: "Martin Fowler", type: "Blog", link: "https://martinfowler.com/" }
                ]
            },
            {
                id: "se-4",
                title: "4. OS & Networks",
                description: "Understanding the machine.",
                topics: [
                    "OS: Processes, Threads, Concurrency, Memory Management",
                    "Networks: TCP/IP, DNS, HTTP/HTTPS, Firewalls"
                ],
                resources: [
                    { name: "NetworkChuck", type: "YouTube", link: "https://www.youtube.com/@NetworkChuck" }
                ]
            }
        ]
    },
    {
        id: "cyber-security",
        title: "Cyber Security",
        role: "Security Analyst",
        level: "Beginner → Expert",
        description: "Paranoia with documentation. Protect systems, networks, and data.",
        icon: "Shield",
        color: "from-green-500 to-lime-500",
        shadowColor: "shadow-lime-500/10",
        theme: {
            text: "text-lime-400",
            bg: "bg-lime-500/10",
            border: "border-lime-500/20",
            dot: "bg-lime-400",
            gradient: "from-lime-400/50",
            ring: "ring-lime-500/50",
            borderFocus: "border-lime-500/30"
        },
        sections: [
            {
                id: "cs-1",
                title: "1. Foundations",
                description: "You cannot hack what you don't understand.",
                topics: [
                    "OS (Linux Focus): File permissions, processes, logs",
                    "Networking: TCP/IP, DNS, HTTP, VPNs",
                    "Security Concepts: CIA Triad, Risk Assessment"
                ],
                resources: [
                    { name: "NetworkChuck", type: "YouTube", link: "https://www.youtube.com/@NetworkChuck" },
                    { name: "Professor Messer", type: "YouTube", link: "https://www.youtube.com/@professormesser" }
                ]
            },
            {
                id: "cs-2",
                title: "2. Ethical Hacking (Offense)",
                description: "Red Team operations.",
                topics: [
                    "Web Attacks: SQL Injection, XSS, CSRF",
                    "Tools: Burp Suite, Metasploit, Nmap, Wireshark"
                ],
                resources: [
                    { name: "The Cyber Mentor", type: "YouTube", link: "https://www.youtube.com/@TCMSecurityAcademy" },
                    { name: "HackTheBox", type: "Platform", link: "https://www.hackthebox.com/" }
                ]
            },
            {
                id: "cs-3",
                title: "3. Defensive Security (Blue Team)",
                description: "Where the real jobs are.",
                topics: [
                    "SIEM Tools & SOC Operations",
                    "Incident Response & Log Analysis",
                    "Threat Intelligence"
                ],
                resources: [
                    { name: "TryHackMe (Blue Team Paths)", type: "Platform", link: "https://tryhackme.com/" }
                ]
            }
        ]
    },
    {
        id: "cloud-engineering",
        title: "Cloud Engineering",
        role: "Cloud Engineer",
        level: "Intermediate → Advanced",
        description: "Massively underrated, massively paid. Architecting the internet.",
        icon: "Globe",
        color: "from-sky-500 to-indigo-500",
        shadowColor: "shadow-sky-500/10",
        theme: {
            text: "text-sky-400",
            bg: "bg-sky-500/10",
            border: "border-sky-500/20",
            dot: "bg-sky-400",
            gradient: "from-sky-400/50",
            ring: "ring-sky-500/50",
            borderFocus: "border-sky-500/30"
        },
        sections: [
            {
                id: "cl-1",
                title: "1. Cloud Core",
                description: "The big three providers.",
                topics: [
                    "Platforms: AWS, Azure, GCP",
                    "Core Services: Compute (EC2), Storage (S3), Networking (VPC)",
                    "Identity & Access Management (IAM)",
                    "Cost Optimization"
                ],
                resources: [
                    { name: "AWS Skill Builder", type: "Official", link: "https://skillbuilder.aws/" },
                    { name: "Great Learning", type: "YouTube (Hindi)", link: "https://www.youtube.com/c/GreatLearning" }
                ]
            }
        ]
    },
    {
        id: "devops",
        title: "DevOps Engineering",
        role: "DevOps Engineer",
        level: "Advanced",
        description: "Bridging code and operations. Keeping systems alive.",
        icon: "Cpu",
        color: "from-fuchsia-500 to-pink-500",
        shadowColor: "shadow-fuchsia-500/10",
        theme: {
            text: "text-fuchsia-400",
            bg: "bg-fuchsia-500/10",
            border: "border-fuchsia-500/20",
            dot: "bg-fuchsia-400",
            gradient: "from-fuchsia-400/50",
            ring: "ring-fuchsia-500/50",
            borderFocus: "border-fuchsia-500/30"
        },
        sections: [
            {
                id: "do-1",
                title: "1. The Toolchain",
                description: "Automating everything.",
                topics: [
                    "Containerization: Docker",
                    "Orchestration: Kubernetes",
                    "CI/CD: Jenkins, GitHub Actions",
                    "IaC: Terraform",
                    "Monitoring: Prometheus, Grafana"
                ],
                resources: [
                    { name: "Docker Docs", type: "Docs", link: "https://docs.docker.com/" },
                    { name: "Kubernetes Basics", type: "Docs", link: "https://kubernetes.io/docs/tutorials/kubernetes-basics/" }
                ]
            }
        ]
    },
    {
        id: "mobile-dev",
        title: "Mobile App Dev",
        role: "Mobile Engineer",
        level: "Beginner → Pro",
        description: "Building for the device in everyone's pocket.",
        icon: "Square",
        color: "from-rose-500 to-red-600",
        shadowColor: "shadow-rose-500/10",
        theme: {
            text: "text-rose-400",
            bg: "bg-rose-500/10",
            border: "border-rose-500/20",
            dot: "bg-rose-400",
            gradient: "from-rose-400/50",
            ring: "ring-rose-500/50",
            borderFocus: "border-rose-500/30"
        },
        sections: [
            {
                id: "mob-1",
                title: "1. Native Development",
                description: "The pure performance path.",
                topics: [
                    "Android: Kotlin, Jetpack Compose",
                    "iOS: Swift, SwiftUI"
                ],
                resources: [
                    { name: "Kotlin for Android", type: "Official", link: "https://developer.android.com/kotlin" },
                    { name: "Swift Developer", type: "Official", link: "https://developer.apple.com/swift/" }
                ]
            },
            {
                id: "mob-2",
                title: "2. Cross-Platform",
                description: "Write once, run everywhere.",
                topics: [
                    "Flutter (Dart)",
                    "React Native (JavaScript/TypeScript)"
                ],
                resources: [
                    { name: "Flutter Dev", type: "Official", link: "https://flutter.dev/" },
                    { name: "React Native", type: "Official", link: "https://reactnative.dev/" }
                ]
            }
        ]
    },
    {
        id: "game-dev",
        title: "Game Development",
        role: "Game Developer",
        level: "Intermediate → Expert",
        description: "Harder than it looks. Mathematical and creative.",
        icon: "Gamepad2",
        color: "from-purple-600 to-indigo-600",
        shadowColor: "shadow-purple-600/10",
        theme: {
            text: "text-purple-400",
            bg: "bg-purple-500/10",
            border: "border-purple-500/20",
            dot: "bg-purple-400",
            gradient: "from-purple-400/50",
            ring: "ring-purple-500/50",
            borderFocus: "border-purple-500/30"
        },
        sections: [
            {
                id: "gd-1",
                title: "1. The Engines",
                description: "Where worlds are built.",
                topics: [
                    "Unity: C# scripting, Physics, Prefabs",
                    "Unreal Engine: C++, Blueprints (Visual Scripting)",
                    "Game Loops & Physics Engines"
                ],
                resources: [
                    { name: "Unity Learn", type: "Official", link: "https://learn.unity.com/" },
                    { name: "Unreal Online Learning", type: "Official", link: "https://dev.epicgames.com/community/learning" }
                ]
            }
        ]
    },
    {
        id: "qa-testing",
        title: "QA / Software Testing",
        role: "QA Engineer",
        level: "Beginner → Intermediate",
        description: "Software without tests is a rumor. Quietly essential.",
        icon: "CheckCircle2",
        color: "from-teal-500 to-green-500",
        shadowColor: "shadow-teal-500/10",
        theme: {
            text: "text-teal-400",
            bg: "bg-teal-500/10",
            border: "border-teal-500/20",
            dot: "bg-teal-400",
            gradient: "from-teal-400/50",
            ring: "ring-teal-500/50",
            borderFocus: "border-teal-500/30"
        },
        sections: [
            {
                id: "qa-1",
                title: "1. Testing Fundamentals",
                description: "Ensuring quality.",
                topics: [
                    "Manual vs Automation Testing",
                    "Selenium (Web Driver)",
                    "Cypress (Modern Web Testing)",
                    "Performance Testing"
                ],
                resources: [
                    { name: "Selenium Dev", type: "Official", link: "https://www.selenium.dev/" },
                    { name: "Cypress.io", type: "Official", link: "https://www.cypress.io/" }
                ]
            }
        ]
    },
    {
        id: "ui-ux",
        title: "UI / UX Design",
        role: "Product Designer",
        level: "Beginner → Pro",
        description: "Design is not just colors. It's decisions.",
        icon: "Palette",
        color: "from-pink-500 to-rose-400",
        shadowColor: "shadow-pink-500/10",
        theme: {
            text: "text-pink-400",
            bg: "bg-pink-500/10",
            border: "border-pink-500/20",
            dot: "bg-pink-400",
            gradient: "from-pink-400/50",
            ring: "ring-pink-500/50",
            borderFocus: "border-pink-500/30"
        },
        sections: [
            {
                id: "ui-1",
                title: "1. Design Tools & Principles",
                description: "Creating usable interfaces.",
                topics: [
                    "Figma Mastery",
                    "User Research & Wireframing",
                    "Accessibility (WCAG)",
                    "Design Systems"
                ],
                resources: [
                    { name: "Figma", type: "Tool", link: "https://www.figma.com/" },
                    { name: "Nielsen Norman Group", type: "Research", link: "https://www.nngroup.com/" }
                ]
            }
        ]
    },
    {
        id: "product-mgmt",
        title: "Product Management",
        role: "Product Manager",
        level: "Tech-Adjacent",
        description: "For people who like decisions more than syntax.",
        icon: "Briefcase",
        color: "from-slate-500 to-zinc-500",
        shadowColor: "shadow-slate-500/10",
        theme: {
            text: "text-slate-200",
            bg: "bg-slate-500/10",
            border: "border-slate-500/20",
            dot: "bg-slate-400",
            gradient: "from-slate-500/50",
            ring: "ring-slate-500/50",
            borderFocus: "border-slate-500/30"
        },
        sections: [
            {
                id: "pm-1",
                title: "1. Product Fundamentals",
                description: "From idea to launch.",
                topics: [
                    "Requirements Gathering",
                    "Roadmapping & Prioritization",
                    "Stakeholder Communication",
                    "Agile & Scrum Methodologies"
                ],
                resources: [
                    { name: "Atlassian Agile Guide", type: "Guide", link: "https://www.atlassian.com/agile" }
                ]
            }
        ]
    }
];
