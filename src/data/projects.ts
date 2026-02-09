export interface Project {
    id: string;
    title: string;
    problem: string;
    solution: string;
    techStack: string[];
    features: string[];
    githubUrl: string;
    liveDemoUrl?: string;
}

export const projects: Project[] = [
    {
        id: "mood-spot",
        title: "Mood Spot",
        problem: "Mental well-being tracking can be inconsistent and difficult to maintain without an engaging, accessible tool.",
        solution: "Mood Spot helps users track their mood and provides personalized recommendations for improving their mental well-being through an intuitive interface.",
        techStack: ["React", "TypeScript", "Chart.js", "Tailwind CSS", "Node.js", "Express", "OpenStreetMaps"],
        features: [
            "Interactive charts and graphs",
            "Responsive design for all devices",
            "Real-time data updates",
            "Customizable widgets",
        ],
        githubUrl: "https://github.com/RamNiranjanGA/MoodSpot",
        liveDemoUrl: "https://lnkd.in/gaMci8pz",
    },
    {
        id: "bloging-system",
        title: "Blogging System",
        problem: "Creating and managing content often requires complex CMS platforms that are overkill for simple blogging needs.",
        solution: "A lightweight, template-based blogging platform that allows users to easily create and manage posts.",
        techStack: ["Node.js", "Express", "EJS", "CSS", "JavaScript"],
        features: [
            "Server-side rendering with EJS",
            "Clean and responsive UI",
            "Post creation and management",
            "Efficient content delivery",
        ],
        githubUrl: "https://github.com/RamNiranjanGA/BlogingSystem",
        liveDemoUrl: "https://lnkd.in/g_sC_Wj8",
    },
    {
        id: "my-react",
        title: "My-React Template",
        problem: "Setting up a modern React environment with optimal performance settings and linting can be time-consuming.",
        solution: "A streamlined React + Vite template pre-configured with HMR, ESLint, and performance optimizations.",
        techStack: ["React", "Vite", "JavaScript", "TypeScript", "CSS"],
        features: [
            "Fast Refresh (HMR)",
            "Optimized build setup",
            "Pre-configured ESLint rules",
            "Customizable project structure",
        ],
        githubUrl: "https://github.com/RamNiranjanGA/My-React",
    },
];
