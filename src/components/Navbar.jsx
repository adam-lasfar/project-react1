import React from 'react'

function Navbar() {
  return (
    <div>
      <section className="bg-gradient-to-br from-[#0f2f2b] via-[#123c36] to-[#0b201d] flex text-white py-14 px-6">
      <div className="max-w-6xl mx-auto rounded-3xl border border-white/15 bg-white/5 p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-emerald-300 mb-4">
              PROJET DU SPRINT 02
            </p>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-5">
              Une landing page en React.
            </h2>

            <p className="text-slate-200 text-base sm:text-lg leading-relaxed mb-7 max-w-2xl">
              Composez une page responsive à partir de composants réutilisables :
              Header, Hero, FeatureCard, CTA et Footer.
            </p>

            {/* Tags / Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
              <div className="flex items-center gap-2.5 rounded-xl bg-white/10 border border-white/10 px-4 py-2.5 text-sm font-medium">
                <span className="text-emerald-300">✓</span>
                <span>Vite + React</span>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl bg-white/10 border border-white/10 px-4 py-2.5 text-sm font-medium">
                <span className="text-emerald-300">✓</span>
                <span>JSX &amp; props</span>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl bg-white/10 border border-white/10 px-4 py-2.5 text-sm font-medium">
                <span className="text-emerald-300">✓</span>
                <span>CSS responsive</span>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl bg-white/10 border border-white/10 px-4 py-2.5 text-sm font-medium">
                <span className="text-emerald-300">✓</span>
                <span>Livraison Github</span>
              </div>
            </div>
          </div>

          {/* Right Code Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#091514] border border-white/15 overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
                </div>
                <span className="text-[11px] font-mono tracking-wider text-slate-400 uppercase">
                  APP.JSX
                </span>
              </div>

              <pre className="p-5 text-sm font-mono leading-7 overflow-x-auto text-slate-200">
                <code>
                  <span className="text-slate-500">
                    {'<!-- Une page, des composants -->'}
                  </span>
                  {'\n'}
                  <span className="text-emerald-300">&lt;Header /&gt;</span>
                  {'\n'}
                  <span className="text-sky-300">&lt;main&gt;</span>
                  {'\n'}
                  {'  '}
                  <span className="text-emerald-300">&lt;Hero /&gt;</span>
                  {'\n'}
                  {'  '}
                  <span className="text-emerald-300">&lt;Program /&gt;</span>
                  {'\n'}
                  {'  '}
                  <span className="text-emerald-300">&lt;Project /&gt;</span>
                  {'\n'}
                  {'  '}
                  <span className="text-emerald-300">&lt;CTA /&gt;</span>
                  {'\n'}
                  <span className="text-sky-300">&lt;/main&gt;</span>
                  {'\n'}
                  <span className="text-emerald-300">&lt;Footer /&gt;</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  
    </div>
  )
}

export default Navbar