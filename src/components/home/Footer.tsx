function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case 'facebook':
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    case 'instagram':
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      )
    case 'youtube':
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      )
    default:
      return null
  }
}

export default function Footer() {
  return (
    <footer id="contact" className="relative px-6 py-20 overflow-hidden">
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-3 mb-14">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Band<span className="glow-text">makers</span>
            </h3>
            <p className="text-sm text-white/35 leading-relaxed mb-6">
              Egypt&apos;s premier music academy — shaping the next generation of musicians across four locations.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {['facebook', 'instagram', 'youtube'].map((social) => (
                <span
                  key={social}
                  className="w-10 h-10 rounded-full border border-[#f4cc00]/10 bg-[#f4cc00]/[0.02] flex items-center justify-center text-white/30 hover:border-[#f4cc00]/40 hover:text-[#f4cc00] hover:bg-[#f4cc00]/5 hover:shadow-[0_0_15px_rgba(244,204,0,0.1)] transition-all duration-400 cursor-pointer"
                >
                  <SocialIcon name={social} />
                </span>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-[#f4cc00]/60 mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Courses', 'Teachers', 'About'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-white/35 hover:text-[#f4cc00] hover:pl-2 transition-all duration-300 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-[1px] bg-[#f4cc00] transition-all duration-300" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-[#f4cc00]/60 mb-5">Locations</h4>
            <ul className="space-y-3">
              {['New Cairo', 'Zayed', 'Zamalek', 'Sahel'].map((loc) => (
                <li key={loc} className="flex items-center gap-3 text-sm text-white/35 group hover:text-white/60 transition-colors duration-300">
                  <span className="w-2 h-2 rounded-full bg-[#f4cc00]/30 group-hover:bg-[#f4cc00]/60 group-hover:shadow-[0_0_8px_rgba(244,204,0,0.3)] transition-all duration-300" />
                  {loc}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="gradient-line mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">
            &copy; {new Date().getFullYear()} Bandmakers Music Academy. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            Crafted with <span className="text-[#f4cc00]/50">&hearts;</span> for music lovers
          </p>
        </div>
      </div>
    </footer>
  )
}
