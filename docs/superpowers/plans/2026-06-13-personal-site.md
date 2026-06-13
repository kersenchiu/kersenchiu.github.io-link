# 仇可新个人网站 · 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在已有 Vite + React + TypeScript 框架上，落地完整的 Kinetic Typography 设计系统，实现 8 个页面的骨架网站。

**Architecture:** Tailwind v4 负责设计 token，Framer Motion 驱动视差和导航动画，react-fast-marquee 做跑马灯，Dither（@react-three/fiber）作为首页 Hero 背景。共享组件 PageHeader / ProjectCard 供内页复用。

**Tech Stack:** Vite 6 · React 19 · TypeScript 5 · Tailwind CSS v4 · Framer Motion · react-fast-marquee · @react-three/fiber · @react-three/postprocessing · three · React Router v7

---

## 文件清单

| 文件 | 操作 |
|------|------|
| `package.json` | 修改（npm install 自动更新） |
| `tsconfig.app.json` | 修改（加 allowJs） |
| `vite.config.ts` | 修改（加 tailwindcss 插件） |
| `index.html` | 修改（加 Space Grotesk 字体链接） |
| `src/styles/global.css` | 完整重写（设计 token + 全局规则） |
| `src/App.tsx` | 完整重写（8 条新路由） |
| `src/components/layout/Layout.tsx` | 重写（加 NoiseTexture，用 Tailwind） |
| `src/components/layout/Navbar.tsx` | 完整重写（移动端 overlay） |
| `src/components/layout/Footer.tsx` | 完整重写 |
| `src/components/ui/PageHeader.tsx` | 新建 |
| `src/components/ui/ProjectCard.tsx` | 新建 |
| `src/components/Dither.jsx` | 新建（reactbits 源码） |
| `src/components/Dither.css` | 新建 |
| `src/pages/Home.tsx` | 完整重写（5 sections） |
| `src/pages/Work.tsx` | 新建 |
| `src/pages/Thinking.tsx` | 新建 |
| `src/pages/Log.tsx` | 新建 |
| `src/pages/Skills.tsx` | 新建 |
| `src/pages/Library.tsx` | 新建 |
| `src/pages/Cases.tsx` | 新建 |
| `src/pages/Contact.tsx` | 完整重写 |
| `src/pages/NotFound.tsx` | 重写 |
| `src/pages/About.tsx` | **删除** |
| `src/pages/Blog.tsx` | **删除** |
| `src/pages/Projects.tsx` | **删除** |
| `src/components/splashcursor.jsx` | **删除** |

---

## Task 1: 安装依赖

**Files:**
- Modify: `package.json`（npm install 自动更新）
- Modify: `tsconfig.app.json`（加 `allowJs: true`）

- [ ] **Step 1: 安装所有新依赖**

```bash
cd "/Users/kristen/Documents/cursor_workspace/仇可新个站"
npm install tailwindcss @tailwindcss/vite framer-motion react-fast-marquee @react-three/fiber @react-three/postprocessing postprocessing three
```

Expected output: `added N packages, and audited M packages`

- [ ] **Step 2: 在 tsconfig.app.json 添加 allowJs，使 Dither.jsx 可被 TypeScript 处理**

修改 `tsconfig.app.json`，在 `compilerOptions` 中加入 `"allowJs": true`：

```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "allowJs": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src"]
}
```

- [ ] **Step 3: 验证安装**

```bash
ls node_modules/tailwindcss node_modules/framer-motion node_modules/react-fast-marquee node_modules/@react-three/fiber
```

Expected: 四个目录均存在，无报错。

---

## Task 2: Tailwind v4 配置 + 设计 Token

**Files:**
- Modify: `vite.config.ts`
- Modify: `index.html`
- Modify: `src/styles/global.css`

- [ ] **Step 1: 更新 vite.config.ts，添加 tailwindcss 插件**

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

- [ ] **Step 2: 更新 index.html，添加 Space Grotesk 字体**

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>仇可新</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 3: 完整重写 global.css，写入设计 token 和基础样式**

```css
@import "tailwindcss";

@theme {
  --color-background: #09090B;
  --color-foreground: #FAFAFA;
  --color-muted: #27272A;
  --color-muted-foreground: #A1A1AA;
  --color-accent: #DFE104;
  --color-accent-foreground: #000000;
  --color-border: #3F3F46;

  --font-sans: 'Space Grotesk', Inter, system-ui, sans-serif;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  background-color: #09090B;
  color: #FAFAFA;
  font-family: 'Space Grotesk', Inter, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

::selection {
  background-color: #DFE104;
  color: #000000;
}

::-webkit-scrollbar {
  width: 2px;
}

::-webkit-scrollbar-track {
  background: #09090B;
}

::-webkit-scrollbar-thumb {
  background: #3F3F46;
}
```

- [ ] **Step 4: 验证 TypeScript 无报错**

```bash
npx tsc --noEmit
```

Expected: 无输出（零错误）。

---

## Task 3: 共享 UI 组件

**Files:**
- Create: `src/components/ui/PageHeader.tsx`
- Create: `src/components/ui/ProjectCard.tsx`

- [ ] **Step 1: 创建 PageHeader.tsx**

```tsx
interface PageHeaderProps {
  num: string
  sectionLabel: string
  title: React.ReactNode
  subtitle?: string
}

export default function PageHeader({ num, sectionLabel, title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative py-32 px-4 md:px-8 border-b-2 border-border overflow-hidden">
      <span
        aria-hidden="true"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-[8rem] md:text-[14rem] font-bold text-muted leading-none select-none pointer-events-none"
      >
        {num}
      </span>
      <p className="text-muted-foreground uppercase tracking-widest text-sm mb-4">
        {sectionLabel}
      </p>
      <h1 className="text-[clamp(2.5rem,9vw,11rem)] font-bold uppercase leading-[0.85] tracking-tighter mb-6 max-w-[85vw]">
        {title}
      </h1>
      {subtitle && (
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-tight">
          {subtitle}
        </p>
      )}
    </section>
  )
}
```

