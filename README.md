# 🌌 Modern Midnight Portfolio

A premium, agency-grade personal portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. Designed with high-contrast kinetics, smooth physics-based scrolling, and fluid typography.

## 🚀 Live Demo
Check out the live website here: **[ddhaval-portfolio.vercel.app](https://ddhaval-portfolio.vercel.app/)**

---

## 🛠️ Tech Stack & Architecture

- **Framework:** Next.js (React 19, App Router)
- **Styling:** Tailwind CSS v4 (Custom dark-mode / light-mode glassmorphic theme)
- **Animations:** Framer Motion (Cubic-bezier physics-based motion transitions)
- **Smooth Scroll:** React Lenis (Smooth inertial page scrolling)
- **Typography:** Inter (Google Fonts via Next.js Font Optimization)
- **Icons:** Lucide React & React Icons
- **Forms:** Web3Forms API (Secure form processing via Next.js Environment Variables)

---

## ✨ Features & Polish

### 1. Kinetic Typography (Scroll-Triggered Text Reveal)
Key headings and introductory bios utilize a custom-engineered `TextReveal` component. Text is broken down word-by-word and slides up behind an invisible mask as the user scrolls, simulating an elegant editorial presentation.

### 2. Spring-Interpolated Follower Cursor
A custom cursor provides interactive feedback. A central dot matches absolute mouse coordinates, while an outer glowing boundary trails behind using high-stiffness spring mechanics (`stiffness: 150`, `damping: 15`).

### 3. Dynamic Parallax Image Projection
Images react to viewport scroll progress using viewport relative transforms. Portrait images (such as profile photos) dynamically scale and boundary-shift to prevent head/hair clipping on various devices.

### 4. Interactive Magnetic Elements
Primary call-to-action buttons leverage magnetic hover tracking, translating toward the cursor coordinates when within trigger boundaries to feel tactile.

### 5. Connected Work & Education Timeline
An animated vertical timeline traces personal achievements, populated dynamically from a model-driven configuration.

---

## 🔒 Security & Environment Configuration
Sensitive API keys (like the Web3Forms token) are securely extracted from the build and client code. The project reads variables at runtime using Next-safe prefixes:
- Private variables are saved in a local `.env.local` file (blocked from GitHub via `.gitignore`).
- Production values are configured securely within Vercel's Dashboard Environment Variables.

---

## 💻 Local Setup & Installation

To run this project locally:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ddhaval2005/my-portfolio.git
   cd my-portfolio
   ```

2. **Install dependencies (with legacy peer dependency support):**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Set up local environment variables:**
   Create a `.env.local` file in the root folder:
   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_key_here
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.
