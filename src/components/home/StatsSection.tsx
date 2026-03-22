import { useEffect, useRef, useState } from 'react'
import RevealSection from './RevealSection'

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 2000
          const step = target / (duration / 16)
          let current = 0
          const timer = setInterval(() => {
            current += step
            if (current >= target) {
              current = target
              clearInterval(timer)
            }
            setCount(Math.floor(current))
          }, 16)
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref}>{count}{suffix}</span>
}

const STATS = [
  { label: 'Students', value: 500, suffix: '+' },
  { label: 'Instructors', value: 15, suffix: '+' },
  { label: 'Courses', value: 20, suffix: '+' },
  { label: 'Locations', value: 4, suffix: '' },
]

export default function StatsSection() {
  return (
    <section className="relative bg-[#0a0a0a] border-y border-[#f4cc00]/5">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {STATS.map(({ label, value, suffix }, i) => (
            <RevealSection key={label} className={`delay-${(i + 1) * 100}`}>
              <div className="text-center group">
                <p className="text-3xl sm:text-4xl font-black text-[#f4cc00] tracking-tight">
                  <AnimatedCounter target={value} suffix={suffix} />
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-white/30 group-hover:text-white/50 transition-colors duration-500">
                  {label}
                </p>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  )
}
