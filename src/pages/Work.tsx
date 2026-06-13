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
