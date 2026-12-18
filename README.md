<div align="center">

# 💫 Qalvin UI

<p align="center"><em>Pustaka komponen UI open-source untuk React &amp; Next.js — salin kode komponen langsung ke proyek Anda lewat CLI.</em></p>

<p align="center">
  <strong>An open-source component library and design system for React & Next.js.</strong>
</p>

<p align="center">
  A curated collection of accessible, highly customizable UI components, rich animated shaders, and production-ready blocks crafted with <strong>React 19</strong>, <strong>Base UI</strong>, and <strong>Tailwind CSS v4</strong>. Copy the source into your app with the CLI and own the code.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@alvinahmad/qalvinui">
    <img src="https://img.shields.io/npm/v/@alvinahmad/qalvinui.svg?style=for-the-badge&color=2563eb&logo=npm" alt="npm version" />
  </a>
  <a href="https://www.npmjs.com/package/@alvinahmad/qalvinui">
    <img src="https://img.shields.io/npm/dw/@alvinahmad/qalvinui?style=for-the-badge&logo=npm&color=22c55e" alt="npm weekly downloads" />
  </a>
  <a href="https://www.npmjs.com/package/@alvinahmad/qalvinui">
    <img src="https://img.shields.io/npm/dt/@alvinahmad/qalvinui?style=for-the-badge&logo=npm&color=06b6d4" alt="npm total downloads" />
  </a>
  <a href="https://github.com/qalvinahmad/qalvinui/stargazers">
    <img src="https://img.shields.io/github/stars/qalvinahmad/qalvinui?style=for-the-badge&logo=github&color=eab308" alt="GitHub stars" />
  </a>
  <a href="https://github.com/qalvinahmad/qalvinui/pulls">
    <img src="https://img.shields.io/badge/PRs-Welcome-brightgreen.svg?style=for-the-badge&logo=git" alt="PRs Welcome" />
  </a>
  <a href="https://opensource.org/licenses/MIT">
    <img src="https://img.shields.io/badge/License-MIT-f59e0b.svg?style=for-the-badge" alt="License MIT" />
  </a>
</p>

<p align="center">
  <a href="https://nextjs.org/">
    <img src="https://img.shields.io/badge/Next.js-16.3-000000.svg?style=flat-square&logo=next.js" alt="Next.js" />
  </a>
  <a href="https://react.dev/">
    <img src="https://img.shields.io/badge/React-19.2-61DAFB.svg?style=flat-square&logo=react" alt="React 19" />
  </a>
  <a href="https://tailwindcss.com/">
    <img src="https://img.shields.io/badge/TailwindCSS-v4.0-38B2AC.svg?style=flat-square&logo=tailwind-css" alt="Tailwind CSS" />
  </a>
  <a href="https://base-ui.com/">
    <img src="https://img.shields.io/badge/Base_UI-1.7-6366f1.svg?style=flat-square" alt="Base UI" />
  </a>
  <a href="https://www.typescriptlang.org/">
    <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6.svg?style=flat-square&logo=typescript" alt="TypeScript" />
  </a>
</p>

<br />

