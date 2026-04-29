# SaaS Enterprise Landing Page (Accredian-Inspired)

A production-grade SaaS landing page built using Next.js (App Router), Tailwind CSS, and TypeScript. This project focuses on clean UI/UX, reusable component architecture, and scalable frontend practices inspired by modern enterprise platforms.

---

## Overview

This project recreates a modern enterprise landing page with emphasis on:
- Responsive design (mobile-first approach)
- Component reusability and modular architecture
- Clean layout, spacing system, and typography hierarchy
- Real-world frontend engineering practices

---

## Tech Stack

- Next.js (App Router)
- React (Functional Components + Hooks)
- Tailwind CSS
- TypeScript

---

## Features

- Fully responsive UI (mobile, tablet, desktop)
- Sticky navigation with smooth scrolling
- Reusable components (Button, Card, SectionWrapper)
- Structured sections:
  - Hero
  - Features
  - How It Works
  - Testimonials
  - CTA
  - Footer
- Lead capture form with validation and user feedback
- Clean and scalable folder structure

---

## Project Structure

/app  
 ├── components  
 ├── sections  
 ├── constants  
 ├── hooks  
 ├── utils  
 ├── layout.tsx  
 └── page.tsx  

---

## Setup Instructions

1. Clone the repository  
2. Install dependencies  
   npm install  

3. Run the development server  
   npm run dev  

4. Open in browser  
   http://localhost:3000  

---

## Approach & Decisions

- Built using a modular component-based architecture for scalability  
- Maintained a consistent design system for spacing, layout, and typography  
- Prioritized clarity, maintainability, and clean UI over pixel-perfect cloning  
- Ensured separation of concerns using components, sections, and constants  

---

## AI Usage

- AI was used for initial scaffolding, layout planning, and generating base component structures  
- Manual improvements were made in:
  - UI spacing and alignment  
  - Component reusability and breakdown  
  - Responsiveness and layout refinement  
  - Form validation and user experience  

---

## Future Improvements

- Backend integration with database (MongoDB/PostgreSQL)  
- Authentication and user session management  
- Analytics and tracking integration  
- Accessibility improvements (ARIA roles, keyboard navigation)  
- Performance optimization and lazy loading  

---

## Deployment

The project is optimized for deployment on Vercel.  
Ensure environment setup is correct and run:

npm run build  

Then deploy using Vercel CLI or GitHub integration.

Deployed on Vercel : https://accredian-clone-rlwlm5syt-shreya05-js-projects.vercel.app/
