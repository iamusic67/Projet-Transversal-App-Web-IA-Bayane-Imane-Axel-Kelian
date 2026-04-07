import React from 'react'

export default function PopularCarousel({ activities }) {
  if (!activities || activities.length === 0) return null
  return (
    <section className="mt-14">
      <div className="flex items-baseline justify-between mb-4">
        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">Les plus populaires cette semaine</h3>
        <span className="text-xs text-slate-400">Défile →</span>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4 -mx-5 px-5 snap-x snap-mandatory">
        {activities.map(act => (
          <div
            key={act.nom}
            className="snap-start shrink-0 w-56 rounded-2xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow hover:shadow-xl transition"
          >
            <div className="text-3xl">{act.emoji}</div>
            <p className="mt-2 font-semibold text-slate-900 dark:text-white leading-tight">{act.nom}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{act.description}</p>
            {act.views && <p className="text-[10px] text-orange-500 mt-2 font-semibold">👁 {act.views}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
