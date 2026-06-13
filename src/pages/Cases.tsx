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