**[🌐 Documentation & Showcase](https://qalvinui.vercel.app/)** · **[🧱 Explore Blocks](https://qalvinui.vercel.app/blocks)** · **[🧩 Browse Components](https://qalvinui.vercel.app/components)** · **[📊 Charts](https://qalvinui.vercel.app/charts)** · **[Report Bug](https://github.com/qalvinahmad/qalvinui/issues)**

</div>

---

## ⚡ Highlights

- **🧩 Built on Base UI**: Core primitives (dialog, menu, select, tabs, …) wrap `@base-ui/react`, which handles focus management and ARIA attributes.
- **🎨 Tailwind CSS v4 Native**: Uses `@theme` CSS variables, zero runtime CSS-in-JS, and dark mode via `next-themes`.
- **📦 Copy-into-your-repo CLI**: Add individual components, blocks or hooks with a single command — the CLI also pulls in the other Qalvin UI components a file imports and tells you which npm packages are missing.
- **🧱 Blocks**: Interactive checkout, dashboard, sidebar shell, chat, login and signup screens.
- **🔮 Canvas & WebGL Effects**: **Thinking Orb**, **Metal FX**, **Border Beam**, **Voice Glow**, **Img FX** (three.js) and **Liquid Gooey**.
- **🧊 3D scenes**: twelve `three-d-*` components that embed self-contained WebGL scene pages (CRT, glass button, holocard, warp field, …).
- **📊 Charts**: Chart wrapper built on Recharts, with Area, Bar, Line, Pie, Radar and Radial presets on the docs site.
- **🤖 MCP server**: `qalvinui-mcp` exposes the component catalog to AI coding tools over stdio.

---

## 🚀 Quick Start & CLI

The CLI ships inside the npm package [`@alvinahmad/qalvinui`](https://www.npmjs.com/package/@alvinahmad/qalvinui). Run it with `npx` — no global install needed:

```bash
# Create a components.json in your project (optional)
npx @alvinahmad/qalvinui init

# Add a component — files are copied into ./components/ui and ./lib/utils.ts
npx @alvinahmad/qalvinui add button
```

Or install it as a dev dependency and use the `qalvinui` binary:

```bash
npm install -D @alvinahmad/qalvinui
npx qalvinui add dialog
```

Components are written in TypeScript and import each other through the `@/` alias (`@/components/ui/button`, `@/lib/utils`, `@/hooks/...`), so your project needs a matching `paths` entry in `tsconfig.json` (the default in `create-next-app`) and Tailwind CSS v4.

### 1. Adding Blocks

```bash
# Animated interactive checkout flow (alias: checkout)
npx @alvinahmad/qalvinui add interactive-checkout

# Thinking Orb / Metal FX / Sticky Slides showcase blocks
npx @alvinahmad/qalvinui add thinking-orb-block
npx @alvinahmad/qalvinui add metal-fx-block
npx @alvinahmad/qalvinui add sticky-slides-block

# Dashboard, sidebar, chat and auth screens
npx @alvinahmad/qalvinui add dashboard-01
npx @alvinahmad/qalvinui add sidebar-07
npx @alvinahmad/qalvinui add chat-01
npx @alvinahmad/qalvinui add login-01
npx @alvinahmad/qalvinui add signup-01
```

### 2. Adding UI Components & Hooks

```bash
npx @alvinahmad/qalvinui add button
npx @alvinahmad/qalvinui add dropdown-menu
npx @alvinahmad/qalvinui add thinking-orb   # also copies the thinking-orb/ engine folder
npx @alvinahmad/qalvinui add use-media-query
npx @alvinahmad/qalvinui add --all          # everything
```

After each install the CLI prints an `npm install …` line for any npm packages the copied files import that are not yet in your `package.json`.

### 3. Custom Output Directory

```bash
npx @alvinahmad/qalvinui add button --dir src/components/ui --lib src/lib
```

`--dir` sets the output folder for component files and `--lib` the folder for `utils.ts` (defaults: `./components/<ui|blocks>` and `./lib`; hooks go to `./src/hooks` if a `src/` folder exists, else `./hooks`).

### 4. Other Commands

| Command | What it does |
| :--- | :--- |
| `list` | List every component, block and hook |
| `search <query>` | Search components by name |
| `update [component]` | Re-copy installed component(s) from the latest package source |
| `skills list` / `skills add <skill>` | Install a bundle of components for a pattern (`chat`, `auth-form`, `dashboard`, `ecommerce`, `creative-canvas`, `data-table`) |
| `export <component> --v0` | Export component code into `./v0-export` |
| `create <name>` | Scaffold a new empty component |
| `create-registry`, `add-to-registry`, `publish-registry`, `create-registry-item`, `validate-registry`, `validate-registry-item` | Build and validate a shadcn-style registry |
| `add --registry <url> <component>` | Install a component from a hosted registry |
| `mcp` | Start the MCP server (same as the `qalvinui-mcp` binary) |
| `--help` | Show all commands and options |

### 5. MCP Server

```bash
npx -p @alvinahmad/qalvinui qalvinui-mcp
```

Starts a Model Context Protocol server on stdio with tools to list components and skills, fetch a component's source and dependencies (`list_components`, `get_component`, `list_skills`, `get_skill`) and scaffold a new component (`generate_component`).

---

## 🧩 Component & Block Catalog

Everything below can be installed with `add <name>` (run `list` for the current list).

| Category | Items |
| :--- | :--- |
| **🧱 Blocks** | `interactive-checkout`, `thinking-orb-block`, `metal-fx-block`, `sticky-slides-block`, `chat-01`, `dashboard-01`, `sidebar-07`, `login-01`, `signup-01` |
| **🔘 Forms & Inputs** | `button`, `button-group`, `input`, `input-group`, `input-otp`, `otp-field`, `number-field`, `textarea`, `checkbox`, `checkbox-group`, `radio-group`, `switch`, `slider`, `select`, `native-select`, `autocomplete`, `field`, `fieldset`, `form`, `label`, `calendar`, `segmented-control`, `toggle`, `toggle-group` |
| **📋 Data & Feedback** | `card`, `badge`, `avatar`, `table`, `chart`, `progress`, `meter`, `kbd`, `separator`, `skeleton`, `spinner`, `shimmer`, `empty`, `item`, `marker`, `alert`, `sonner` (alias `toast`), `attachment`, `aspect-ratio`, `frame`, `group` |
| **🪟 Overlays & Menus** | `dialog`, `alert-dialog`, `drawer`, `sheet`, `popover`, `tooltip`, `hover-card`, `preview-card`, `context-menu`, `dropdown-menu`, `menu`, `menubar`, `command` |
| **🧭 Navigation & Layout** | `navigation-menu`, `tabs`, `pagination`, `breadcrumb`, `accordion`, `collapsible`, `resizable`, `scroll-area`, `scroll-fade`, `carousel` |
| **💬 Chat & AI** | `bubble`, `message`, `message-scroller`, `composer`, `questionnaire`, `ai-prompt`, `ai-input-search`, `ai-loading`, `ai-tool-approval`, `ai-context-meter`, `ai-citations`, `ai-diff-review`, `ai-model-selector`, `ai-inline-edit`, `ai-message-queue`, `ai-memory`, `ai-autocomplete` |
| **🔮 Effects & Backgrounds** | `thinking-orb`, `metal-fx`, `border-beam`, `voice-glow`, `img-fx`, `liquid-gooey`, `sticky-slides`, `shining-text`, `type-writer`, `marker-text`, `dot-field`, `background-paths`, `shape-hero`, `flow-field`, `topo-background`, `drape-background`, `caustics-background` |
| **🃏 Cards & Widgets** | `card-flip`, `card-stack`, `liquid-glass-card`, `apple-activity-card`, `bento-grid`, `currency-transfer`, `carousel-cards`, `notification-stack`, `liquid-gauge`, `activity-terrain`, `receipt-printer`, `metric-card`, `uptime-card`, `spending-ring`, `boarding-pass` |
| **🧰 Interactive Controls** | `morphic-navbar`, `toolbar`, `profile-dropdown`, `smooth-drawer`, `marking-menu`, `scroll-index`, `status-island`, `stack-panel`, `file-upload`, `avatar-picker`, `team-selector`, `detent-dial`, `wheel-picker`, `signature-pad`, `timezone-planner`, `amount-pad`, `seat-map`, `card-field`, `stay-picker`, `slot-picker`, `tip-selector`, `location-picker`, `clip-trimmer`, `synced-transcript`, `focal-point-picker`, `photo-straighten`, `morph-popover` |
| **✨ Animated Buttons** | `particle-button`, `hold-button`, `command-button`, `switch-button`, `slide-text-button`, `tear-button`, `bell-button`, `undo-button`, `save-button`, `cart-button` |
| **🪝 Hooks** | `use-media-query`, `use-copy-to-clipboard`, `use-auto-resize-textarea` |
| **🧊 3D Scenes** | `three-d-book-showcase`, `three-d-crt`, `three-d-glass-button`, `three-d-hero`, `three-d-holocard`, `three-d-paper`, `three-d-plant`, `three-d-section`, `three-d-sketchbook`, `three-d-space`, `three-d-warp-field`, `three-d-woven` |

The 3D components are thin React wrappers around an `<iframe>` that loads a standalone scene page. `add three-d-<name>` also copies that page into `public/3d-scenes/` (and the shared `public/inner-green-assets/three.min.js` where needed). Several scenes load libraries and media from CDNs (Tailwind CDN, GSAP, Iconify, unpkg/jsDelivr three.js, a Supabase storage bucket), so a strict Content-Security-Policy in your app must allow those hosts for `/3d-scenes/*` — see `next.config.ts` in this repo for a working policy.

---

## 🛠️ Usage Example

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { BorderBeam } from "@/components/ui/border-beam";

export default function DemoCard() {
  const [active, setActive] = useState(true);

  return (
    <BorderBeam size="md" active={active}>
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold text-foreground">Pro Subscription</h3>
              <Badge variant="default">Active</Badge>
            </div>
            <p className="text-sm text-muted-foreground">Manage your plan preferences & billing.</p>
          </div>
          <Switch checked={active} onCheckedChange={setActive} />
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline">Learn More</Button>
          <Button variant="default">Manage Plan</Button>
        </div>
      </div>
    </BorderBeam>
  );
}
```

---

## 💻 Local Development

This repository is both the component source and the Next.js 16 documentation site (`src/app`). Requires Node.js 18+ (developed on Node 22).

```bash
# 1. Clone the repository
git clone https://github.com/qalvinahmad/qalvinui.git
cd qalvinui

# 2. Install dependencies (package-lock.json; a pnpm-lock.yaml is also kept in sync)
npm ci

# 3. Start the docs site at http://localhost:3000
npm run dev
```

| Script | Description |
| :--- | :--- |
| `npm run dev` | Next.js dev server for the docs/showcase site |
| `npm run build` | Production build of the docs site |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (`eslint-config-next`, including the React Compiler rules of `eslint-plugin-react-hooks`) |
| `npm run publish:ui` | Maintainer only: publishes the package to npm under the name `@alvinahmad/ui` |

Try the CLI against your local checkout without publishing:

```bash
node cli/index.js --help
node cli/index.js list
```

Project layout:

```
cli/                 CLI (index.js) and MCP server (mcp.js)
src/components/ui    UI components (copied by `add`)
src/components/blocks  Page-level blocks
src/hooks            Hooks installable via the CLI
src/lib/utils.ts     cn() helper copied alongside components
src/app              Next.js docs & showcase site
public/3d-scenes     Standalone WebGL pages embedded by the three-d-* components
next.config.ts       Redirects and security headers (CSP, Referrer-Policy, Permissions-Policy, …)
```

## 🚢 Deployment

The docs site is a standard Next.js app (deployed on Vercel at [qalvinui.vercel.app](https://qalvinui.vercel.app/)). `npm run build && npm run start` serves the same production build anywhere Node.js runs. Security headers are defined in `next.config.ts`, so they apply on any host.

---

## 🤝 Contributing

We love contributions! Whether it's adding new components, crafting new blocks, improving documentation, or fixing bugs:

1. **Fork** the repository
2. **Create** your feature branch (`git checkout -b feat/super-block`)
3. **Commit** your changes (`git commit -m 'feat: add super block'`)
4. **Push** to the branch (`git push origin feat/super-block`)
5. **Open** a Pull Request

Please make sure your code follows the existing formatting and adheres to Base UI & Tailwind CSS best practices.

---

## 📄 License

Distributed under the **MIT License**. See [LICENSE](LICENSE) for more information.

<br />

<div align="center">
  <sub>Built with passion by <a href="https://github.com/qalvinahmad">Alvin Ahmad</a>.</sub>
</div>
