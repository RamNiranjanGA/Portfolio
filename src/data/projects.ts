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
        id: "smart-attendance",
        title: "Smart Academic Attendance Monitoring System",
        problem: "Managing student schedules, exam schedules, manual attendance logs, and faculty compliance reports is error-prone, labor-intensive, and susceptible to proxy attendance.",
        solution: "A comprehensive institution management platform that automates attendance tracking via geofenced QR codes and OCR-based calendar extraction, offering dedicated role-based dashboards for admins, HODs, faculty, and students.",
        techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Tailwind CSS", "Tesseract.js", "Node-Cron", "Recharts"],
        features: [
            "Location-geofenced QR attendance with Haversine verification to prevent proxies",
            "Role-based secure dashboards (Admin, HOD, Faculty, Advisor, Student)",
            "Automated academic calendar OCR parser using Tesseract.js",
            "Automated class sessions generation, analytics charts, and approvals"
        ],
        githubUrl: "https://github.com/RamNiranjan-git-01",
    },
    {
        id: "qr-food-ordering",
        title: "QR-Based Food Ordering & Table Management System",
        problem: "Traditional restaurant operations suffer from slow order cycles, communication gaps between cashiers, waiters, and kitchen staff, and rigid billing methods.",
        solution: "A real-time restaurant management solution featuring QR scanning for instant menus, Server-Sent Events (SSE) kitchen sync, split-billing algorithms, and cross-platform companion apps.",
        techStack: ["React.js", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Prisma ORM", "Supabase", "Tailwind CSS", "Server-Sent Events (SSE)", "Expo", "Capacitor"],
        features: [
            "Scan table-specific QR codes to browse live menu, place orders, and track status",
            "Real-time kitchen and dining room synchronization using Server-Sent Events",
            "Secure multi-role authentication with TOTP and Google Sign-In options",
            "Dashboards for splitting/merging bills, menu management, and PDF invoice outputs",
            "Mobile operations extended using Expo and Capacitor for waiter POS devices"
        ],
        githubUrl: "https://github.com/RamNiranjan-git-01",
    },
    {
        id: "smart-civic-reporting",
        title: "Smart Civic Reporting System",
        problem: "Resolving civic issues in rural areas is hindered by lack of smartphones, smartphone accessibility, and efficient departmental routing.",
        solution: "Engineered a scalable civic issue resolution platform that streamlined complaint registration via WhatsApp, IVR, and SMS, enabling real-time geo-location capture, automated departmental routing, worker task reassignment, and live resolution tracking dashboards.",
        techStack: ["HTML", "CSS", "JavaScript", "OpenStreetMap API", "Geolocation API"],
        features: [
            "Streamlined complaint registration via WhatsApp, IVR, and SMS",
            "Real-time geo-location capture, automated routing, and worker task reassignment",
            "Regional language IVR flows and administrative location mapping for rural users",
            "Live resolution tracking dashboards and community helper badge rewards"
        ],
        githubUrl: "https://github.com/RamNiranjanGA/Smart-Civic",
    },
];
