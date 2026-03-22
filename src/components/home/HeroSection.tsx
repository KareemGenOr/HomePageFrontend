import { useState, useEffect } from 'react'
import backgroundImg from '../../assets/images/background.png'

const ROTATING_WORDS = ['Your Sound', 'Your Rhythm', 'Your Voice', 'Your Stage']

function useRotatingWord(words: string[], intervalMs = 2800) {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length)
        setVisible(true)
      }, 400)
    }, intervalMs)
    return () => clearInterval(id)
  }, [words.length, intervalMs])

  return { word: words[index], visible }
}

function GoldParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {Array.from({ length: 35 }).map((_, i) => {
        const size = 1 + Math.random() * 3
        return (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              background: `radial-gradient(circle, rgba(244,204,0,${0.3 + Math.random() * 0.4}), transparent)`,
              left: `${Math.random() * 100}%`,
              top: `${100 + Math.random() * 20}%`,
              animation: `particle-float ${8 + Math.random() * 12}s linear infinite`,
              animationDelay: `${Math.random() * 10}s`,
            }}
          />
        )
      })}
    </div>
  )
}

function SoundWave() {
  const halfBars = [0.2, 0.35, 0.55, 0.45, 0.75, 0.6, 0.9, 0.7, 1, 0.85, 0.65, 0.95, 0.5]
  const bars = [...halfBars, ...halfBars.slice(0, -1).reverse()]
  return (
    <div className="relative" aria-hidden="true">
      {/* Main wave */}
      <div className="flex items-center justify-center gap-[2px] h-10">
        {bars.map((scale, i) => (
          <div
            key={i}
            className="w-[2px] rounded-full origin-center"
            style={{
              height: `${scale * 100}%`,
              background: `linear-gradient(to top, rgba(244,204,0,0.05), rgba(244,204,0,${0.25 + scale * 0.55}))`,
              animation: `soundwave-pulse 1.6s cubic-bezier(0.4, 0, 0.6, 1) infinite alternate`,
              animationDelay: `${i * 0.05}s`,
            }}
          />
        ))}
      </div>
      {/* Glow reflection underneath */}
      <div
        className="flex items-start justify-center gap-[2px] h-5 opacity-20"
        style={{ transform: 'scaleY(-1)', filter: 'blur(2px)', maskImage: 'linear-gradient(to bottom, white, transparent)' }}
      >
        {bars.map((scale, i) => (
          <div
            key={i}
            className="w-[2px] rounded-full origin-center"
            style={{
              height: `${scale * 100}%`,
              background: `linear-gradient(to top, transparent, rgba(244,204,0,${0.2 + scale * 0.3}))`,
              animation: `soundwave-pulse 1.6s cubic-bezier(0.4, 0, 0.6, 1) infinite alternate`,
              animationDelay: `${i * 0.05}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default function HeroSection() {
  const { word, visible } = useRotatingWord(ROTATING_WORDS)

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background image */}
      <img
        src={backgroundImg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center scale-110"
        style={{ filter: 'brightness(0.1) saturate(0.25) sepia(0.35)' }}
      />

      {/* Vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, rgba(0,0,0,0.7) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black" />
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(244,204,0,0.07) 0%, transparent 70%)',
        }}
      />

      {/* Warm spotlight */}
      <div
        className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] sm:w-[1000px] sm:h-[550px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(244,204,0,0.05) 0%, rgba(244,204,0,0.02) 40%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Anamorphic lens flare */}
      <div
        className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[2px] pointer-events-none animate-fade-in delay-600"
        style={{
          background: 'linear-gradient(90deg, transparent 10%, rgba(244,204,0,0.03) 30%, rgba(244,204,0,0.08) 48%, rgba(255,240,150,0.12) 50%, rgba(244,204,0,0.08) 52%, rgba(244,204,0,0.03) 70%, transparent 90%)',
          filter: 'blur(1px)',
        }}
        aria-hidden="true"
      />

      {/* Staff lines */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-[0.025]" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="w-[85%] max-w-3xl h-[1px] bg-[#f4cc00]"
            style={{ marginBottom: i < 4 ? '16px' : 0 }}
          />
        ))}
      </div>

      {/* Floating gold particles */}
      <GoldParticles />

      {/* Content */}
      <div className="relative z-10 px-6 pt-20 pb-32 text-center max-w-4xl mx-auto">
        {/* Lead-in badge with shimmer */}
        <div className="animate-fade-up">
          <div className="shimmer-badge inline-flex items-center gap-2.5 mb-8 px-5 py-2.5 rounded-full border border-[#f4cc00]/10 bg-[#f4cc00]/[0.03] backdrop-blur-sm">
            <svg className="w-3.5 h-3.5 text-[#f4cc00]/70 animate-float" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ animationDuration: '3s' }}>
              <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6Z" />
            </svg>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#f4cc00]/70">
              Guitar · Piano · Vocals · Drums · Bass
            </p>
          </div>
        </div>

        {/* Main title with rotating word */}
        <h1 className="animate-slide-up-bounce delay-200 font-extrabold leading-[0.92] tracking-tight">
          <span className="block h-[1.15em] text-4xl sm:text-5xl lg:text-7xl font-extralight tracking-[0.08em] uppercase overflow-hidden">
            <span
              className={`inline-block transition-all duration-400 ${
                visible
                  ? 'opacity-100 translate-y-0 blur-0'
                  : 'opacity-0 -translate-y-3 blur-[2px]'
              }`}
              style={{
                color: 'rgba(255,255,255,0.2)',
                textShadow: '0 0 80px rgba(244,204,0,0.08)',
              }}
            >
              {word}
            </span>
          </span>
          <span className="relative block text-6xl sm:text-7xl lg:text-[8.5rem] mt-2 leading-none">
            <span className="hero-glow-text">Starts Here</span>
          </span>
        </h1>

        {/* Soundwave divider with reflection */}
        <div className="animate-fade-in delay-400 mx-auto mt-10 mb-8">
          <SoundWave />
        </div>

        <p className="animate-fade-up delay-400 text-base sm:text-lg text-white/45 font-light max-w-lg mx-auto leading-relaxed">
          <span className="text-[#f4cc00]/90 font-semibold">Bandmakers Academy</span> —
          where beginners find their rhythm, bands find their groove, and every
          lesson moves you closer to the stage.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-up delay-600 mt-12 flex flex-wrap items-center justify-center gap-5">
          <a href="#courses" className="neon-btn neon-btn-pulse group text-sm uppercase tracking-widest">
            <svg className="w-4 h-4 transition-transform group-hover:scale-110" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
            Start Playing
          </a>
          <a href="#contact" className="neon-btn-outline text-sm uppercase tracking-widest">
            Book a Free Trial
          </a>
        </div>

        {/* Location badges */}
        <div className="animate-fade-up delay-800 mt-16 flex flex-wrap justify-center gap-3">
          {['New Cairo', 'Zayed', 'Zamalek', 'Sahel'].map((loc, i) => (
            <span
              key={loc}
              className="group relative px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#f4cc00]/10 text-[#f4cc00]/40 bg-[#f4cc00]/[0.02] backdrop-blur-sm hover:border-[#f4cc00]/40 hover:text-[#f4cc00]/80 hover:bg-[#f4cc00]/[0.06] transition-all duration-500 cursor-default"
              style={{ animationDelay: `${0.8 + i * 0.1}s` }}
            >
              <span className="absolute left-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#f4cc00]/30 group-hover:bg-[#f4cc00]/60 transition-colors" />
              <span className="ml-2">{loc}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in delay-1000">
        <a href="#stats" className="flex flex-col items-center gap-2 text-[#f4cc00]/25 hover:text-[#f4cc00]/50 transition-colors group">
          <span className="text-[10px] uppercase tracking-[0.3em] font-medium group-hover:tracking-[0.4em] transition-all">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-current flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-current animate-float" />
          </div>
        </a>
      </div>
    </section>
  )
}
