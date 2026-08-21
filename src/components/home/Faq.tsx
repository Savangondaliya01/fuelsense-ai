import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import SectionHeading from '../ui/SectionHeading'

const faqs = [
  ['Can I manage more than one fuel station?', 'Yes. Professional and Enterprise plans let you manage multiple locations from a single, consolidated workspace.'],
  ['How secure is our business data?', 'FuelSense AI uses role-based access, encrypted cloud storage, and automated backups to keep operational data protected.'],
  ['Does FuelSense AI work on mobile devices?', 'Yes. The platform is responsive so owners and managers can check their station performance from any modern device.'],
  ['Can I migrate my current station records?', 'Our onboarding team can help import your existing customer, inventory, and sales information into FuelSense AI.'],
  ['What kind of AI insights will I receive?', 'You can receive sales trends, fuel-demand forecasts, low-stock predictions, unusual activity alerts, and operational recommendations.'],
]

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)
  return <section className="section-space border-y border-white/10 bg-white/[0.018]"><div className="section-wrap grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20"><SectionHeading align="left" eyebrow="Questions, answered" title="Everything you need to know" description="Clear answers about setting up and running FuelSense AI." /><div className="space-y-3">{faqs.map(([question, answer], index) => { const open = openIndex === index; return <div key={question} className={`overflow-hidden rounded-xl border transition-colors ${open ? 'border-cyan/35 bg-cyan/[0.035]' : 'border-white/10 bg-white/[0.025]'}`}><button type="button" className="flex w-full items-center justify-between gap-5 p-5 text-left" onClick={() => setOpenIndex(open ? -1 : index)} aria-expanded={open}><span className="text-sm font-bold text-white">{question}</span><ChevronDown className={`size-5 shrink-0 text-cyan transition-transform ${open ? 'rotate-180' : ''}`} /></button><AnimatePresence initial={false}>{open && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }}><p className="px-5 pb-5 text-sm leading-6 text-slate-400">{answer}</p></motion.div>}</AnimatePresence></div>})}</div></div></section>
}
