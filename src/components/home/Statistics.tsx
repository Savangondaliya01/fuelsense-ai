import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Activity, Building2, CircleGauge, ShieldCheck } from 'lucide-react'
import { useEffect, useRef } from 'react'

type CountUpProps = { value: number; suffix: string }
function CountUp({ value, suffix }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const count = useMotionValue(0)
  const spring = useSpring(count, { duration: 1600, bounce: 0 })
  const rounded = useTransform(spring, (latest) => `${value % 1 === 0 ? Math.round(latest).toLocaleString() : latest.toFixed(1)}${suffix}`)
  useEffect(() => { if (inView) count.set(value) }, [count, inView, value])
  return <motion.span ref={ref}>{rounded}</motion.span>
}

const stats = [
  { icon: Building2, value: 500, suffix: '+', label: 'Fuel Stations' },
  { icon: Activity, value: 1, suffix: ' Million+', label: 'Transactions' },
  { icon: ShieldCheck, value: 99.9, suffix: '%', label: 'Uptime' },
  { icon: CircleGauge, value: 24, suffix: '/7', label: 'AI Monitoring' },
]

export default function Statistics() {
  return <section className="border-y border-white/10 bg-white/[0.025]"><div className="section-wrap grid grid-cols-2 divide-x divide-y divide-white/10 md:grid-cols-4 md:divide-y-0">{stats.map((stat, index) => { const Icon = stat.icon; return <motion.div key={stat.label} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="flex items-center gap-3 px-3 py-7 sm:px-6"><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-orange/10 text-orange"><Icon className="size-5" /></span><div><p className="display-font text-xl font-extrabold text-white sm:text-2xl"><CountUp value={stat.value} suffix={stat.suffix} /></p><p className="mt-0.5 text-xs text-slate-400">{stat.label}</p></div></motion.div>})}</div></section>
}
