# 仇可新个人网站 · 设计规范

**日期：** 2026-06-13  
**技术栈：** Vite + React + TypeScript + Tailwind CSS v4 + Framer Motion + react-fast-marquee  
**设计系统：** Kinetic Typography  

---

## 1. 技术架构

### 依赖新增
| 包 | 用途 |
|----|------|
| `tailwindcss` + `@tailwindcss/vite` | 设计 token 系统，Vite 插件 |
| `framer-motion` | Hero 视差、移动端菜单动画 |
| `react-fast-marquee` | 无限滚动跑马灯 |
| Dither（本地组件） | 首页 Hero WebGL 背景动画 |

### 路由结构
| URL | 页面 |
|-----|------|
| `/` | 首页 |
| `/work` | 产品作品集 |
| `/thinking` | 产品方法论 |
| `/log` | 思考记录 |
| `/skills` | 能力模型 |
| `/library` | 方法论库 |
| `/cases` | 案例拆解 |
| `/contact` | 联系我 |

删除现有路由：`/about`、`/projects`、`/blog`（替换为以上8条）

---

## 2. 设计 Token

定义于 `src/styles/global.css` 的 Tailwind v4 `@theme` 块：

```css
--color-background: #09090B
--color-foreground: #FAFAFA
--color-muted: #27272A
--color-muted-foreground: #A1A1AA
--color-accent: #DFE104
--color-accent-foreground: #000000
--color-border: #3F3F46
--font-sans: 'Space Grotesk', Inter, system-ui, sans-serif
```

字体通过 Google Fonts `<link>` 引入（`index.html`），权重 300–700。

---

## 3. 全局规则

- 所有文字选中：黄色背景 + 黑色文字
- `::selection { background: #DFE104; color: #000 }`
- 滚动条：2px，track 用 background 色，thumb 用 border 色
- 无任何圆角（`border-radius: 0`），无阴影
- 正文用中文，英文仅作装饰 label

---

## 4. 共享组件

### `NoiseTexture`
放在 `Layout.tsx`，全局生效：
- `position: fixed`，全屏，`opacity-[0.03]`，`mix-blend-overlay`，`z-50`，`pointer-events-none`
- SVG `feTurbulence`（baseFrequency 0.8，numOctaves 4）

### `PageHeader`（`src/components/ui/PageHeader.tsx`）
所有内页共用：
```
props: num, sectionLabel, title, subtitle?
```
布局：`position: relative`，`py-32 px-4 md:px-8`，`border-b-2 border-border`
- 右侧：装饰数字，`text-[8rem] md:text-[14rem]`，`text-muted`，`absolute right-4 top-1/2`
- 小标签：`text-muted-foreground uppercase tracking-widest text-sm`
- 主标题：`text-[clamp(2.5rem,9vw,11rem)] font-bold uppercase leading-[0.85] tracking-tighter`

### `ProjectCard`（`src/components/ui/ProjectCard.tsx`）
可复用于首页和 `/work` 页：
- 默认：`bg-background border-2 border-border p-8 md:p-10`
- hover：`bg-accent border-accent`（所有子元素文字变 `text-accent-foreground`）
- 使用 `group` + `group-hover:` 协调子元素颜色切换，`transition-colors duration-300`
- 内含：装饰数字、category label、title、description

---

## 5. Layout 组件

### Navbar
- `sticky top-0 z-40`，高度 64px，`border-b-2 border-border bg-background`
- 左：「仇可新」，bold，点击 `Link to="/"`
- 右（桌面 `md:flex`）：8 个导航项，中文，`uppercase tracking-wide text-sm`，active 状态加 `text-accent`
- 移动端汉堡按钮（`md:hidden`）：三横线 → 叉叉动画（`transform` 过渡）
- 移动端菜单：`AnimatePresence` + `motion.div`，`fixed inset-0 z-50 bg-accent`，从上滑入（`y: '-100%' → 0`），导航项居中，`text-4xl font-bold text-accent-foreground`

### Footer
- `bg-accent`，黑色文字（`text-accent-foreground`）
- 上半：左侧「仇可新」大字 + tagline 占位，右侧社交链接列表（Email / GitHub / LinkedIn / 微信）
- 下半：版权小字，`border-t-2 border-[rgba(0,0,0,0.2)]` 分隔

---

## 6. 首页（Home）

### Section 1 — Hero
- `min-h-screen relative overflow-hidden`，`border-b-2 border-border`
- **背景**：`<Dither>` 绝对定位铺满，`waveColor=[0.5,0.5,0.5]`，`enableMouseInteraction`，`mouseRadius=0.3`，`colorNum=4`，`waveAmplitude=0.3`，`waveFrequency=3`，`waveSpeed=0.05`
- **文字层**：`absolute inset-0 flex flex-col justify-end pb-16 px-4 md:px-8`
- Framer Motion 视差：`useScroll` + `useTransform`（scale 1→1.12，opacity 1→0）随滚动淡出
- 装饰数字「01」（右侧，`text-muted`）
- 角色 label：`text-muted-foreground uppercase tracking-widest text-sm`（占位）
- 主标题：`text-[clamp(3.5rem,14vw,16rem)] font-bold uppercase leading-[0.82] tracking-tighter`（占位中文）
- 副标题：`text-lg md:text-xl text-muted-foreground max-w-xl`（占位）
- 按钮组：`查看项目 →`（`bg-accent text-accent-foreground`，hover scale 1.05）+ `联系我`（outline，hover 反转）
- `prefers-reduced-motion`：禁用 Framer Motion 动画，Dither `disableAnimation=true`

