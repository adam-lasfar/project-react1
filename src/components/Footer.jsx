import React from 'react'

function Footer() {
  return (
    <div>
      <footer className="bg-white border-t border-slate-200">
      <div className="max-w-[1120px] mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left: Brand */}
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-md bg-slate-900 text-white text-xs font-bold flex items-center justify-center">
            N.
          </span>
          <span className="text-sm font-semibold text-slate-900">
            NAJM / Sprint Hub
          </span>
        </div>

        {/* Center: Copyright */}
        <p className="text-xs text-slate-500 text-center">
          © 2026 NAJM — Formation web G1 &amp; G2
        </p>

        {/* Right: Links */}
        <nav className="flex items-center gap-5 text-xs text-slate-500">
          <a href="#programme" className="hover:text-slate-900 transition-colors">
            Programme
          </a>
          <a href="#projet" className="hover:text-slate-900 transition-colors">
            Projet
          </a>
          <a href="#contact" className="hover:text-slate-900 transition-colors">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  
    </div>
  )
}

export default Footer