import RevealSection from './RevealSection'

export default function EventSection() {
  return (
    <section id="events" className="relative px-6 py-28 overflow-hidden">
      {/* Warm glow background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0a00] via-black to-[#0a0a00]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#f4cc00]/[0.03] blur-[120px]" />

      {/* Decorative snowflakes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-white/[0.04] text-2xl"
            style={{
              left: `${8 + (i * 7.5) % 90}%`,
              top: `${10 + (i * 13) % 80}%`,
              animation: `float ${6 + (i % 4) * 2}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            ✦
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-4xl relative z-10">
        <RevealSection>
          <div className="text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#f4cc00]/40" />
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#f4cc00]/60">
                Upcoming Event
              </p>
              <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#f4cc00]/40" />
            </div>
          </div>
        </RevealSection>

        <RevealSection className="delay-200">
          <div className="glass-card relative overflow-hidden px-8 py-14 sm:px-14 sm:py-16 text-center group">
            {/* Corner accents */}
            <div className="absolute top-4 left-4 w-12 h-12 border-t border-l border-[#f4cc00]/15 rounded-tl-xl" />
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b border-r border-[#f4cc00]/15 rounded-br-xl" />

            {/* Event icon */}
            <div className="mx-auto mb-8 w-20 h-20 rounded-full bg-gradient-to-br from-[#f4cc00]/15 to-[#f4cc00]/5 border border-[#f4cc00]/20 flex items-center justify-center group-hover:border-[#f4cc00]/40 group-hover:shadow-[0_0_30px_rgba(244,204,0,0.1)] transition-all duration-500">
              <svg className="w-9 h-9 text-[#f4cc00]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
              </svg>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4 leading-tight">
              Join Our <span className="glow-text">Christmas Show</span> 🎄
            </h2>

            <p className="text-white/40 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-4">
              Come celebrate the holiday season with Bandmakers Academy! Our students take the stage for a night of live music, festive energy, and unforgettable performances.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mb-10 mt-8">
              <div className="flex items-center gap-2 text-sm text-white/50">
                <svg className="w-4 h-4 text-[#f4cc00]/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                December 22, 2026
              </div>
              <div className="flex items-center gap-2 text-sm text-white/50">
                <svg className="w-4 h-4 text-[#f4cc00]/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                7:00 PM
              </div>
              <div className="flex items-center gap-2 text-sm text-white/50">
                <svg className="w-4 h-4 text-[#f4cc00]/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                New Cairo Branch
              </div>
            </div>

            <a href="#contact" className="neon-btn text-sm uppercase tracking-widest">
              Reserve Your Spot
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </RevealSection>
      </div>
    </section>
  )
}
