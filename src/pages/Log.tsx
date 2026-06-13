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
