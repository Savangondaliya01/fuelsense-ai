import { motion } from 'framer-motion'

type SectionHeadingProps = { eyebrow: string; title: string; description?: string; align?: 'left' | 'center' }

export default function SectionHeading({ eyebrow, title, description, align = 'center' }: SectionHeadingProps) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }} className={`max-w-2xl ${alignment}`}>
      <p className="eyebrow"><span className="size-1.5 rounded-full bg-orange" />{eyebrow}</p>
      <h2 className="display-font text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-slate-400">{description}</p>}
    </motion.div>
  )
}
