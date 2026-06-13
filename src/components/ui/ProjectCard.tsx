import { Link } from 'react-router-dom'

interface ProjectCardProps {
  num: string
  category: string
  title: string
  description: string
  href?: string
}

export default function ProjectCard({
  num,
  category,
  title,
  description,
  href = '#',
}: ProjectCardProps) {
  return (
    <Link
      to={href}
      className="group bg-background p-8 md:p-10 hover:bg-accent transition-colors duration-300 block"
    >
      <span
        aria-hidden="true"
        className="block text-[4rem] md:text-[5rem] font-bold text-muted group-hover:text-black/20 leading-none mb-6 transition-colors duration-300"
      >
        {num}
      </span>
      <p className="text-muted-foreground group-hover:text-accent-foreground uppercase tracking-widest text-xs mb-3 transition-colors duration-300">
        {category}
      </p>
      <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tighter text-foreground group-hover:text-accent-foreground mb-4 transition-colors duration-300 leading-tight">
        {title}
      </h3>
      <p className="text-muted-foreground group-hover:text-accent-foreground text-sm md:text-base leading-snug transition-colors duration-300">
        {description}
      </p>
    </Link>
  )
}
