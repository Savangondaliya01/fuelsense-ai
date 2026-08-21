import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'

const testimonials = [
  { name: 'Arjun Mehta', station: 'Mehta Fuel Point, Ahmedabad', initials: 'AM', color: 'bg-orange', review: 'FuelSense AI changed how we run our station. I can see sales, stock, and staff activity before I even get to the office.' },
  { name: 'Priya Shah', station: 'Shah Energy, Surat', initials: 'PS', color: 'bg-cyan', review: 'The real-time reporting has made our daily reconciliation much faster. The team picked it up immediately and the insights are genuinely useful.' },
  { name: 'Rohan Patel', station: 'Highway Service Hub, Vadodara', initials: 'RP', color: 'bg-emerald-500', review: 'From inventory alerts to customer records, everything is finally in one place. It feels built for the reality of station operations.' },
]

export default function Testimonials() {
  return <section className="section-space border-y border-white/10 bg-white/[0.018]"><div className="section-wrap"><SectionHeading eyebrow="Trusted by operators" title="Built around the work that matters" /><div className="mt-12 grid gap-4 lg:grid-cols-3">{testimonials.map((item, index) => <motion.figure key={item.name} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="glass-card relative rounded-xl p-6"><Quote className="absolute right-5 top-5 size-7 text-orange/25" /><div className="flex gap-1 text-orange">{Array.from({ length: 5 }, (_, star) => <Star key={star} className="size-3.5 fill-current" />)}</div><blockquote className="mt-5 text-sm leading-7 text-slate-300">“{item.review}”</blockquote><figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5"><span className={`grid size-10 place-items-center rounded-full ${item.color} text-xs font-bold text-white`}>{item.initials}</span><div><p className="text-sm font-bold text-white">{item.name}</p><p className="mt-0.5 text-xs text-slate-400">{item.station}</p></div></figcaption></motion.figure>)}</div></div></section>
}
