import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function FavoritesPanel({ open, onClose }) {
  const [favs, setFavs] = useState([])

  useEffect(() => {
    if (open) {
      setFavs(JSON.parse(localStorage.getItem('vq_favorites') || '[]'))
    }
  }, [open])

  const remove = (nom) => {
    const next = favs.filter(f => f.nom !== nom)
    setFavs(next)
    localStorage.setItem('vq_favorites', JSON.stringify(next))
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 240, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="ml-auto h-full w-full max-w-md bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">💖 Mes favoris</h3>
              <button onClick={onClose} className="text-slate-400 hover:text-slate-700 dark:hover:text-white text-xl">✕</button>
            </div>
            {favs.length === 0 ? (
              <p className="mt-8 text-center text-slate-500 dark:text-slate-400">Aucun favori sauvegardé pour l'instant.</p>
            ) : (
              <ul className="mt-5 space-y-3">
                {favs.map(f => (
                  <li key={f.nom} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{f.emoji}</div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">{f.nom}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{f.description}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => remove(f.nom)}
                        className="text-slate-400 hover:text-red-500 text-sm"
                        aria-label="Retirer"
                      >
                        ✕
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
