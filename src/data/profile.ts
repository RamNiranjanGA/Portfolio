export interface Profile {
    name: string;
    role: string;
    tagline: string;
    email: string;
    github: string;
    linkedin: string;
    phone?: string;
    location?: string;
    dob?: string;
    objective?: string;
}

export const profile: Profile = {
    name: "Ram Niranjan",
    role: "Full Stack Developer | IT Undergraduate",
    tagline: "I build modern, functional, and user-centric web applications. And also build AI models",
    email: "ramniranjanga@gmail.com",
    github: "https://github.com/RamNiranjan-git-01",
    linkedin: "https://www.linkedin.com/in/ram-niranjan-g-a-b48302332/",
    phone: "+91 9751042727",
    location: "Coimbatore, Tamil Nadu, India",
    dob: "22-11-2006",
    objective: "An Undergraduate with a specialization in Information Technology, aiming to begin a career where I can apply my interpersonal, communication, and technical skills. Eager to learn under a team for creating various projects and grow my coding skills and knowledge.",
};
