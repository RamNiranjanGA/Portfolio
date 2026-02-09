export interface LearningItem {
    type: "workshop" | "certification" | "paper";
    title: string;
    organization?: string;
    date?: string;
    description?: string;
}

export const learningItems: LearningItem[] = [
    {
        type: "workshop",
        title: "AI and Machine Learning Workshop",
        organization: "Your Organization",
        date: "2024",
        description: "Hands-on workshop on AI fundamentals and ML algorithms",
    },
    {
        type: "workshop",
        title: "Chatbot Development Workshop",
        organization: "Your Organization",
        date: "2023",
        description: "Building conversational AI chatbots using NLP",
    },
    {
        type: "paper",
        title: "Paper Presentation on Sustainability",
        organization: "Conference Name",
        date: "2023",
        description: "Presented research on sustainable technology solutions",
    },
    {
        type: "certification",
        title: "Advanced Typing Certification",
        organization: "Certification Body",
        date: "2022",
    },
];
