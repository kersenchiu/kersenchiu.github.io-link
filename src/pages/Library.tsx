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
