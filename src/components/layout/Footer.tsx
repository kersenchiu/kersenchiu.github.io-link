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
