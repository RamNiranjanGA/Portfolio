export interface Experience {
    role: string;
    company: string;
    location: string;
    duration: string;
    description: string;
    bulletPoints: string[];
}

export const experiences: Experience[] = [
    {
        role: "Front-End Developer - Intern",
        company: "Tuskmelon",
        location: "Chennai, India",
        duration: "Dec 2025",
        description: "Worked as a Front-End Developer Intern, where I developed responsive web applications including dashboards and user login interfaces. Contributed to the development of a financial website that showcased the company's achievements and implemented essential navigation features.",
        bulletPoints: [
            "Developed responsive web applications including admin dashboards and secure user login interfaces",
            "Contributed to building a financial application highlighting corporate achievements and nav features",
            "Gained hands-on experience with React.js, React.ts, Express.js, PHP, and AJAX to build real-time web tools",
            "Acquired practical exposure to modern web development practices and real-world project deployments"
        ]
    }
];
