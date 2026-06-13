import { useState, useRef } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { to: '/', label: '首页' },
  { to: '/work', label: '作品集' },
  { to: '/thinking', label: '方法论' },
  { to: '/log', label: '思考' },
  { to: '/skills', label: '能力' },
  { to: '/library', label: '方法库' },
  { to: '/cases', label: '案例' },
  { to: '/contact', label: '联系' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const hamburgerRef = useRef<HTMLButtonElement>(null)

  const close = () => {
    setOpen(false)
    hamburgerRef.current?.focus()
  }

  return (
    <>
      <header className="sticky top-0 z-40 h-16 flex items-center justify-between px-4 md:px-8 border-b-2 border-border bg-background">
        <Link
          to="/"
          className="font-bold text-lg tracking-tight text-foreground hover:text-accent transition-colors duration-200"
        >
          仇可新
        </Link>

        <nav className="hidden md:flex items-center gap-6" aria-label="主导航">
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `text-sm uppercase tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-accent'
                    : 'text-muted-foreground hover:text-foreground'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          ref={hamburgerRef}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex flex-col justify-center items-center w-11 h-11 gap-1.5"
          aria-label={open ? '关闭菜单' : '打开菜单'}
          aria-expanded={open}
        >
          <span
            className={`block w-6 h-0.5 bg-foreground origin-center transition-transform duration-200 ${
              open ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-foreground transition-opacity duration-200 ${
              open ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-foreground origin-center transition-transform duration-200 ${
              open ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 bg-accent flex flex-col items-center justify-center gap-8"
            aria-label="移动端菜单"
          >
            <button
              onClick={close}
              className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center text-accent-foreground text-xl font-bold"
              aria-label="关闭菜单"
            >
              ✕
            </button>

            {navItems.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={close}
                className={({ isActive }) =>
                  `text-4xl font-bold text-accent-foreground transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
