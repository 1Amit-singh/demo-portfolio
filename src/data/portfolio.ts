export const portfolioData = {
    personalInfo: {
        name: "Amit Singh",
        title: "Full Stack Developer",
        email: "amit.singh@example.com",
        location: "San Francisco, CA",
        bio: "Passionate Full Stack Developer with experience building scalable web applications. I specialize in the MERN stack and have a keen eye for UI/UX design. Always eager to learn new technologies and solve complex problems.",
        socials: {
            github: "https://github.com",
            linkedin: "https://linkedin.com",
            twitter: "https://twitter.com",
        },
    },
    skills: [
        { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Redux", "HTML5/CSS3"] },
        { category: "Backend", items: ["Node.js", "Express", "MongoDB", "PostgreSQL", "REST APIs", "GraphQL"] },
        { category: "Tools & DevOps", items: ["Git", "Docker", "AWS", "CI/CD", "Jest", "Figma"] },
    ],
    experience: [
        {
            id: 1,
            role: "Full Stack Developer",
            company: "TechSolutions Inc.",
            period: "2024 - Present",
            description: "Developing and maintaining enterprise-level web applications. Collaborating with cross-functional teams to deliver high-quality software solutions.",
            achievements: [
                "Implemented a new dashboard feature that improved user engagement by 20%.",
                "Optimized API response times by 30% through database indexing and caching strategies.",
                "Mentored junior developers and conducted code reviews.",
            ],
        },
        {
            id: 2,
            role: "Junior Web Developer",
            company: "Creative Agency",
            period: "2023 - 2024",
            description: "Worked on various client projects ranging from e-commerce sites to portfolio websites.",
            achievements: [
                "Built responsive and accessible user interfaces using React and Tailwind CSS.",
                "Integrated third-party APIs for payment processing and social media authentication.",
                "Participated in agile development cycles and daily stand-ups.",
            ],
        },
    ],
    projects: [
        {
            id: 1,
            title: "E-Commerce Platform",
            description: "A full-featured e-commerce application with product listing, cart functionality, and secure checkout.",
            techStack: ["React", "Node.js", "MongoDB", "Stripe"],
            demoUrl: "#",
            repoUrl: "#",
            image: "https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        },
        {
            id: 2,
            title: "Task Management App",
            description: "A collaborative task management tool with real-time updates and drag-and-drop interface.",
            techStack: ["Next.js", "Firebase", "Tailwind CSS"],
            demoUrl: "#",
            repoUrl: "#",
            image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        },
        {
            id: 3,
            title: "Weather Dashboard",
            description: "A weather forecasting app that provides detailed weather data and visualizations.",
            techStack: ["React", "OpenWeatherMap API", "Chart.js"],
            demoUrl: "#",
            repoUrl: "#",
            image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        },
    ],
    education: [
        {
            id: 1,
            degree: "B.S. in Computer Science",
            institution: "University of Technology",
            period: "2019 - 2023",
        },
    ],
};