注意：文件顶部需要 `import React from 'react'` 以支持 `React.ReactNode` 类型——或者用 `import type { ReactNode } from 'react'`，然后把 props 类型中的 `React.ReactNode` 改为 `ReactNode`。

完整文件：

```tsx
import type { ReactNode } from 'react'

interface PageHeaderProps {
  num: string
  sectionLabel: string
  title: ReactNode
  subtitle?: string
}

export default function PageHeader({ num, sectionLabel, title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative py-32 px-4 md:px-8 border-b-2 border-border overflow-hidden">
      <span
        aria-hidden="true"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-[8rem] md:text-[14rem] font-bold text-muted leading-none select-none pointer-events-none"
      >
        {num}
      </span>
      <p className="text-muted-foreground uppercase tracking-widest text-sm mb-4">
        {sectionLabel}
      </p>
      <h1 className="text-[clamp(2.5rem,9vw,11rem)] font-bold uppercase leading-[0.85] tracking-tighter mb-6 max-w-[85vw]">
        {title}
      </h1>
      {subtitle && (
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-tight">
          {subtitle}
        </p>
      )}
    </section>
  )
}
```

- [ ] **Step 2: 创建 ProjectCard.tsx**

```tsx
import { Link } from 'react-router-dom'

interface ProjectCardProps {
  num: string
  category: string
  title: string
  description: string
  href?: string
}

export default function ProjectCard({
  num,
  category,
  title,
  description,
  href = '#',
}: ProjectCardProps) {
  return (
    <Link
      to={href}
      className="group bg-background p-8 md:p-10 hover:bg-accent transition-colors duration-300 block"
    >
      <span
        aria-hidden="true"
        className="block text-[4rem] md:text-[5rem] font-bold text-muted group-hover:text-black/20 leading-none mb-6 transition-colors duration-300"
      >
        {num}
      </span>
      <p className="text-muted-foreground group-hover:text-accent-foreground uppercase tracking-widest text-xs mb-3 transition-colors duration-300">
        {category}
      </p>
      <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tighter text-foreground group-hover:text-accent-foreground mb-4 transition-colors duration-300 leading-tight">
        {title}
      </h3>
      <p className="text-muted-foreground group-hover:text-accent-foreground text-sm md:text-base leading-snug transition-colors duration-300">
        {description}
      </p>
    </Link>
  )
}
```

- [ ] **Step 3: 验证类型**

```bash
npx tsc --noEmit
```

Expected: 零错误。

---

## Task 4: Layout 组件重写

**Files:**
- Modify: `src/components/layout/Layout.tsx`
- Modify: `src/components/layout/Navbar.tsx`
- Modify: `src/components/layout/Footer.tsx`

- [ ] **Step 1: 重写 Layout.tsx（加 NoiseTexture，移除旧 CSS 类）**

```tsx
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

function NoiseTexture() {
  return (
    <svg
      className="fixed inset-0 w-full h-full pointer-events-none opacity-[0.03] mix-blend-overlay z-50"
      aria-hidden="true"
    >
      <filter id="noise">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.8"
          numOctaves="4"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noise)" />
    </svg>
  )
}

export default function Layout() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <NoiseTexture />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
```

- [ ] **Step 2: 完整重写 Navbar.tsx（桌面导航 + 移动端全屏 overlay）**

