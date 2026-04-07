import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext.jsx'

export default function AuthModal() {
  const { authModalOpen, setAuthModalOpen, signUp } = useAuth()
  const [pseudo, setPseudo] = useState('')
  const [password, setPassword] = useState('')
  const [welcome, setWelcome] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    if (!pseudo.trim() || !password.trim()) return
    signUp({ pseudo: pseudo.trim(), password })
    setWelcome(pseudo.trim())
    setPseudo('')
    setPassword('')
    setTimeout(() => {
      setAuthModalOpen(false)
      setWelcome(null)
    }, 1400)
  }

  return (
    <AnimatePresence>
      {authModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setAuthModalOpen(false)}
        >
          <motion.div
            initial={{ y: 30, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-7"
          >
            {welcome ? (
              <div className="text-center py-6">
                <div className="text-5xl mb-2">👋</div>
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Bienvenue {welcome} !</h3>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Ton compte est prêt. On continue.</p>
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-orange-500 font-semibold">Nouveau compte</p>
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">Rejoins la vibe</h3>
                  </div>
                  <button
                    onClick={() => setAuthModalOpen(false)}
                    className="text-slate-400 hover:text-slate-700 dark:hover:text-white text-xl"
                    aria-label="Fermer"
                  >
                    ✕
                  </button>
                </div>
                <form onSubmit={submit} className="mt-5 space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Pseudo</label>
                    <input
                      value={pseudo}
                      onChange={(e) => setPseudo(e.target.value)}
                      className="mt-1 w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-orange-400 text-slate-900 dark:text-slate-100"
                      placeholder="MagicVibes"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Mot de passe</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="mt-1 w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-orange-400 text-slate-900 dark:text-slate-100"
                      placeholder="••••••••"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full px-5 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold shadow-lg shadow-orange-500/30"
                  >
                    Créer un compte
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
