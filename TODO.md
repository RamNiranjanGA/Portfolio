TODO – Developer Portfolio Website
PHASE 0: Planning & Ground Rules

Goal: Prevent rework and scope creep

 Freeze portfolio scope (MVP only)

 Decide stack: React + TypeScript (frontend only for MVP)

 Decide hosting: Vercel / Netlify

 Create content checklist (projects, skills, resume PDF)

 Create GitHub repo name: developer-portfolio

PHASE 1: Project Setup

Goal: Clean, production-ready foundation

Repo & Tooling

 Create GitHub repository

 Initialize React + TypeScript project

 Set up folder structure:

src/
 ├─ components/
 ├─ sections/
 ├─ pages/
 ├─ assets/
 ├─ data/
 └─ styles/


 Configure ESLint + Prettier

 Add .gitignore

 Create README with project overview

Basic App Setup

 Create base App.tsx

 Add global styles

 Set responsive layout wrapper

 Add basic navigation shell

PHASE 2: Data & Content Layer

Goal: Separate content from UI

 Create data/profile.ts

Name

Role

Summary

Contact links

 Create data/skills.ts

 Create data/projects.ts

 Create data/education.ts

 Create data/learning.ts

Rule: No hardcoded text inside components

PHASE 3: Core Sections (Pages)

Goal: Implement all portfolio sections

Home / Hero Section

 Create HeroSection.tsx

 Display name, role, tagline

 Add CTA buttons:

View Projects

Download Resume

 Add social links (GitHub, LinkedIn)

About Section

 Create AboutSection.tsx

 Render summary from data file

 Add current learning focus

 Keep content concise (2 paragraphs max)

Skills Section

 Create SkillsSection.tsx

 Render grouped skills

 Avoid progress bars

 Ensure mobile-friendly layout

Projects Section (MOST IMPORTANT)

 Create ProjectsSection.tsx

 Create ProjectCard.tsx

 Display:

Title

Description

Tech stack

 Add links:

GitHub

Live demo

 Ensure project cards are reusable

 Add placeholder projects initially

Education Section

 Create EducationSection.tsx

 Display degree, institution, CGPA

 Display school education briefly

Learning & Certifications Section

 Create LearningSection.tsx

 List:

Workshops

Paper presentation

Certifications

 Keep content minimal

Contact Section

 Create ContactSection.tsx

 Display email, GitHub, LinkedIn

 Optional: static contact form (no backend)

PHASE 4: Reusable Components

Goal: Clean and scalable UI

 Navbar component

 Footer component

 Button component

 Section wrapper component

 External link component

PHASE 5: Resume Integration

Goal: Replace traditional resume usage

 Prepare final resume PDF

 Store resume in /assets

 Add download button

 Verify file opens correctly

PHASE 6: Responsiveness & UX

Goal: Recruiter-friendly experience

 Mobile layout adjustments

 Tablet layout testing

 Desktop spacing refinement

 Smooth scrolling between sections

 Keyboard navigation check

PHASE 7: Quality Check

Goal: Professional polish

 Remove console logs

 Fix ESLint warnings

 Check broken links

 Verify GitHub links

 Verify demo links

 Proofread content

PHASE 8: Deployment

Goal: Public & shareable

 Choose hosting platform

 Connect GitHub repo

 Configure build settings

 Deploy site

 Test live site on multiple devices

 Add deployed URL to README

PHASE 9: Post-Launch Enhancements (Optional)

Goal: Incremental upgrades

 Dark mode

 Project filtering by tech

 Animations (subtle only)

 Blog / Notes section

 Backend for contact form

 Analytics integration

Milestone Summary
Milestone	Outcome
Phase 1–2	Project foundation
Phase 3	Full content implemented
Phase 4–6	Clean UI & UX
Phase 7	Production-ready
Phase 8	Live portfolio