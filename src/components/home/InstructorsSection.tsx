import RevealSection from './RevealSection'

const INSTRUCTORS = [
  { name: 'Mohamed Abbas', instrument: 'Guitar', photo: 'https://i.pravatar.cc/400?img=51' },
  { name: 'Pasant Magdy', instrument: 'Vocal', photo: 'https://i.pravatar.cc/400?img=32' },
  { name: 'Ahmed Ehab', instrument: 'Piano', photo: 'https://i.pravatar.cc/400?img=52' },
  { name: 'Maged Botros', instrument: 'Drums', photo: 'https://i.pravatar.cc/400?img=59' },
]

export default function InstructorsSection() {
  return (
    <section id="teachers" className="relative px-6 py-28 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#f4cc00]/[0.015] blur-[100px]" />

      <div className="mx-auto max-w-6xl relative z-10">
        <RevealSection>
          <div className="mb-16 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#f4cc00]/60 mb-3">Expert Musicians</p>
              <h2 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
                Meet Our <span className="glow-text">Instructors</span>
              </h2>
              <div className="mt-4 h-[2px] w-20 bg-gradient-to-r from-[#f4cc00] to-transparent rounded-full" />
            </div>
            <a href="#teachers" className="neon-btn-outline text-xs uppercase tracking-widest">
              View All
            </a>
          </div>
        </RevealSection>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {INSTRUCTORS.map(({ name, instrument, photo }, i) => (
            <RevealSection key={name} className={`delay-${(i + 1) * 150}`}>
              <div className="glass-card group overflow-hidden cursor-pointer">
                {/* Photo */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={photo}
                    alt={name}
                    className="h-full w-full object-cover object-top transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                  />
                  {/* Dark-to-gold gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-70" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#f4cc00]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-600" />

                  {/* Instrument badge */}
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-[#f4cc00]/20 text-[10px] font-bold uppercase tracking-wider text-[#f4cc00]/70 opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-2 group-hover:translate-y-0">
                    {instrument}
                  </div>
                </div>

                {/* Info */}
                <div className="px-5 py-4 border-t border-[#f4cc00]/5">
                  <p className="font-bold text-white group-hover:text-[#f4cc00] transition-colors duration-400">{name}</p>
                  <p className="text-[11px] text-white/30 mt-1 uppercase tracking-[0.15em]">{instrument} Instructor</p>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  )
}
