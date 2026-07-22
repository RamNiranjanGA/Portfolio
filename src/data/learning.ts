export interface LearningItem {
    type: "certification" | "achievement";
    title: string;
    organization?: string;
    date?: string;
    description?: string;
}

export const learningItems: LearningItem[] = [
    {
        type: "certification",
        title: "HTML and CSS in Depth",
        organization: "Coursera",
        description: "Comprehensive curriculum covering responsive UI design, grid systems, modern CSS modules, transitions, and animations."
    },
    {
        type: "certification",
        title: "Introduction to HTML5",
        organization: "Coursera",
        description: "Foundational web standards, DOM structures, page semantic indexing, accessibility patterns, and document layouts."
    },
    {
        type: "certification",
        title: "Prompt Engineering",
        organization: "Coursera",
        description: "Advanced prompt design methodologies, zero-shot and few-shot inference patterns, LLM orchestration techniques, and system behaviors."
    },
    {
        type: "certification",
        title: "Introduction to Database",
        organization: "Infosys SpringBoard",
        description: "Relational database concepts, database modeling, schema designs, SQL queries, transaction management, and normalization rules."
    },
    {
        type: "achievement",
        title: "Solved 70+ Problems on LeetCode",
        organization: "LeetCode",
        description: "Successfully solved over 70 complex algorithmic problems on data structures, dynamic programming, searches, and sorting algorithms."
    }
];
