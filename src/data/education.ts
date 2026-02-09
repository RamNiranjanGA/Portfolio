export interface Education {
    degree: string;
    institution: string;
    university?: string;
    duration: string;
    cgpa?: string;
    percentage?: string;
}

export const education: Education[] = [
    {
        degree: "B.Tech in Information Technology",
        institution: "Your College Name",
        university: "Your University Name",
        duration: "2021 - 2025",
        cgpa: "8.5/10",
    },
    {
        degree: "Higher Secondary (XII)",
        institution: "Your School Name",
        duration: "2020 - 2021",
        percentage: "85%",
    },
    {
        degree: "Secondary (X)",
        institution: "Your School Name",
        duration: "2018 - 2019",
        percentage: "90%",
    },
];
