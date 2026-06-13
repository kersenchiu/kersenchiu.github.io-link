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
