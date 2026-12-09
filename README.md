# Srinivasa Portfolio Web

A modern, high-performance developer portfolio website for **Kumbha Srinivasa Rao**, built with Next.js App Router, React 19, TypeScript, Framer Motion, and Tailwind CSS v4.

- **GitHub Repository**: [https://github.com/Srinivasrao422/srinivasa-portfolio](https://github.com/Srinivasrao422/srinivasa-portfolio)
- **Live Production URL**: [https://srinivasa-portfolio.vercel.app](https://srinivasa-portfolio.vercel.app)

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/)

---

## ✨ Features & Pages

- **Home (`/`)**: Hero section, skills overview, featured projects, and quick contact action.
- **About (`/about`)**: Personal background, education, and career aspirations.
- **Projects (`/projects`)**: Full catalog with category filtering (*Full Stack, Android, Machine Learning, Python Applications*).
- **Project Details (`/projects/[id]`)**: Dedicated static/SSG pages for all 8 featured projects with tech stack, feature lists, status, and limitations.
- **Experience (`/experience`)**: Timeline of internships, coursework, and skill development programs.
- **Education (`/education`)**: B.Tech CSE, Intermediate, and SSC academic details.
- **Certifications (`/certifications`)**: List of verified NPTEL and Skill Wallet certifications.
- **Resume (`/resume`)**: Interactive page featuring inline PDF preview and direct download of `Kumbha_Srinivasa_Rao_Resume.pdf`.
- **Contact (`/contact`)**: Email, phone, location, GitHub, and LinkedIn contact affordances.
- **SEO & Metadata**: Dynamic OpenGraph tags, sitemap (`/sitemap.xml`), and robots configuration (`/robots.txt`).

---

## 🚀 Local Development Setup

### Prerequisites
- Node.js 20.x or higher
- npm 10.x or higher

### Installation & Server
```bash
# Clone the repository
git clone https://github.com/Srinivasrao422/srinivasa-portfolio.git
cd srinivasa-portfolio

# Install clean dependencies
npm ci

# Start local development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚙️ Environment Variables

Copy `.env.example` to `.env.local` for local environment configuration:

```env
NEXT_PUBLIC_SITE_URL=https://srinivasa-portfolio.vercel.app
```

---

## 🧪 Verification & Production Build

```bash
# Typecheck TypeScript files
npx tsc --noEmit

# Run ESLint validation
npm run lint

# Create production build
npm run build
```

---

## 🌐 Production Deployment (Vercel)

1. **Connect GitHub Repository**: Link `Srinivasrao422/srinivasa-portfolio` to Vercel.
2. **Framework Preset**: Next.js
3. **Build Command**: `npm run build`
4. **Install Command**: `npm ci`
5. **Environment Variable**: Set `NEXT_PUBLIC_SITE_URL` to `https://srinivasa-portfolio.vercel.app`.
6. **Automatic Deployments**: Any push to the `main` branch automatically triggers a fresh production build and deployment on Vercel.
