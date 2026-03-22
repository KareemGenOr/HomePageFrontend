import RevealSection from './RevealSection'

export default function CtaSection() {
  return (
    <section className="relative px-6 py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#f4cc00]/[0.025] blur-[120px]" />

      {/* Decorative corner accents */}
      <div className="absolute top-10 left-10 w-20 h-20 border-t border-l border-[#f4cc00]/10 rounded-tl-2xl" />
      <div className="absolute bottom-10 right-10 w-20 h-20 border-b border-r border-[#f4cc00]/10 rounded-br-2xl" />

      <RevealSection>
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#f4cc00]/40" />
            <span className="w-2 h-2 rotate-45 bg-[#f4cc00]/30" />
            <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#f4cc00]/40" />
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to <span className="glow-text">Start Your Journey</span>?
          </h2>
          <p className="text-white/40 mb-12 leading-relaxed text-lg">
            Join hundreds of students who have transformed their musical abilities at Bandmakers Academy. Your stage awaits.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#contact" className="neon-btn text-sm uppercase tracking-widest">
              Get Started Today
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="#about" className="neon-btn-outline text-sm uppercase tracking-widest">
              Learn More
            </a>
          </div>
        </div>
      </RevealSection>
    </section>
  )
}
