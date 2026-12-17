# ARPCODE — Terminal AI Coding Assistant

> **Plan, build, and refactor code without leaving the command line.**  
> An open-source, local-first terminal AI coding assistant with multi-provider LLM support, rich TUI overlays, and interactive planning workflows.

---

## ⚡ Overview

**ARPCODE** is an open-source terminal AI coding agent built for developers who live in the terminal. It features a rich component-based TUI built with React 18 & Ink 5, robust local-first state, multi-provider model switching (OpenRouter, Ollama, Groq, Gemini), and built-in file & shell capabilities.

This repository (`ARP-Landing-page`) contains the official high-performance web landing page and interactive documentation application for **ARPCODE**, built with **TanStack Start**, **TanStack Router**, **React 19**, **Vite 8**, and **Tailwind CSS v4**.

---

## ✨ Features

- 🖥️ **Rich TUI**: Keyboard-driven interactive overlays, command palette, and real-time streaming output.
- 🎯 **3 Core Workflows**: Free-form **Chat Mode**, structured **Plan Mode**, and step-by-step **Build Mode**.
- 🛠️ **6 Built-in Tools**: `read_file`, `write_file`, `edit_file`, `search_files`, `list_dir`, `run_command` with path-safety boundaries.
- ⚡ **Multi-Provider Support**: Seamlessly switch between **OpenRouter**, **Ollama** (100% offline & local), **Groq**, and **Google Gemini**.
- 🧠 **Project Awareness**: Runs `/init` to generate repository context in `AGENTS.md`.
- 💾 **Persistent Sessions**: Multi-session management saved locally via `lowdb`, with export-to-markdown support.

---

## 🚀 Tech Stack (Landing Page & Docs)

- **Framework**: [TanStack Start](https://tanstack.com/router/latest/docs/framework/react/overview) (Server-Side Rendering)
- **Routing**: [TanStack Router](https://tanstack.com/router/latest)
- **UI & Components**: React 19, [Tailwind CSS v4](https://tailwindcss.com/), Radix UI, Lucide Icons, Motion (Framer Motion)
- **State & Data Fetching**: TanStack Query (React Query)
- **Build Tooling**: Vite 8, TypeScript 5, ESLint 9, Prettier

---

## 🛠️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v20.19+ (or v22.12+) or [Bun](https://bun.sh/)
- `npm` or `bun`

### Installation & Development

```bash
# Clone the repository
git clone https://github.com/ravitejam2007-code/ARP-Landing-page.git
cd ARP-Landing-page

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the landing page and documentation.

---

## 📜 Available Scripts

| Command             | Description                                                 |
| ------------------- | ----------------------------------------------------------- |
| `npm run dev`       | Starts the Vite development server with SSR support         |
| `npm run build`     | Builds client and SSR bundles for production deployment     |
| `npm run preview`   | Previews the production build locally                       |
| `npm run typecheck` | Runs TypeScript compiler type checking                      |
| `npm run lint`      | Runs ESLint to check for code quality and formatting issues |
| `npm run format`    | Formats all files across the repository with Prettier       |

---

## 📂 Project Structure

```
ARP-Landing-page/
├── api/                   # Vercel / serverless entry points
├── public/                # Static assets (favicon, icons, robots.txt)
├── src/
│   ├── components/        # React components (SiteHeader, SiteFooter, Terminal, Doc, UI)
│   ├── hooks/             # Custom React hooks (useIsMobile, etc.)
│   ├── lib/               # Utility functions (cn, SEO head builder)
│   ├── routes/            # TanStack Router file-based routes
│   │   ├── __root.tsx     # Root layout & meta tags
│   │   ├── index.tsx      # Main landing page
│   │   ├── docs.tsx       # Documentation sidebar layout
│   │   └── docs.*.tsx     # Docs pages (install, providers, commands, tools, config, security, faq, changelog)
│   ├── router.tsx         # Router configuration & QueryClient integration
│   └── server.ts          # TanStack Start SSR entry handler
├── eslint.config.js       # ESLint 9 configuration
├── tsconfig.json          # TypeScript compiler configuration
└── vite.config.ts         # Vite 8 & Tailwind CSS configuration
```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
