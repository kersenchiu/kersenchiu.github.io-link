import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center px-4 md:px-8 border-b-2 border-border relative overflow-hidden">
      <span
        aria-hidden="true"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-[12rem] md:text-[20rem] font-bold text-muted leading-none select-none pointer-events-none"
      >
        404
      </span>
      <p className="text-muted-foreground uppercase tracking-widest text-sm mb-6">404</p>
      <h1 className="text-[clamp(4rem,15vw,16rem)] font-bold uppercase leading-[0.85] tracking-tighter text-foreground mb-8">
        页面<br />不存在
      </h1>
      <Link
        to="/"
        className="inline-flex items-center gap-3 text-foreground uppercase tracking-tighter font-bold text-lg md:text-2xl hover:text-accent transition-colors duration-200"
      >
        ← 返回首页
      </Link>
    </section>
  )
}
