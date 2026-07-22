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
        institution: "Nehru Institute of Technology",
        university: "Anna University",
        duration: "2022 - 2026",
        cgpa: "8.5 CGPA",
    },
    {
        degree: "Higher Secondary Certificate (HSC) - Computer Science",
        institution: "Amrita Vidyalayam",
        duration: "2022 - 2024",
        percentage: "84%",
    },
    {
        degree: "Secondary School Leaving Certificate (SSLC)",
        institution: "Amrita Vidyalayam",
        duration: "2022",
        percentage: "83%",
    },
];
