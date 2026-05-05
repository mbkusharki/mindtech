# MINDTECH Limited - Corporate Website

Welcome to the official repository for the **MINDTECH Limited** corporate website. This platform is designed to provide a premium, intelligence-driven web presence, highlighting our expertise in AI Solutions, Software Development, Data Analytics, Cybersecurity, and Professional Training.

## 🌐 Live Site
The website is automatically deployed via GitHub Actions and hosted on GitHub Pages.
👉 **[View Live Website](https://mbkusharki.github.io/mindtech/)**

## 🚀 Tech Stack
This project is built with modern, highly performant web technologies:
- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** CSS Modules with a custom dark-first design system
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)

## 🛠️ Project Structure
- `src/app/` - Contains the main Next.js routes (`/`, `/about`, `/services`, `/insights`, `/contact`).
- `src/components/` - Reusable UI components (`Navbar.tsx`, `Footer.tsx`, `ServiceCard.tsx`).
- `public/` - Static assets, including the vector logo (`logo.svg`).
- `.github/workflows/` - CI/CD pipeline for automated deployment to GitHub Pages.

## 💻 Local Development

To run this project locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mbkusharki/mindtech.git
   cd mindtech
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **View the site:**
   Open your browser and navigate to [http://localhost:3000/mindtech](http://localhost:3000/mindtech)
   *(Note: The `/mindtech` base path is required locally to mirror the GitHub Pages production path).*

## 🔄 Deployment
This project is configured for seamless deployment to GitHub Pages. Whenever code is pushed to the `main` branch, a GitHub Action automatically builds the static site and deploys it.

Configuration details can be found in `next.config.ts` (static export enabled) and `.github/workflows/nextjs.yml`.

---
*Built with precision for MINDTECH Limited.*
