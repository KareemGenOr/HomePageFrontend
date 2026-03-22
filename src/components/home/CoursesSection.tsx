import RevealSection from './RevealSection'
import guitarIcon from '../../assets/icons/guitar.svg?raw'
import pianoIcon from '../../assets/icons/piano.svg?raw'
import vocalsIcon from '../../assets/icons/vocals.svg?raw'
import drumsIcon from '../../assets/icons/drums.svg?raw'

function SvgIcon({ svg }: { svg: string }) {
  return (
    <span
      className="h-10 w-10 [&>svg]:h-full [&>svg]:w-full"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}

const COURSES = [
  {
    title: 'Guitar',
    description: 'Acoustic & Electric',
    icon: <SvgIcon svg={guitarIcon} />,
  },
  {
    title: 'Piano',
    description: 'Classical & Modern',
    icon: <SvgIcon svg={pianoIcon} />,
  },
  {
    title: 'Vocals',
    description: 'Technique & Performance',
    icon: <SvgIcon svg={vocalsIcon} />,
  },
  {
    title: 'Drums',
    description: 'Rhythm & Percussion',
    icon: <SvgIcon svg={drumsIcon} />,
  },
]

export default function CoursesSection() {
  return (
    <section id="courses" className="relative px-6 py-28 overflow-hidden">
      {/* BG accent */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-[#f4cc00]/[0.02] blur-[100px]" />

      <div className="mx-auto max-w-6xl relative z-10">
        <RevealSection>
          <div className="mb-16 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#f4cc00]/60 mb-3">What We Teach</p>
              <h2 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
                Our <span className="glow-text">Courses</span>
              </h2>
              <div className="mt-4 h-[2px] w-20 bg-gradient-to-r from-[#f4cc00] to-transparent rounded-full" />
            </div>
            <a href="#courses" className="neon-btn-outline text-xs uppercase tracking-widest">
              View All Courses
            </a>
          </div>
        </RevealSection>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {COURSES.map(({ title, icon, description }, i) => (
            <RevealSection key={title} className={`delay-${(i + 1) * 150}`}>
              <div className="glass-card group flex cursor-pointer flex-col items-center gap-5 px-6 py-12 text-center">
                {/* Icon container with pulse ring on hover */}
                <div className="relative">
                  <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#f4cc00]/15 to-[#f4cc00]/5 border border-[#f4cc00]/10 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:border-[#f4cc00]/30 group-hover:shadow-[0_0_30px_rgba(244,204,0,0.15)]">
                    <span className="text-[#f4cc00] drop-shadow-lg transition-transform duration-500 group-hover:scale-110">
                      {icon}
                    </span>
                  </div>
                  {/* Pulse ring */}
                  <div className="absolute inset-0 rounded-2xl border border-[#f4cc00]/20 opacity-0 group-hover:opacity-100 group-hover:animate-[pulse-ring_1.5s_ease-out_infinite]" />
                </div>
                <div>
                  <span className="text-sm font-bold text-white/90 group-hover:text-[#f4cc00] transition-colors duration-400 block mb-1">
                    {title}
                  </span>
                  <span className="text-[11px] text-white/30 group-hover:text-white/50 transition-colors duration-400">
                    {description}
                  </span>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  )
}
