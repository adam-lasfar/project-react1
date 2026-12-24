import React from 'react'

function Body() {
  return (
    <div>
        <header className="mx-6"> 
        <p>
            formation web , 2026.2027
        </p>
        <h1 className="text-6xl font-bold text-green-950">Une semaine.</h1>
        <h2 className="text-6xl font-bold text-green-950">Un sprint. Un project</h2>
        <br />
        <p className="text-[#B7B09E]">Aprenar en constrisent chaque semaine , un nouveau difi  pour passer du javascript a un apliction react complet</p>
        <br />
        </header>
<div className="flex items-center gap-5">
  <button className="rounded-xl bg-[#262a28] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#171918]">
    Découvrir le programme
  </button>

  <button className="rounded-xl border border-neutral-300 bg-transparent px-6 py-3 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-100">
    Voir le projet React
  </button>
 <section className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-10 px-6 py-16 md:flex-row">
  
  <div className="flex-1">
    <h1 className="text-5xl font-extrabold text-neutral-900">
    </h1>
    <p className="mt-4 text-neutral-600">
     
    </p>
  </div>

 
  <div className="w-full max-w-md rounded-3xl bg-[#263834] p-7 text-white shadow-xl">
  
    <div className="flex items-center justify-between">
      <span className="text-xs font-bold uppercase tracking-widest text-neutral-300">
        LE PROGRAMME EN CHIFFRES
      </span>
      <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-neutral-200">
        G1 &amp; G2
      </span>
    </div>

 
    <div className="mt-6 grid grid-cols-3 gap-3">
      <div className="rounded-2xl bg-white/10 p-4">
        <div className="text-3xl font-bold">7</div>
        <div className="mt-1 text-xs text-neutral-300">sprints</div>
      </div>

      <div className="rounded-2xl bg-white/10 p-4">
        <div className="text-3xl font-bold">5</div>
        <div className="mt-1 text-xs text-neutral-300">jours / sprint</div>
      </div>

      <div className="rounded-2xl bg-white/10 p-4">
        <div className="text-3xl font-bold">2</div>
        <div className="mt-1 text-xs text-neutral-300">groupes</div>
      </div>
    </div>

    
    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-neutral-300">
      <span>Projet du sprint 02</span>
      <span className="font-semibold text-white">Landing page React</span>
    </div>
  </div>

</section>
</div>
    </div>
  )
}

export default Body