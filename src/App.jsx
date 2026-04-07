import React, { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ACTIVITES } from './data.js'
import SwipeDeck from './components/SwipeDeck.jsx'
import ResultCard from './components/ResultCard.jsx'
import AuthModal from './components/AuthModal.jsx'
import FavoritesPanel from './components/FavoritesPanel.jsx'
import PopularCarousel from './components/PopularCarousel.jsx'
import { useAuth } from './context/AuthContext.jsx'

const QUESTIONS = [
  {
    key: 'energie',
    label: 'Quelle énergie ?',
    emoji: '⚡',
    options: [
      { value: '', label: 'Peu importe' },
      { value: 'calme', label: 'Calme' },
      { value: 'moderee', label: 'Modérée' },
      { value: 'adrenaline', label: 'Adrénaline' },
    ],
  },
  {
    key: 'mode',
    label: 'Seul ou en équipe ?',
    emoji: '👥',
    options: [
      { value: '', label: 'Peu importe' },
      { value: 'solo', label: 'Solo' },
      { value: 'equipe', label: 'En équipe' },
    ],
  },
  {
    key: 'lieu',
    label: 'Dedans ou dehors ?',
    emoji: '📍',
    options: [
      { value: '', label: 'Peu importe' },
      { value: 'interieur', label: 'Intérieur' },
      { value: 'exterieur', label: 'Extérieur' },
    ],
  },
  {
    key: 'budget',
    label: 'Ton budget ?',
    emoji: '💸',
    options: [
      { value: '', label: 'Peu importe' },
      { value: 'gratuit', label: 'Gratuit' },
      { value: 'economique', label: 'Économique' },
      { value: 'nolimit', label: 'No limit' },
    ],
  },
  {
    key: 'duree',
    label: 'Combien de temps ?',
    emoji: '⏱️',
    options: [
      { value: '', label: 'Peu importe' },
      { value: 'rapide', label: 'Rapide (< 1h30)' },
      { value: 'demi-journee', label: 'Demi-journée' },
      { value: 'journee', label: 'Journée' },
    ],
  },
]

export default function App() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false
    return localStorage.getItem('vq_dark') === '1'
      || (localStorage.getItem('vq_dark') === null
          && window.matchMedia('(prefers-color-scheme: dark)').matches)
  })

  useEffect(() => {
    const root = document.documentElement
    if (dark) root.classList.add('dark')
    else root.classList.remove('dark')
    localStorage.setItem('vq_dark', dark ? '1' : '0')
  }, [dark])

  const [answers, setAnswers] = useState({
    energie: '', mode: '', lieu: '', budget: '', duree: '',
  })
  const [allSwiped, setAllSwiped] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [resultat, setResultat] = useState(null)
  const [noMatch, setNoMatch] = useState(false)
  const [favoritesOpen, setFavoritesOpen] = useState(false)
  const { user, signOut, setAuthModalOpen } = useAuth()

  const handleSwipeAnswer = (key, value) => {
    setAnswers(prev => ({ ...prev, [key]: value }))
  }

  const computeResult = (customAnswers = answers, ignoreFilters = false) => {
    setIsLoading(true)
    setResultat(null)
    setNoMatch(false)
    setTimeout(() => {
      let pool = ACTIVITES
      if (!ignoreFilters) {
        pool = ACTIVITES.filter(act =>
          Object.entries(customAnswers).every(([k, v]) => !v || act[k] === v)
        )
      }
      if (pool.length === 0) {
        setNoMatch(true)
        setIsLoading(false)
        return
      }
      const pick = pool[Math.floor(Math.random() * pool.length)]
      setResultat(pick)
      setIsLoading(false)
    }, 1000)
  }

  const handleAllSwiped = () => {
    setAllSwiped(true)
    computeResult()
  }

  const reset = () => {
    setAnswers({ energie: '', mode: '', lieu: '', budget: '', duree: '' })
    setAllSwiped(false)
    setResultat(null)
    setNoMatch(false)
    setIsLoading(false)
  }

  const surpriseMe = () => {
    setAllSwiped(true)
    computeResult(answers, true)
  }

  const submitFromButton = () => {
    setAllSwiped(true)
    computeResult()
  }

  return (
    <div className="min-h-screen font-body bg-gradient-to-br from-slate-50 via-white to-orange-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors">
      {/* Header */}
      <header className="max-w-5xl mx-auto px-5 pt-6 pb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-white text-xl shadow-lg shadow-orange-500/30">🔥</div>
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">VibeQuest</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Scanne ton énergie, trouve ton vibe.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFavoritesOpen(true)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-200 hover:border-orange-400 transition"
            aria-label="Favoris"
          >
            ❤️ Favoris
          </button>
          {user ? (
            <button
              onClick={signOut}
              className="px-3 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-medium"
            >
              Hi, {user.pseudo} ✕
            </button>
          ) : (
            <button
              onClick={() => setAuthModalOpen(true)}
              className="px-3 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-medium"
            >
              Se connecter
            </button>
          )}
          <button
            onClick={() => setDark(d => !d)}
            className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center text-lg"
            aria-label="Basculer le mode sombre"
          >
            {dark ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-3xl mx-auto px-5 pt-4 pb-20">
        <AnimatePresence mode="wait">
          {!allSwiped && !resultat && !isLoading && !noMatch && (
            <motion.section
              key="deck"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mt-6"
            >
              <div className="text-center mb-6">
                <p className="text-sm font-medium uppercase tracking-widest text-orange-500">Mode Tinder</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mt-1">
                  Swipe pour nous dire ton mood
                </h2>
                <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
                  Glisse à droite pour valider, à gauche pour ignorer le critère.
                </p>
              </div>

              <SwipeDeck
                questions={QUESTIONS}
                onAnswer={handleSwipeAnswer}
                onComplete={handleAllSwiped}
              />

              <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
                <button
                  onClick={submitFromButton}
                  className="px-5 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold shadow-lg shadow-orange-500/30 hover:scale-[1.02] transition"
                >
                  Trouver mon activité
                </button>
                <button
                  onClick={surpriseMe}
                  className="px-5 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold hover:border-orange-400 transition"
                >
                  Surprends-moi 🎲
                </button>
              </div>
            </motion.section>
          )}

          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-24"
            >
              <svg className="animate-spin h-14 w-14 text-orange-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-80" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
              </svg>
              <p className="mt-4 text-slate-500 dark:text-slate-400 text-sm tracking-wide uppercase">Scan de ton énergie…</p>
            </motion.div>
          )}

          {noMatch && !isLoading && (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-md mx-auto mt-10 p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl text-center"
            >
              <div className="text-6xl mb-3">🙈</div>
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Oups, tu es trop exigeant !</h3>
              <p className="text-slate-500 dark:text-slate-400 mt-2">Aucune activité ne matche tous tes critères. Assouplis un peu ta recherche.</p>
              <button
                onClick={reset}
                className="mt-6 px-5 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold shadow-lg shadow-orange-500/30"
              >
                Réinitialiser les filtres
              </button>
            </motion.div>
          )}

          {resultat && !isLoading && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="transition-opacity duration-500"
            >
              <ResultCard activity={resultat} onReset={reset} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Popular carousel */}
        {!resultat && !isLoading && (
          <PopularCarousel activities={ACTIVITES.filter(a => a.isPopular)} />
        )}
      </main>

      <AuthModal />
      <FavoritesPanel open={favoritesOpen} onClose={() => setFavoritesOpen(false)} />
    </div>
  )
}
