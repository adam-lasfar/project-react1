import React from 'react'

function Header() {
  return (
   <header className="w-full bg-[#f5f6f7] border-b border-gray-100 shadow-sm">
  <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">

    {/* LOGO */}
    <a href="#" className="flex items-center gap-3 select-none">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-700 text-lg font-bold text-white shadow-sm">
        N.
      </div>

      <div className="flex flex-col leading-tight">
        <span className="text-base font-extrabold tracking-tight text-[#1c1f1d] sm:text-lg">
          NAJM / Sprint Hub
        </span>
        <span className="mt-0.5 text-xs font-medium text-[#6b706d] sm:text-sm">
          Formation web • G1 &amp; G2
        </span>
      </div>
    </a>

    {/* NAVIGATION */}
    <nav className="flex flex-wrap items-center justify-between gap-3 sm:justify-end sm:gap-6 md:gap-8">

      <a href="#programme"
        className="text-xs font-medium text-[#555a57] transition-colors hover:text-[#1c1f1d] sm:text-sm">
        Programme
      </a>

      <a href="#projet"
        className="text-xs font-medium text-[#555a57] transition-colors hover:text-[#1c1f1d] sm:text-sm">
        Projet
      </a>

      <a href="#contact"
        className="text-xs font-medium text-[#555a57] transition-colors hover:text-[#1c1f1d] sm:text-sm">
        Contact
      </a>

      <button
        type="button"
        className="rounded-xl bg-green-800 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#171918] cursor-pointer sm:px-5 sm:py-2.5 sm:text-sm"
      >
        Rejoindre
      </button>

    </nav>
  </div>
</header>
    
  )
}

export default Header