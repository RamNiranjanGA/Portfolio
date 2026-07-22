export interface SkillCategory {
    category: string;
    skills: string[];
}

export const skills: SkillCategory[] = [
    {
        category: "Programming Languages",
        skills: ["C", "Java", "Python"],
    },
    {
        category: "Frontend Development",
        skills: ["HTML/CSS", "React", "TypeScript", "React JavaScript", "TailWind", "BootStrap"],
    },
    {
        category: "Backend Development",
        skills: ["Node.js", "Express.js", "MongoDB", "Supabase"],
    },
    {
        category: "Tools & IDES",
        skills: ["WindSurf", "VS Code", "Antigravity IDE", "Cursor", "Figma", "Claude"],
    },
];
