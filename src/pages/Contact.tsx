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
