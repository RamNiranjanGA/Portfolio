export interface SkillCategory {
    category: string;
    skills: string[];
}

export const skills: SkillCategory[] = [
    {
        category: "Frontend",
        skills: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
        category: "Backend",
        skills: ["Node.js", "Express"],
    },
    {
        category: "Programming",
        skills: ["Java", "Python", "C"],
    },
    {
        category: "Database",
        skills: ["SQL"],
    },
    {
        category: "Tools",
        skills: ["Git", "GitHub", "VS Code"],
    },
];
