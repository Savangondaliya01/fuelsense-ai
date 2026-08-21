import { Fuel, MessageCircle, Send, Share2 } from 'lucide-react'

const footerGroups = [
  { title: 'Quick links', links: ['Home', 'Features', 'Pricing', 'Contact'] },
  { title: 'Products', links: ['Inventory', 'Sales', 'Analytics', 'Reports'] },
  { title: 'Company', links: ['About us', 'Careers', 'Help center', 'Status'] },
]

export default function Footer() {
  return <footer className="border-t border-white/10 bg-[#050c17]"><div className="section-wrap pt-14"><div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]"><div><a href="#home" className="inline-flex items-center gap-2.5"><span className="grid size-9 place-items-center rounded-lg bg-orange"><Fuel className="size-5" /></span><span className="display-font text-lg font-extrabold text-white">FuelSense <span className="text-orange">AI</span></span></a><p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">The intelligent operating system for forward-thinking fuel stations.</p><div className="mt-5 flex gap-2">{[Send, Share2, MessageCircle].map((Icon, index) => <a key={index} href="#home" className="grid size-9 place-items-center rounded-lg border border-white/10 text-slate-400 transition hover:border-cyan/40 hover:bg-cyan/10 hover:text-cyan" aria-label="Social media"><Icon className="size-4" /></a>)}</div></div>{footerGroups.map((group) => <div key={group.title}><h3 className="text-sm font-bold text-white">{group.title}</h3><ul className="mt-4 space-y-3">{group.links.map((link) => <li key={link}><a href="#home" className="text-sm text-slate-400 transition hover:text-cyan">{link}</a></li>)}</ul></div>)}</div><div className="mt-12 flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between"><p>© 2026 FuelSense AI. All rights reserved.</p><div className="flex gap-5"><a href="#home" className="transition hover:text-slate-300">Privacy Policy</a><a href="#home" className="transition hover:text-slate-300">Terms of Service</a></div></div></div></footer>
}
