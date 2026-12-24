import React from 'react'

function Hero() {
  return (
    <div>
      <h3 className="text-green-600 text-lg py-5 px-10">Le programe</h3>
      <h1 className="text-black-900 text-4xl  px-9 font-bold ">Apprendre , pratique , livrer</h1>
      <p className="text-gray-500 py-5 px-9">trois temps fort, un meme objectif : rendre chaque etudiant autonom </p>
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-3">
            Apprendre, pratiquer, livrer.
          </h2>
          <p className="text-slate-600 text-lg">
            Trois temps forts, un même objectif : rendre chaque étudiant autonome.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 01 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-700 text-sm font-bold">
                01
              </span>
              <div className="w-11 h-11 rounded-2xl bg-slate-100 flex items-center justify-center">
                📘
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Apprendre
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Des bases JavaScript jusqu&apos;à React et Express, chaque concept est introduit avec un exemple concret.
            </p>
          </div>

          {/* Card 02 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-700 text-sm font-bold">
                02
              </span>
              <div className="w-11 h-11 rounded-2xl bg-slate-100 flex items-center justify-center">
                &lt;/&gt;
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Pratiquer
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Un mini-projet par semaine pour manipuler l&apos;environnement, écrire du code et résoudre de vrais problèmes.
            </p>
          </div>

          {/* Card 03 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-700 text-sm font-bold">
                03
              </span>
              <div className="w-11 h-11 rounded-2xl bg-slate-100 flex items-center justify-center">
                🚀
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Livrer
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Tests, README, commits réguliers : vous apprenez à présenter et partager un travail professionnel.
            </p>
          </div>
        </div>
      </div>
    </section>

    </div>
  )
}

export default Hero