```tsx
import { useState, useRef } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { to: '/', label: '首页' },
  { to: '/work', label: '作品集' },
  { to: '/thinking', label: '方法论' },
  { to: '/log', label: '思考' },
  { to: '/skills', label: '能力' },
  { to: '/library', label: '方法库' },
  { to: '/cases', label: '案例' },
  { to: '/contact', label: '联系' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const hamburgerRef = useRef<HTMLButtonElement>(null)

  const close = () => {
    setOpen(false)
    hamburgerRef.current?.focus()
  }

  return (
    <>
      <header className="sticky top-0 z-40 h-16 flex items-center justify-between px-4 md:px-8 border-b-2 border-border bg-background">
        <Link
          to="/"
          className="font-bold text-lg tracking-tight text-foreground hover:text-accent transition-colors duration-200"
        >
          仇可新
        </Link>

        <nav className="hidden md:flex items-center gap-6" aria-label="主导航">
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `text-sm uppercase tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-accent'
                    : 'text-muted-foreground hover:text-foreground'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          ref={hamburgerRef}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex flex-col justify-center items-center w-11 h-11 gap-1.5"
          aria-label={open ? '关闭菜单' : '打开菜单'}
          aria-expanded={open}
        >
          <span
            className={`block w-6 h-0.5 bg-foreground origin-center transition-transform duration-200 ${
              open ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-foreground transition-opacity duration-200 ${
              open ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-foreground origin-center transition-transform duration-200 ${
              open ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 bg-accent flex flex-col items-center justify-center gap-8"
            aria-label="移动端菜单"
          >
            <button
              onClick={close}
              className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center text-accent-foreground text-xl font-bold"
              aria-label="关闭菜单"
            >
              ✕
            </button>

            {navItems.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={close}
                className={({ isActive }) =>
                  `text-4xl font-bold text-accent-foreground transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
```

- [ ] **Step 3: 完整重写 Footer.tsx**

```tsx
const socials = [
  { label: 'EMAIL', href: 'mailto:kersenchiu@gmail.com', display: 'kersenchiu@gmail.com' },
  { label: 'GITHUB', href: '#', display: 'github.com/kristen（占位）' },
  { label: 'LINKEDIN', href: '#', display: 'linkedin.com/in/kristen（占位）' },
  { label: 'WECHAT', href: '#', display: '微信 ID（占位）' },
]

export default function Footer() {
  return (
    <footer className="bg-accent text-accent-foreground">
      <div className="px-4 md:px-8 pt-16 pb-8">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
          <div>
            <p className="text-[clamp(3rem,8vw,8rem)] font-bold uppercase leading-[0.85] tracking-tighter">
              仇可新
            </p>
            <p className="text-lg mt-4 max-w-sm opacity-60">
              产品设计师 · AI 构建者 · 持续创造中
            </p>
          </div>
          <div className="flex flex-col gap-4 justify-end">
            {socials.map(({ label, href, display }) => (
              <a
                key={label}
                href={href}
                className="flex items-baseline gap-4 group"
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
              >
                <span className="text-xs uppercase tracking-widest opacity-50 w-20 shrink-0">
                  {label}
                </span>
                <span className="font-medium group-hover:underline">{display}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="border-t-2 border-black/20 pt-6 flex justify-between items-center">
          <p className="text-xs opacity-50 uppercase tracking-widest">
            © {new Date().getFullYear()} 仇可新
          </p>
          <p className="text-xs opacity-50 uppercase tracking-widest">BUILT WITH REACT + VITE</p>
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 4: 验证类型**

```bash
npx tsc --noEmit
```

Expected: 零错误。

---

## Task 5: Dither 组件

**Files:**
- Create: `src/components/Dither.css`
- Create: `src/components/Dither.jsx`

- [ ] **Step 1: 创建 Dither.css**

```css
.dither-container {
  width: 100%;
  height: 100%;
  position: relative;
}
```

- [ ] **Step 2: 创建 Dither.jsx（完整 reactbits 源码）**

```jsx
/* eslint-disable react/no-unknown-property */
import { useRef, useEffect, forwardRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, wrapEffect } from '@react-three/postprocessing';
import { Effect } from 'postprocessing';
import * as THREE from 'three';

import './Dither.css';

const waveVertexShader = `
precision highp float;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 modelPosition = modelMatrix * vec4(position, 1.0);
  vec4 viewPosition = viewMatrix * modelPosition;
  gl_Position = projectionMatrix * viewPosition;
}
`;

const waveFragmentShader = `
precision highp float;
uniform vec2 resolution;
uniform float time;
uniform float waveSpeed;
uniform float waveFrequency;
uniform float waveAmplitude;
uniform vec3 waveColor;
uniform vec2 mousePos;
uniform int enableMouseInteraction;
uniform float mouseRadius;

vec4 mod289(vec4 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
vec2 fade(vec2 t) { return t*t*t*(t*(t*6.0-15.0)+10.0); }

float cnoise(vec2 P) {
  vec4 Pi = floor(P.xyxy) + vec4(0.0,0.0,1.0,1.0);
  vec4 Pf = fract(P.xyxy) - vec4(0.0,0.0,1.0,1.0);
  Pi = mod289(Pi);
  vec4 ix = Pi.xzxz;
  vec4 iy = Pi.yyww;
  vec4 fx = Pf.xzxz;
  vec4 fy = Pf.yyww;
  vec4 i = permute(permute(ix) + iy);
  vec4 gx = fract(i * (1.0/41.0)) * 2.0 - 1.0;
  vec4 gy = abs(gx) - 0.5;
  vec4 tx = floor(gx + 0.5);
  gx = gx - tx;
  vec2 g00 = vec2(gx.x, gy.x);
  vec2 g10 = vec2(gx.y, gy.y);
  vec2 g01 = vec2(gx.z, gy.z);
  vec2 g11 = vec2(gx.w, gy.w);
  vec4 norm = taylorInvSqrt(vec4(dot(g00,g00), dot(g01,g01), dot(g10,g10), dot(g11,g11)));
  g00 *= norm.x; g01 *= norm.y; g10 *= norm.z; g11 *= norm.w;
  float n00 = dot(g00, vec2(fx.x, fy.x));
  float n10 = dot(g10, vec2(fx.y, fy.y));
  float n01 = dot(g01, vec2(fx.z, fy.z));
  float n11 = dot(g11, vec2(fx.w, fy.w));
  vec2 fade_xy = fade(Pf.xy);
  vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);
  return 2.3 * mix(n_x.x, n_x.y, fade_xy.y);
}

const int OCTAVES = 4;
float fbm(vec2 p) {
  float value = 0.0;
  float amp = 1.0;
  float freq = waveFrequency;
  for (int i = 0; i < OCTAVES; i++) {
    value += amp * abs(cnoise(p));
    p *= freq;
    amp *= waveAmplitude;
  }
  return value;
}

float pattern(vec2 p) {
  vec2 p2 = p - time * waveSpeed;
  return fbm(p + fbm(p2));
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution.xy;
  uv -= 0.5;
  uv.x *= resolution.x / resolution.y;
  float f = pattern(uv);
  if (enableMouseInteraction == 1) {
    vec2 mouseNDC = (mousePos / resolution - 0.5) * vec2(1.0, -1.0);
    mouseNDC.x *= resolution.x / resolution.y;
    float dist = length(uv - mouseNDC);
    float effect = 1.0 - smoothstep(0.0, mouseRadius, dist);
    f -= 0.5 * effect;
  }
  vec3 col = mix(vec3(0.0), waveColor, f);
  gl_FragColor = vec4(col, 1.0);
}
`;

const ditherFragmentShader = `
precision highp float;
uniform float colorNum;
uniform float pixelSize;
const float bayerMatrix8x8[64] = float[64](
  0.0/64.0, 48.0/64.0, 12.0/64.0, 60.0/64.0,  3.0/64.0, 51.0/64.0, 15.0/64.0, 63.0/64.0,
  32.0/64.0,16.0/64.0, 44.0/64.0, 28.0/64.0, 35.0/64.0,19.0/64.0, 47.0/64.0, 31.0/64.0,
  8.0/64.0, 56.0/64.0,  4.0/64.0, 52.0/64.0, 11.0/64.0,59.0/64.0,  7.0/64.0, 55.0/64.0,
  40.0/64.0,24.0/64.0, 36.0/64.0, 20.0/64.0, 43.0/64.0,27.0/64.0, 39.0/64.0, 23.0/64.0,
  2.0/64.0, 50.0/64.0, 14.0/64.0, 62.0/64.0,  1.0/64.0,49.0/64.0, 13.0/64.0, 61.0/64.0,
  34.0/64.0,18.0/64.0, 46.0/64.0, 30.0/64.0, 33.0/64.0,17.0/64.0, 45.0/64.0, 29.0/64.0,
  10.0/64.0,58.0/64.0,  6.0/64.0, 54.0/64.0,  9.0/64.0,57.0/64.0,  5.0/64.0, 53.0/64.0,
  42.0/64.0,26.0/64.0, 38.0/64.0, 22.0/64.0, 41.0/64.0,25.0/64.0, 37.0/64.0, 21.0/64.0
);

vec3 dither(vec2 uv, vec3 color) {
  vec2 scaledCoord = floor(uv * resolution / pixelSize);
  int x = int(mod(scaledCoord.x, 8.0));
  int y = int(mod(scaledCoord.y, 8.0));
  float threshold = bayerMatrix8x8[y * 8 + x] - 0.25;
  float step = 1.0 / (colorNum - 1.0);
  color += threshold * step;
  float bias = 0.2;
  color = clamp(color - bias, 0.0, 1.0);
  return floor(color * (colorNum - 1.0) + 0.5) / (colorNum - 1.0);
}

void mainImage(in vec4 inputColor, in vec2 uv, out vec4 outputColor) {
  vec2 normalizedPixelSize = pixelSize / resolution;
  vec2 uvPixel = normalizedPixelSize * floor(uv / normalizedPixelSize);
  vec4 color = texture2D(inputBuffer, uvPixel);
  color.rgb = dither(uv, color.rgb);
  outputColor = color;
}
`;

class RetroEffectImpl extends Effect {
  constructor() {
    const uniforms = new Map([
      ['colorNum', new THREE.Uniform(4.0)],
      ['pixelSize', new THREE.Uniform(2.0)],
    ]);
    super('RetroEffect', ditherFragmentShader, { uniforms });
    this.uniforms = uniforms;
  }
  set colorNum(v) { this.uniforms.get('colorNum').value = v; }
  get colorNum() { return this.uniforms.get('colorNum').value; }
  set pixelSize(v) { this.uniforms.get('pixelSize').value = v; }
  get pixelSize() { return this.uniforms.get('pixelSize').value; }
}

const WrappedRetro = wrapEffect(RetroEffectImpl);

const RetroEffect = forwardRef((props, ref) => {
  const { colorNum, pixelSize } = props;
  return <WrappedRetro ref={ref} colorNum={colorNum} pixelSize={pixelSize} />;
});
RetroEffect.displayName = 'RetroEffect';

function DitheredWaves({
  waveSpeed, waveFrequency, waveAmplitude, waveColor,
  colorNum, pixelSize, disableAnimation, enableMouseInteraction, mouseRadius,
}) {
  const mesh = useRef(null);
  const mouseRef = useRef(new THREE.Vector2());
  const { viewport, size, gl } = useThree();

  const waveUniformsRef = useRef({
    time: new THREE.Uniform(0),
    resolution: new THREE.Uniform(new THREE.Vector2(0, 0)),
    waveSpeed: new THREE.Uniform(waveSpeed),
    waveFrequency: new THREE.Uniform(waveFrequency),
    waveAmplitude: new THREE.Uniform(waveAmplitude),
    waveColor: new THREE.Uniform(new THREE.Color(...waveColor)),
    mousePos: new THREE.Uniform(new THREE.Vector2(0, 0)),
    enableMouseInteraction: new THREE.Uniform(enableMouseInteraction ? 1 : 0),
    mouseRadius: new THREE.Uniform(mouseRadius),
  });

  useEffect(() => {
    const dpr = gl.getPixelRatio();
    const w = Math.floor(size.width * dpr);
    const h = Math.floor(size.height * dpr);
    const res = waveUniformsRef.current.resolution.value;
    if (res.x !== w || res.y !== h) res.set(w, h);
  }, [size, gl]);

  const prevColor = useRef([...waveColor]);
  useFrame(({ clock }) => {
    const u = waveUniformsRef.current;
    if (!disableAnimation) u.time.value = clock.getElapsedTime();
    if (u.waveSpeed.value !== waveSpeed) u.waveSpeed.value = waveSpeed;
    if (u.waveFrequency.value !== waveFrequency) u.waveFrequency.value = waveFrequency;
    if (u.waveAmplitude.value !== waveAmplitude) u.waveAmplitude.value = waveAmplitude;
    if (!prevColor.current.every((v, i) => v === waveColor[i])) {
      u.waveColor.value.set(...waveColor);
      prevColor.current = [...waveColor];
    }
    u.enableMouseInteraction.value = enableMouseInteraction ? 1 : 0;
    u.mouseRadius.value = mouseRadius;
    if (enableMouseInteraction) u.mousePos.value.copy(mouseRef.current);
  });

  const handlePointerMove = (e) => {
    if (!enableMouseInteraction) return;
    const rect = gl.domElement.getBoundingClientRect();
    const dpr = gl.getPixelRatio();
    mouseRef.current.set(
      (e.clientX - rect.left) * dpr,
      (e.clientY - rect.top) * dpr,
    );
  };

  return (
    <>
      <mesh ref={mesh} scale={[viewport.width, viewport.height, 1]}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial
          vertexShader={waveVertexShader}
          fragmentShader={waveFragmentShader}
          uniforms={waveUniformsRef.current}
        />
      </mesh>
      <EffectComposer>
        <RetroEffect colorNum={colorNum} pixelSize={pixelSize} />
      </EffectComposer>
      <mesh
        onPointerMove={handlePointerMove}
        position={[0, 0, 0.01]}
        scale={[viewport.width, viewport.height, 1]}
        visible={false}
      >
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </>
  );
}

export default function Dither({
  waveSpeed = 0.05,
  waveFrequency = 3,
  waveAmplitude = 0.3,
  waveColor = [0.5, 0.5, 0.5],
  colorNum = 4,
  pixelSize = 2,
  disableAnimation = false,
  enableMouseInteraction = true,
  mouseRadius = 1,
}) {
  return (
    <Canvas
      className="dither-container"
      camera={{ position: [0, 0, 6] }}
      dpr={1}
      gl={{ antialias: true, preserveDrawingBuffer: true }}
    >
      <DitheredWaves
        waveSpeed={waveSpeed}
        waveFrequency={waveFrequency}
        waveAmplitude={waveAmplitude}
        waveColor={waveColor}
        colorNum={colorNum}
        pixelSize={pixelSize}
        disableAnimation={disableAnimation}
        enableMouseInteraction={enableMouseInteraction}
        mouseRadius={mouseRadius}
      />
    </Canvas>
  );
}
```

---

## Task 6: 首页（Home）

**Files:**
- Modify: `src/pages/Home.tsx`

- [ ] **Step 1: 完整重写 Home.tsx（5 个 section）**

```tsx
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import Marquee from 'react-fast-marquee'
import Dither from '@/components/Dither'
import ProjectCard from '@/components/ui/ProjectCard'

const statusItems = ['占位项目 A', '占位方向 B', '占位作品 C', '持续更新中', '探索中']

const skillTags = [
  'PRD 设计', 'Agent 设计', 'Prompt 工程',
  '信息架构', '用户体验', '工作流设计',
  'Figma', 'ComfyUI', 'Cursor', '前端基础',
]

const featuredProjects = [
  {
    num: '01',
    category: 'AI 产品',
    title: '占位项目名',
    description: '项目背景与核心价值一句话描述占位文本。',
    href: '/work',
  },
  {
    num: '02',
    category: '业务系统',
    title: '占位项目名',
    description: '项目背景与核心价值一句话描述占位文本。',
    href: '/work',
  },
  {
    num: '03',
    category: 'Agent 设计',
    title: '占位项目名',
    description: '项目背景与核心价值一句话描述占位文本。',
    href: '/work',
  },
]

export default function Home() {
  const heroRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.12])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, reduced ? 1 : 0])

  return (
    <>
      {/* Section 1 — Hero */}
      <section
        ref={heroRef}
        className="relative min-h-screen overflow-hidden border-b-2 border-border"
      >
        <div className="absolute inset-0 w-full h-full">
          <Dither
            waveColor={[0.5, 0.5, 0.5]}
            disableAnimation={!!reduced}
            enableMouseInteraction
            mouseRadius={0.3}
            colorNum={4}
            waveAmplitude={0.3}
            waveFrequency={3}
            waveSpeed={0.05}
          />
        </div>

        <motion.div
          style={{ scale, opacity }}
          className="absolute inset-0 flex flex-col justify-end pb-16 px-4 md:px-8"
        >
          <span
            aria-hidden="true"
            className="absolute right-4 md:right-8 top-24 text-[10rem] md:text-[18rem] font-bold text-muted/40 leading-none select-none pointer-events-none"
          >
            01
          </span>

          <p className="text-muted-foreground uppercase tracking-widest text-sm mb-6">
            产品设计师 × AI 构建者
          </p>
          <h1 className="text-[clamp(3.5rem,14vw,16rem)] font-bold uppercase leading-[0.82] tracking-tighter text-foreground mb-8">
            仇可新
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-tight mb-10">
            构建以 AI 为核心的产品体验——从系统架构到交互细节，从 PRD 到可用原型。
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/work"
              className="bg-accent text-accent-foreground uppercase tracking-tighter font-bold px-8 py-4 text-sm md:text-base hover:scale-105 active:scale-95 transition-transform"
            >
              查看项目 →
            </Link>
            <Link
              to="/contact"
              className="border-2 border-foreground text-foreground uppercase tracking-tighter font-bold px-8 py-4 text-sm md:text-base hover:bg-foreground hover:text-background transition-colors duration-200"
            >
              联系我
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Section 2 — 状态跑马灯 */}
      <section className="bg-accent border-b-2 border-border py-4 overflow-hidden">
        <Marquee speed={60} autoFill gradient={false} play={!reduced}>
          {statusItems.map((item, i) => (
            <span
              key={i}
              className="text-accent-foreground uppercase tracking-widest font-bold text-sm mx-8"
            >
              当前在做 → {item} ✦
            </span>
          ))}
        </Marquee>
      </section>

      {/* Section 3 — 关于 + 能力标签 */}
      <section className="relative py-32 px-4 md:px-8 border-b-2 border-border">
        <span
          aria-hidden="true"
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-[8rem] md:text-[12rem] font-bold text-muted leading-none select-none pointer-events-none"
        >
          02
        </span>
        <div className="max-w-[90vw]">
          <p className="text-muted-foreground uppercase tracking-widest text-sm mb-4">ABOUT</p>
          <h2 className="text-[clamp(2.5rem,8vw,9rem)] font-bold uppercase leading-[0.88] tracking-tighter mb-8">
            占位大标题<br />中文内容
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-tight mb-12">
            一段关于你的描述性文字占位文本，介绍你的背景、专注方向和工作方式，控制在 2-3 句以内。
          </p>
          <div className="flex flex-wrap gap-3">
            {skillTags.map((tag) => (
              <span
                key={tag}
                className="border-2 border-border text-muted-foreground uppercase tracking-wider text-xs md:text-sm font-medium px-4 py-2 hover:border-accent hover:text-accent transition-colors duration-200 cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — 精选项目 */}
      <section className="relative py-32 px-4 md:px-8 border-b-2 border-border">
        <span
          aria-hidden="true"
          className="absolute right-4 md:right-8 top-16 text-[8rem] md:text-[12rem] font-bold text-muted leading-none select-none pointer-events-none"
        >
          03
        </span>
        <p className="text-muted-foreground uppercase tracking-widest text-sm mb-4">
          SELECTED WORK
        </p>
        <h2 className="text-[clamp(2.5rem,8vw,9rem)] font-bold uppercase leading-[0.88] tracking-tighter mb-16">
          精选项目
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.num} {...project} />
          ))}
        </div>
        <div className="mt-12">
          <Link
            to="/work"
            className="inline-flex items-center gap-3 text-foreground uppercase tracking-tighter font-bold text-lg md:text-2xl hover:text-accent transition-colors duration-200 group"
          >
            <span>查看全部项目</span>
            <span className="group-hover:translate-x-2 transition-transform duration-200">→</span>
          </Link>
        </div>
      </section>

      {/* Section 5 — CTA */}
      <section className="bg-accent py-24 md:py-32 px-4 md:px-8">
        <h2 className="text-[clamp(3rem,10vw,12rem)] font-bold uppercase leading-[0.85] tracking-tighter text-accent-foreground mb-8">
          一起创造
        </h2>
        <Link
          to="/contact"
          className="inline-flex items-center gap-4 border-2 border-accent-foreground text-accent-foreground uppercase tracking-tighter font-bold px-10 py-5 text-base md:text-lg hover:bg-accent-foreground hover:text-accent transition-colors duration-200"
        >
          联系我 →
        </Link>
      </section>
    </>
  )
}
```

- [ ] **Step 2: 验证类型**

```bash
npx tsc --noEmit
```

Expected: 零错误。

---

## Task 7: 路由更新 + 清理旧文件

**Files:**
- Modify: `src/App.tsx`
- Delete: `src/pages/About.tsx`, `src/pages/Blog.tsx`, `src/pages/Projects.tsx`, `src/components/splashcursor.jsx`

- [ ] **Step 1: 完整重写 App.tsx**

```tsx
import { Routes, Route } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import Home from '@/pages/Home'
import Work from '@/pages/Work'
import Thinking from '@/pages/Thinking'
import Log from '@/pages/Log'
import Skills from '@/pages/Skills'
import Library from '@/pages/Library'
import Cases from '@/pages/Cases'
import Contact from '@/pages/Contact'
import NotFound from '@/pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="work" element={<Work />} />
        <Route path="thinking" element={<Thinking />} />
        <Route path="log" element={<Log />} />
        <Route path="skills" element={<Skills />} />
        <Route path="library" element={<Library />} />
        <Route path="cases" element={<Cases />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
```

- [ ] **Step 2: 删除已废弃的页面文件**

```bash
rm src/pages/About.tsx src/pages/Blog.tsx src/pages/Projects.tsx src/components/splashcursor.jsx
```

- [ ] **Step 3: 验证（注意：此时 Work、Thinking 等页面尚未创建，类型检查会报错——跳过，在后续任务完成后统一验证）**

先确认 App.tsx 无语法错误即可，完整类型验证在 Task 13 进行。

---

## Task 8: Work 页面

**Files:**
- Create: `src/pages/Work.tsx`

- [ ] **Step 1: 创建 Work.tsx**

```tsx
import { useReducedMotion } from 'framer-motion'
import Marquee from 'react-fast-marquee'
import PageHeader from '@/components/ui/PageHeader'
import ProjectCard from '@/components/ui/ProjectCard'

const aiProjects = [
  {
    num: '01',
    category: 'AI 产品',
    title: '占位项目名',
    description: '项目背景与核心价值一句话描述占位文本。',
    href: '#',
  },
  {
    num: '02',
    category: 'AI 产品',
    title: '占位项目名',
    description: '项目背景与核心价值一句话描述占位文本。',
    href: '#',
  },
  {
    num: '03',
    category: 'AI 产品',
    title: '占位项目名',
    description: '项目背景与核心价值一句话描述占位文本。',
    href: '#',
  },
]

const bizProjects = [
  {
    num: '04',
    category: '业务系统',
    title: '占位项目名',
    description: '项目背景与核心价值一句话描述占位文本。',
    href: '#',
  },
  {
    num: '05',
    category: '业务系统',
    title: '占位项目名',
    description: '项目背景与核心价值一句话描述占位文本。',
    href: '#',
  },
  {
    num: '06',
    category: '业务系统',
    title: '占位项目名',
    description: '项目背景与核心价值一句话描述占位文本。',
    href: '#',
  },
]

const marqueeItems = [
  '占位项目 A', '占位项目 B', '占位项目 C',
  '占位项目 D', '占位项目 E', '占位项目 F',
]

export default function Work() {
  const reduced = useReducedMotion()

  return (
    <>
      <PageHeader
        num="02"
        sectionLabel="PRODUCT PORTFOLIO"
        title={<>产品<br />作品集</>}
        subtitle="从 AI 原生工具到业务数字化系统，完整记录每个产品的思考、设计与结果。"
      />

      <div className="bg-muted border-b-2 border-border py-4 overflow-hidden">
        <Marquee speed={50} autoFill gradient={false} play={!reduced}>
          {marqueeItems.map((item, i) => (
            <span
              key={i}
              className="text-muted-foreground uppercase tracking-widest text-sm mx-8 font-medium"
            >
              ✦ {item}
            </span>
          ))}
        </Marquee>
      </div>

      <section className="py-20 px-4 md:px-8 border-b-2 border-border">
        <p className="text-muted-foreground uppercase tracking-widest text-sm mb-4">AI 产品类</p>
        <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-12">
          AI PRODUCTS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {aiProjects.map((p) => (
            <ProjectCard key={p.num} {...p} />
          ))}
        </div>
      </section>

      <section className="py-20 px-4 md:px-8">
        <p className="text-muted-foreground uppercase tracking-widest text-sm mb-4">业务系统类</p>
        <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-12">
          BUSINESS SYSTEMS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {bizProjects.map((p) => (
            <ProjectCard key={p.num} {...p} />
          ))}
        </div>
      </section>
    </>
  )
}
```

---

## Task 9: Thinking + Log 页面

**Files:**
- Create: `src/pages/Thinking.tsx`
- Create: `src/pages/Log.tsx`

- [ ] **Step 1: 创建 Thinking.tsx**

```tsx
import PageHeader from '@/components/ui/PageHeader'

const methodologies = [
  { num: '01', title: '占位方法论名称', description: '方法论核心思路一句话描述占位文本，控制在30字以内。' },
  { num: '02', title: '占位方法论名称', description: '方法论核心思路一句话描述占位文本，控制在30字以内。' },
  { num: '03', title: '占位方法论名称', description: '方法论核心思路一句话描述占位文本，控制在30字以内。' },
  { num: '04', title: '占位方法论名称', description: '方法论核心思路一句话描述占位文本，控制在30字以内。' },
  { num: '05', title: '占位方法论名称', description: '方法论核心思路一句话描述占位文本，控制在30字以内。' },
  { num: '06', title: '占位方法论名称', description: '方法论核心思路一句话描述占位文本，控制在30字以内。' },
]

export default function Thinking() {
  return (
    <>
      <PageHeader
        num="03"
        sectionLabel="METHODOLOGY"
        title={<>产品<br />方法论</>}
        subtitle="在 AI 产品实践中提炼的设计框架与思维方法，持续更新。"
      />
      <section className="py-20 px-4 md:px-8">
        {methodologies.map(({ num, title, description }) => (
          <div
            key={num}
            className="group flex gap-8 py-10 border-b border-border cursor-default"
          >
            <span
              aria-hidden="true"
              className="text-[4rem] font-bold text-muted group-hover:text-accent leading-none shrink-0 transition-colors duration-200"
            >
              {num}
            </span>
            <div className="pt-2">
              <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tighter text-muted-foreground group-hover:text-foreground mb-3 transition-colors duration-200">
                {title}
              </h3>
              <p className="text-base text-muted-foreground leading-snug">{description}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  )
}
```

- [ ] **Step 2: 创建 Log.tsx**

```tsx
import PageHeader from '@/components/ui/PageHeader'

const logEntries = [
  { date: '2026-06-01', title: '占位思考标题，描述这篇记录的核心内容', tags: ['AI 趋势', '产品'] },
  { date: '2026-05-24', title: '占位思考标题，描述这篇记录的核心内容', tags: ['用户体验', '观察'] },
  { date: '2026-05-15', title: '占位思考标题，描述这篇记录的核心内容', tags: ['交互设计'] },
  { date: '2026-05-08', title: '占位思考标题，描述这篇记录的核心内容', tags: ['AI 趋势', '每周总结'] },
  { date: '2026-04-30', title: '占位思考标题，描述这篇记录的核心内容', tags: ['产品思考'] },
  { date: '2026-04-20', title: '占位思考标题，描述这篇记录的核心内容', tags: ['Agent', '产品'] },
]

export default function Log() {
  return (
    <>
      <PageHeader
        num="04"
        sectionLabel="THINKING LOG"
        title={<>思考<br />记录</>}
        subtitle="关于 AI、产品、设计的随机思考与每周观察，不定期更新。"
      />
      <section className="py-20 px-4 md:px-8">
        {logEntries.map(({ date, title, tags }, i) => (
          <div
            key={i}
            className="group py-8 border-b-2 border-border cursor-default flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12"
          >
            <span className="text-sm text-muted-foreground uppercase tracking-widest shrink-0 w-28">
              {date}
            </span>
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors duration-200 mb-3">
                {title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs uppercase tracking-wider text-muted-foreground border border-border px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>
    </>
  )
}
```

---

## Task 10: Skills + Library 页面

**Files:**
- Create: `src/pages/Skills.tsx`
- Create: `src/pages/Library.tsx`

- [ ] **Step 1: 创建 Skills.tsx**

```tsx
import PageHeader from '@/components/ui/PageHeader'

const skillGroups = [
  {
    title: '产品能力',
    label: 'PRODUCT',
    skills: ['PRD 设计', '信息架构', '用户体验设计', '需求分析', '竞品研究', '产品策略'],
  },
  {
    title: 'AI 能力',
    label: 'AI',
    skills: ['Prompt 设计', 'Agent 设计', '多模型调用', '工作流设计', '意图分析', 'RAG 架构'],
  },
  {
    title: '工具能力',
    label: 'TOOLS',
    skills: ['Cursor', 'Figma', 'ComfyUI', '前端基础', 'React', 'Vite'],
  },
]

export default function Skills() {
  return (
    <>
      <PageHeader
        num="05"
        sectionLabel="SKILL MAP"
        title={<>能力<br />模型</>}
        subtitle="产品、AI、工具三个维度的能力分布，持续扩展中。"
      />
      <section className="py-20 px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {skillGroups.map(({ title, label, skills }) => (
            <div key={label} className="bg-background p-8 md:p-12">
              <p className="text-muted-foreground uppercase tracking-widest text-xs mb-3">
                {label}
              </p>
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter mb-8">
                {title}
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm text-muted-foreground border border-border px-3 py-1 uppercase tracking-wide hover:border-accent hover:text-accent transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
```

- [ ] **Step 2: 创建 Library.tsx**

```tsx
import PageHeader from '@/components/ui/PageHeader'

const frameworks = [
  {
    title: '占位框架名称',
    description: '框架核心思路与适用场景一句话描述占位文本，控制在40字以内。',
  },
  {
    title: '占位框架名称',
    description: '框架核心思路与适用场景一句话描述占位文本，控制在40字以内。',
  },
  {
    title: '占位框架名称',
    description: '框架核心思路与适用场景一句话描述占位文本，控制在40字以内。',
  },
  {
    title: '占位框架名称',
    description: '框架核心思路与适用场景一句话描述占位文本，控制在40字以内。',
  },
  {
    title: '占位框架名称',
    description: '框架核心思路与适用场景一句话描述占位文本，控制在40字以内。',
  },
]

export default function Library() {
  return (
    <>
      <PageHeader
        num="06"
        sectionLabel="SYSTEM LIBRARY"
        title="方法论库"
        subtitle="可复用的 AI 产品设计框架与系统模型，持续沉淀中。"
      />
      <section className="py-20 px-4 md:px-8">
        {frameworks.map(({ title, description }, i) => (
          <div
            key={i}
            className="group py-12 border-b-2 border-border hover:bg-muted transition-colors duration-200 cursor-default -mx-4 md:-mx-8 px-4 md:px-8"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <h3 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter text-foreground">
                {title}
              </h3>
              <p className="text-muted-foreground max-w-md text-base leading-snug">
                {description}
              </p>
            </div>
          </div>
        ))}
      </section>
    </>
  )
}
```

---

## Task 11: Cases + Contact 页面

**Files:**
- Create: `src/pages/Cases.tsx`
- Modify: `src/pages/Contact.tsx`

- [ ] **Step 1: 创建 Cases.tsx**

```tsx
import PageHeader from '@/components/ui/PageHeader'
import ProjectCard from '@/components/ui/ProjectCard'

const cases = [
  {
    num: '01',
    category: '内容社区',
    title: '小红书',
    description: '拆解核心功能结构、推荐逻辑与内容创作工具设计。',
    href: '#',
  },
  {
    num: '02',
    category: '短视频平台',
    title: '抖音',
    description: '分析算法分发、创作者工具与变现路径的产品逻辑。',
    href: '#',
  },
  {
    num: '03',
    category: 'AI 创作工具',
    title: '即梦 / 可灵',
    description: '研究 AI 生成类产品的用户意图路由与交互设计模式。',
    href: '#',
  },
  {
    num: '04',
    category: 'AI IDE',
    title: 'Cursor',
    description: '拆解 AI 辅助编程产品的任务流与对话流设计决策。',
    href: '#',
  },
  {
    num: '05',
    category: 'AI 工具',
    title: 'AI 工具综合',
    description: '横向对比多个 AI 产品的信息架构与功能边界设计。',
    href: '#',
  },
]

export default function Cases() {
  return (
    <>
      <PageHeader
        num="07"
        sectionLabel="CASE STUDY"
        title={<>案例<br />拆解</>}
        subtitle="对标杆产品的深度拆解，提炼可复用的设计模式与决策依据。"
      />
      <section className="py-20 px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {cases.map((c) => (
            <ProjectCard key={c.num} {...c} />
          ))}
        </div>
      </section>
    </>
  )
}
```

- [ ] **Step 2: 完整重写 Contact.tsx**

```tsx
import PageHeader from '@/components/ui/PageHeader'

const socials = [
  {
    label: 'EMAIL',
    href: 'mailto:kersenchiu@gmail.com',
    display: 'kersenchiu@gmail.com',
  },
  {
    label: 'GITHUB',
    href: '#',
    display: 'github.com/kristen（占位）',
  },
  {
    label: 'LINKEDIN',
    href: '#',
    display: 'linkedin.com/in/kristen（占位）',
  },
  {
    label: 'WECHAT',
    href: '#',
    display: '微信 ID（占位）',
  },
]

export default function Contact() {
  return (
    <>
      <PageHeader
        num="08"
        sectionLabel="CONTACT"
        title={<>联系<br />我</>}
        subtitle="欢迎聊 AI 产品设计、合作机会，或任何有趣的想法。"
      />

      <section className="border-b-2 border-border">
        {socials.map(({ label, href, display }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('mailto') ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="group flex items-baseline gap-6 py-8 border-b-2 border-border hover:bg-accent px-4 md:px-8 transition-colors duration-200"
          >
            <span className="text-xs uppercase tracking-widest text-muted-foreground group-hover:text-accent-foreground w-24 shrink-0 transition-colors duration-200">
              {label}
            </span>
            <span className="text-xl md:text-2xl font-bold tracking-tight text-foreground group-hover:text-accent-foreground transition-colors duration-200">
              {display}
            </span>
          </a>
        ))}
      </section>

      <section className="py-20 px-4 md:px-8">
        <p className="text-muted-foreground uppercase tracking-widest text-sm mb-6">合作方向</p>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-tight">
          AI 产品设计咨询 · 产品方法论共建 · 前端原型开发 · 占位合作方向描述，欢迎探讨。
        </p>
      </section>
    </>
  )
}
```

---

## Task 12: NotFound 页面

**Files:**
- Modify: `src/pages/NotFound.tsx`

- [ ] **Step 1: 重写 NotFound.tsx**

```tsx
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center px-4 md:px-8 border-b-2 border-border relative overflow-hidden">
      <span
        aria-hidden="true"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-[12rem] md:text-[20rem] font-bold text-muted leading-none select-none pointer-events-none"
      >
        404
      </span>
      <p className="text-muted-foreground uppercase tracking-widest text-sm mb-6">404</p>
      <h1 className="text-[clamp(4rem,15vw,16rem)] font-bold uppercase leading-[0.85] tracking-tighter text-foreground mb-8">
        页面<br />不存在
      </h1>
      <Link
        to="/"
        className="inline-flex items-center gap-3 text-foreground uppercase tracking-tighter font-bold text-lg md:text-2xl hover:text-accent transition-colors duration-200"
      >
        ← 返回首页
      </Link>
    </section>
  )
}
```

---

## Task 13: 最终验证

- [ ] **Step 1: TypeScript 全量检查**

```bash
npx tsc --noEmit
```

Expected: 零错误。如有错误，逐个修复后重新运行。

- [ ] **Step 2: Vite 构建验证**

```bash
npm run build
```

Expected: `✓ built in Xs`，无 error（warning 可接受）。

- [ ] **Step 3: 本地启动验证**

```bash
npm run dev
```

打开浏览器访问 `http://localhost:5173`，检查：
- 首页 Hero 的 Dither 动画是否加载
- Navbar 导航链接是否正常跳转
- 移动端（375px）下汉堡菜单是否可用
- Footer 是否显示正确
- 至少访问 `/work`、`/contact`、`/skills` 三个内页

---

## 附：常见问题

**Q: `@react-three/fiber` 与 React 19 兼容性**
A: `@react-three/fiber` v9 支持 React 19，安装最新版即可。

**Q: `npx tsc --noEmit` 报 Dither.jsx 相关错误**
A: 确认 `tsconfig.app.json` 中已加入 `"allowJs": true`（Task 1 Step 2）。

**Q: 首页 Hero 区域白屏**
A: Dither 使用 WebGL，部分低端设备/浏览器可能不支持。可在 `<Dither>` 外套一个黑色背景 div 作为 fallback：`<div className="absolute inset-0 bg-background" />`，放在 Dither 之前。

**Q: `border-black/20` 报 Tailwind 警告**
A: Tailwind v4 中 `/` 透明度修饰符完全支持，可忽略。
