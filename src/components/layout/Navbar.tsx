import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Fuel } from 'lucide-react'
import { useEffect, useState } from 'react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Modules', href: '#dashboard' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function Brand() {
  return (
    <a href="#home" className="group inline-flex items-center gap-2.5" aria-label="FuelSense AI home">
      <span className="grid size-9 place-items-center rounded-lg bg-orange shadow-glow transition-transform duration-200 group-hover:rotate-6">
        <Fuel className="size-5" strokeWidth={2.5} />
      </span>
      <span className="display-font text-lg font-extrabold tracking-tight text-white">FuelSense <span className="text-orange">AI</span></span>
    </a>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-white/10 bg-ink/90 shadow-lg shadow-black/10 backdrop-blur-xl' : 'bg-transparent'}`}>
      <nav className="section-wrap flex h-[76px] items-center justify-between" aria-label="Main navigation">
        <Brand />
        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => <a key={link.label} href={link.href} className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan">{link.label}</a>)}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <a className="secondary-button !px-4 !py-2.5" href="#contact">Login</a>
          <a className="primary-button !px-4 !py-2.5" href="#contact">Get Started</a>
        </div>
        <button type="button" className="grid size-10 place-items-center rounded-lg border border-white/10 bg-white/5 text-white lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((value) => !value)}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-white/10 bg-[#091525]/95 backdrop-blur-xl lg:hidden">
            <div className="section-wrap flex flex-col gap-1 py-4">
              {links.map((link) => <a key={link.label} href={link.href} onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-cyan">{link.label}</a>)}
              <div className="mt-3 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                <a className="secondary-button !py-2.5" href="#contact" onClick={closeMenu}>Login</a>
                <a className="primary-button !py-2.5" href="#contact" onClick={closeMenu}>Get Started</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
