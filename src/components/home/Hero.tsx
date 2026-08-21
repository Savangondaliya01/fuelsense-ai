import { motion } from 'framer-motion'
import { ArrowRight, BarChart3, Bot, Droplets, Play, TrendingUp, WalletCards } from 'lucide-react'

const chartBars = [38, 54, 44, 70, 58, 86, 77, 96, 74, 91, 100, 88]

function DashboardPreview() {
  return (
    <motion.div initial={{ opacity: 0, x: 36, scale: 0.96 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 0.8, delay: 0.25 }} className="relative mx-auto w-full max-w-[620px] lg:mr-0">
      <div className="absolute -right-4 top-8 h-44 w-44 rounded-full bg-cyan/15 blur-3xl" />
      <div className="absolute -left-6 bottom-0 h-40 w-40 rounded-full bg-orange/15 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0b1a2c]/90 p-3 shadow-2xl shadow-black/35 backdrop-blur-xl sm:p-4">
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2"><span className="grid size-7 place-items-center rounded-md bg-orange"><Droplets className="size-4" /></span><span className="text-xs font-bold">Overview</span></div>
          <div className="flex gap-1.5"><span className="size-2 rounded-full bg-slate-600" /><span className="size-2 rounded-full bg-slate-600" /><span className="size-2 rounded-full bg-slate-600" /></div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.035] p-3"><p className="text-[10px] text-slate-400">Today's Revenue</p><p className="mt-1 text-base font-bold">$12,480</p><p className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-cyan"><TrendingUp className="size-3" /> 18.5%</p></div>
          <div className="rounded-xl border border-white/10 bg-white/[0.035] p-3"><p className="text-[10px] text-slate-400">Fuel Sold</p><p className="mt-1 text-base font-bold">8,254 L</p><p className="mt-1 text-[10px] font-semibold text-orange">+ 642 L today</p></div>
          <div className="col-span-2 hidden rounded-xl border border-white/10 bg-white/[0.035] p-3 sm:col-span-1 sm:block"><p className="text-[10px] text-slate-400">Active Customers</p><p className="mt-1 text-base font-bold">1,842</p><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[76%] rounded-full bg-cyan" /></div></div>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-[1.55fr_1fr]">
          <div className="rounded-xl border border-white/10 bg-white/[0.035] p-3">
            <div className="flex items-center justify-between"><div><p className="text-xs font-bold">Sales overview</p><p className="mt-0.5 text-[10px] text-slate-400">Weekly performance</p></div><BarChart3 className="size-4 text-cyan" /></div>
            <div className="mt-4 flex h-28 items-end gap-1.5 sm:gap-2">{chartBars.map((height, index) => <motion.span key={index} initial={{ height: 0 }} animate={{ height: `${height}%` }} transition={{ duration: 0.6, delay: 0.45 + index * 0.04 }} className={`min-w-0 flex-1 rounded-t-sm ${index > 8 ? 'bg-orange' : 'bg-cyan/75'}`} />)}</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.035] p-3"><div className="flex items-center gap-2"><span className="grid size-7 place-items-center rounded-lg bg-orange/15 text-orange"><WalletCards className="size-4" /></span><p className="text-xs font-bold">Fuel stock</p></div>{[['Diesel', '78%', 'bg-cyan', 'w-[78%]'], ['Petrol', '62%', 'bg-orange', 'w-[62%]'], ['CNG', '89%', 'bg-emerald-400', 'w-[89%]']].map(([name, level, color, width]) => <div className="mt-3" key={name}><div className="flex justify-between text-[10px]"><span className="text-slate-400">{name}</span><span>{level}</span></div><div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10"><div className={`h-full rounded-full ${color} ${width}`} /></div></div>)}</div>
        </div>
      </div>
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -left-5 top-[20%] hidden rounded-xl border border-cyan/25 bg-[#10243a]/95 p-3 shadow-xl backdrop-blur-xl sm:block"><div className="flex items-center gap-2"><span className="grid size-8 place-items-center rounded-lg bg-cyan/15 text-cyan"><Bot className="size-4" /></span><div><p className="text-[10px] font-bold">AI insight</p><p className="text-[9px] text-slate-400">Sales trending up</p></div></div></motion.div>
      <motion.div animate={{ y: [0, 9, 0] }} transition={{ duration: 4.5, repeat: Infinity, delay: 0.5 }} className="absolute -bottom-5 right-5 rounded-xl border border-orange/25 bg-[#10243a]/95 px-3 py-2.5 shadow-xl backdrop-blur-xl"><p className="text-[9px] text-slate-400">Fuel level</p><div className="mt-1.5 flex items-center gap-2"><div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[82%] rounded-full bg-orange" /></div><span className="text-xs font-bold">82%</span></div></motion.div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden pb-20 pt-32 sm:pb-24 sm:pt-40 lg:min-h-[780px] lg:pb-28">
      <div className="absolute inset-0 -z-20 bg-grid bg-[size:54px_54px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
      <div className="absolute left-[15%] top-20 -z-10 h-80 w-80 rounded-full bg-orange/10 blur-3xl" />
      <div className="absolute right-[5%] top-40 -z-10 h-72 w-72 rounded-full bg-cyan/10 blur-3xl" />
      <div className="section-wrap grid items-center gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
        <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan/20 bg-cyan/10 px-3 py-1.5 text-xs font-bold text-cyan"><span className="size-1.5 rounded-full bg-cyan animate-pulse-soft" /> Intelligent operations platform</div>
          <h1 className="display-font max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[58px]">AI Powered Smart <span className="text-orange">Fuel Management</span> System</h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-400 sm:text-lg">Manage fuel inventory, sales, purchases, customer records, attendance, reports, analytics, and business operations from one intelligent platform.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href="#contact" className="primary-button px-6 py-3.5">Get Started <ArrowRight className="size-4" /></a><a href="#dashboard" className="secondary-button px-6 py-3.5"><Play className="size-4 fill-current" /> Live Demo</a></div>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-400"><span className="flex items-center gap-2"><span className="grid size-5 place-items-center rounded-full bg-cyan/10 text-cyan">✓</span> No setup fees</span><span className="flex items-center gap-2"><span className="grid size-5 place-items-center rounded-full bg-cyan/10 text-cyan">✓</span> Setup in minutes</span></div>
        </motion.div>
        <DashboardPreview />
      </div>
    </section>
  )
}
