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