### Section 2 — 状态跑马灯
- `bg-accent py-4 border-b-2 border-border overflow-hidden`
- `<Marquee speed={60} autoFill gradient={false}>`
- 内容：黑色 `uppercase tracking-widest font-bold text-sm`，间距 `mx-8`
- 占位文字：「当前在做 → ✦ 占位项目 ✦ 占位方向 ✦ 持续更新中」

### Section 3 — 关于 + 能力标签
- `relative py-32 px-4 md:px-8 border-b-2 border-border`
- 装饰数字「02」
- 大标题占位（中文），副段落占位
- 能力标签：`border-2 border-border text-muted-foreground uppercase tracking-wider text-xs px-4 py-2`，hover `border-accent text-accent`

### Section 4 — 精选项目
- 装饰数字「03」，section label「精选项目」
- `grid grid-cols-1 md:grid-cols-3 gap-px bg-border`（hairline 网格）
- 3 张 `<ProjectCard>`，内容占位

### Section 5 — CTA Banner
- `bg-accent py-24 md:py-32 px-4 md:px-8`
- 大标题占位（中文，`text-accent-foreground`）
- outline 按钮「联系我 →」，hover：`bg-accent-foreground text-accent`

---

## 7. 内页

所有内页顶部使用 `<PageHeader>`，下方内容区 `py-20 px-4 md:px-8`。

### `/work` — 产品作品集
- `PageHeader num="02" label="PRODUCT PORTFOLIO"`
- 跑马灯（列举6个项目名，`bg-muted`）
- 两个分组（AI产品 / 业务系统），分组标题 + 3张 `<ProjectCard>`，全占位

### `/thinking` — 产品方法论
- `PageHeader num="03" label="METHODOLOGY"`
- 6 个条目：左侧大序号（`text-[4rem] text-muted`）+ 标题 + 描述占位
- hover：左边框 4px 变 accent 黄，标题变 `text-foreground`
- `border-b border-border` 分隔每条

### `/log` — 思考记录
- `PageHeader num="04" label="THINKING LOG"`
- 文章列表，每条：日期（小字 muted）+ 标题 + 标签
- `border-b-2 border-border` 分隔，hover 标题变 `text-accent`
- 全部为占位条目

### `/skills` — 能力模型
- `PageHeader num="05" label="SKILL MAP"`
- `grid grid-cols-1 md:grid-cols-3 gap-px bg-border`
- 三列：产品能力 / AI能力 / 工具能力
- 每列：大中文标题 + 技能标签列表（`border border-border px-3 py-1`）

### `/library` — 方法论库
- `PageHeader num="06" label="SYSTEM LIBRARY"`
- 5 张框架卡片，全宽，`border-b-2 border-border`
- 左：框架名（`text-3xl font-bold uppercase`）右：描述占位
- hover：背景 `bg-muted`

### `/cases` — 案例拆解
- `PageHeader num="07" label="CASE STUDY"`
- 5 张公司卡片（`gap-px bg-border` 网格）
- 卡片内：公司名 + 拆解状态 badge（占位）+ 描述占位
- hover 翻转（同 ProjectCard）

### `/contact` — 联系我
- `PageHeader num="08" label="CONTACT"`
- 4 个社交链接行（Email / GitHub / LinkedIn / 微信），每行独占，`border-b-2 border-border`
- hover：整行背景 `bg-accent`，文字 `text-accent-foreground`
- 下方：合作方向说明占位段落

---

## 8. Dither 组件

**文件：** `src/components/Dither.jsx`（从 [reactbits.dev](https://www.reactbits.dev/backgrounds/dither) 获取完整源码，复制到此文件）

**首页 Hero 用法：**
```jsx
<div className="absolute inset-0 w-full h-full">
  <Dither
    waveColor={[0.5, 0.5, 0.5]}
    disableAnimation={prefersReducedMotion}
    enableMouseInteraction
    mouseRadius={0.3}
    colorNum={4}
    waveAmplitude={0.3}
    waveFrequency={3}
    waveSpeed={0.05}
  />
</div>
```

---

## 9. 无障碍 & 运动偏好

- `useReducedMotion()`（Framer Motion）：禁用视差、菜单动画；Dither 传入 `disableAnimation`；Marquee 传入 `play={false}`
- 装饰数字全部加 `aria-hidden="true"`
- 导航 overlay 关闭时焦点回到汉堡按钮
- 所有交互元素最小点击区域 44×44px
- 对比度：foreground/background ≈ 15:1，accent/background ≈ 12:1

---

## 10. 文件清单

**新增/修改：**
```
vite.config.ts                    ← 加 tailwindcss() 插件
index.html                        ← 加 Space Grotesk font link
src/styles/global.css             ← 完整设计系统
src/App.tsx                       ← 8条新路由
src/components/layout/Layout.tsx  ← 加 NoiseTexture
src/components/layout/Navbar.tsx  ← 完整重写
src/components/layout/Footer.tsx  ← 完整重写
src/components/ui/PageHeader.tsx  ← 新建
src/components/ui/ProjectCard.tsx ← 新建
src/components/Dither.jsx         ← 新建（需填充 reactbits 源码）
src/pages/Home.tsx                ← 完整重写（5 sections）
src/pages/Work.tsx                ← 新建
src/pages/Thinking.tsx            ← 新建
src/pages/Log.tsx                 ← 新建
src/pages/Skills.tsx              ← 新建
src/pages/Library.tsx             ← 新建
src/pages/Cases.tsx               ← 新建
src/pages/Contact.tsx             ← 完整重写
src/pages/NotFound.tsx            ← 更新为 kinetic 风格
```

**删除：**
```
src/pages/About.tsx
src/pages/Blog.tsx
src/pages/Projects.tsx
src/components/splashcursor.jsx   ← 空文件，由 Dither.jsx 取代
```
