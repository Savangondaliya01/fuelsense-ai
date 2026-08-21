import { motion } from 'framer-motion'
import { BarChart3, ClipboardList, CreditCard, Database, Fuel, ReceiptText, UsersRound, UserRoundCheck } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'

const features = [
  { icon: Fuel, title: 'Fuel Inventory', text: 'Track tank levels, reconciliations, delivery intake, and automated refill alerts.' },
  { icon: CreditCard, title: 'Sales Management', text: 'Monitor every sale, nozzle, payment method, and shift in real time.' },
  { icon: ClipboardList, title: 'Purchase Tracking', text: 'Centralize supplier orders, invoices, purchase costs, and delivery history.' },
  { icon: UsersRound, title: 'Customer Management', text: 'Build loyalty with customer profiles, credit controls, and purchase insights.' },
  { icon: UserRoundCheck, title: 'Attendance', text: 'Coordinate staff shifts, attendance records, permissions, and payroll inputs.' },
  { icon: BarChart3, title: 'AI Analytics', text: 'Turn daily operational data into clear forecasts and actionable recommendations.' },
  { icon: ReceiptText, title: 'Reports', text: 'Generate export-ready financial, sales, inventory, and compliance reports.' },
  { icon: Database, title: 'Expense Tracking', text: 'Keep station expenses organized with clear categorization and audit trails.' },
]

export default function Features() {
  return <section id="features" className="section-space"><div className="section-wrap"><SectionHeading eyebrow="One connected platform" title="Everything your station needs to move faster" description="Purpose-built tools that keep fuel operations accurate, visible, and ready for what comes next." /><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{features.map((feature, index) => { const Icon = feature.icon; return <motion.article key={feature.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: (index % 4) * 0.07 }} whileHover={{ y: -6 }} className="group relative overflow-hidden rounded-xl p-px"><div className="absolute inset-0 bg-gradient-to-br from-cyan/45 via-white/5 to-orange/45 opacity-70 transition-opacity group-hover:opacity-100" /><div className="relative h-full rounded-[11px] bg-[#0b192a] p-5"><span className="grid size-11 place-items-center rounded-lg bg-orange/10 text-orange transition duration-300 group-hover:bg-orange group-hover:text-white"><Icon className="size-5" /></span><h3 className="display-font mt-5 text-base font-bold text-white">{feature.title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{feature.text}</p></div></motion.article>})}</div></div></section>
}
