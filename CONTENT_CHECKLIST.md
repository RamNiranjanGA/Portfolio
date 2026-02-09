# Content Customization Checklist

This checklist helps you replace all placeholder content with your actual information.

## 📧 Personal Information

### File: `src/data/profile.ts`

- [ ] Update `email` with your actual email address
- [ ] Update `github` URL with your GitHub profile
- [ ] Update `linkedin` URL with your LinkedIn profile
- [ ] Review and customize `tagline` if needed

## 💼 Projects

### File: `src/data/projects.ts`

- [ ] Replace 3 example projects with your real projects
- [ ] Update all `githubUrl` links
- [ ] Update all `liveDemoUrl` links (or set to undefined if no demo)
- [ ] Write accurate problem statements for each project
- [ ] Write clear solution descriptions
- [ ] List actual tech stack used
- [ ] Document key features for each project

## 🎓 Education

### File: `src/data/education.ts`

- [ ] Update college name
- [ ] Update university name
- [ ] Update actual CGPA
- [ ] Update higher secondary school name and percentage
- [ ] Update secondary school name and percentage
- [ ] Verify graduation years

## 🏆 Learning & Certifications

### File: `src/data/learning.ts`

- [ ] Replace example workshops with your actual workshops
- [ ] Update organization names
- [ ] Update dates
- [ ] Add your actual certifications
- [ ] Remove any items that don't apply

## 📄 Resume

### File: `public/resume.pdf`

- [ ] Create a professional resume PDF
- [ ] Name it exactly `resume.pdf`
- [ ] Place in the `/public` folder
- [ ] Test the download button works

## ✅ Skills (Optional)

### File: `src/data/skills.ts`

- [ ] Review skills list and add any missing technologies
- [ ] Remove skills you're not comfortable listing
- [ ] Verify categories are accurate

## 🔗 Link Verification

Before deploying, verify all links work:

- [ ] GitHub profile link (Navbar and Footer)
- [ ] LinkedIn profile link (Navbar and Footer)
- [ ] Email link (Contact section)
- [ ] All project GitHub links
- [ ] All project live demo links
- [ ] Resume PDF download link

## 🚀 Pre-Deployment

- [ ] Run `npm run build` to test production build
- [ ] Check for any console errors in browser
- [ ] Test on mobile device or browser dev tools
- [ ] Proofread all text content
- [ ] Ensure no placeholder text remains

---

**Tip**: Search for "yourusername", "example.com", and "Your" (capital Y) in the codebase to find remaining placeholders.
