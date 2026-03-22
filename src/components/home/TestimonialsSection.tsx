import RevealSection from './RevealSection'
import backgroundImg from '../../assets/images/background.png'

const TESTIMONIALS = [
  {
    quote:
      'BandMakers Academy is amazing! The instructors are super talented and the environment is very encouraging. My son has learned so much and is now playing in a band. Highly recommend.',
    author: 'Ahmed S.',
    role: 'Parent',
  },
  {
    quote:
      'The best decision we made for our daughter. She started with zero experience and within months she was performing on stage. Incredible teachers!',
    author: 'Nadia K.',
    role: 'Parent',
  },
]

export default function TestimonialsSection() {
  return (
    <section id="about" className="relative px-6 py-28 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#f4cc00]/[0.015] blur-[100px]" />

      <div className="mx-auto max-w-6xl relative z-10">
        <RevealSection>
          <div className="mb-16 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#f4cc00]/60 mb-3">What They Say</p>
            <h2 className="text-3xl sm:text-5xl font-bold text-white">
              Student <span className="glow-text">Testimonials</span>
            </h2>
            <div className="mt-4 mx-auto h-[2px] w-20 bg-gradient-to-r from-transparent via-[#f4cc00] to-transparent rounded-full" />
          </div>
        </RevealSection>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left — immersive image panel */}
          <RevealSection>
            <div className="relative h-full min-h-80 overflow-hidden rounded-2xl border border-[#f4cc00]/10 group">
              <img
                src={backgroundImg}
                alt="Music studio"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                style={{ filter: 'brightness(0.2) saturate(0.3) sepia(0.4)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#f4cc00]/5 to-black/50" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  {/* Animated music note */}
                  <div className="relative mx-auto mb-6">
                    <div className="w-24 h-24 rounded-full border-2 border-[#f4cc00]/20 flex items-center justify-center animate-border-glow">
                      <svg className="w-10 h-10 text-[#f4cc00] animate-float" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                      </svg>
                    </div>
                    {/* Rotating outer circle */}
                    <div className="absolute -inset-3 rounded-full border border-dashed border-[#f4cc00]/10 animate-rotate-slow" />
                  </div>
                  <p className="text-[#f4cc00]/60 text-lg font-bold">500+</p>
                  <p className="text-white/30 text-xs font-medium uppercase tracking-[0.25em] mt-1">Happy Students</p>
                </div>
              </div>
            </div>
          </RevealSection>

          {/* Right — quote cards */}
          <div className="flex flex-col gap-6">
            {TESTIMONIALS.map(({ quote, author, role }, i) => (
              <RevealSection key={author} className={`delay-${(i + 1) * 200}`}>
                <div className="glass-card px-7 py-7 group">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <svg key={j} className="w-4 h-4 text-[#f4cc00]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>

                  {/* Quote */}
                  <div className="relative">
                    <span className="absolute -top-2 -left-1 text-4xl font-black text-[#f4cc00]/15 select-none">&ldquo;</span>
                    <p className="text-sm leading-relaxed text-white/50 group-hover:text-white/70 transition-colors duration-500 pl-4">
                      {quote}
                    </p>
                  </div>

                  {/* Author */}
                  <div className="mt-5 flex items-center gap-3 pt-4 border-t border-[#f4cc00]/5">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f4cc00]/20 to-[#f4cc00]/5 border border-[#f4cc00]/15 flex items-center justify-center group-hover:border-[#f4cc00]/30 transition-colors duration-400">
                      <span className="text-sm font-bold text-[#f4cc00]">{author[0]}</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white/90">{author}</p>
                      <p className="text-[11px] text-white/30">{role}</p>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
