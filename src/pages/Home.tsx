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
