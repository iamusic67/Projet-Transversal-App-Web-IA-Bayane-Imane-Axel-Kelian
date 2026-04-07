import React, { useState } from 'react'
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion'

/**
 * Pile de cartes style Tinder.
 * Chaque carte = une question. L'utilisateur choisit une option puis swipe.
 * Swipe droite = valider la sélection courante. Swipe gauche = "peu importe".
 */
export default function SwipeDeck({ questions, onAnswer, onComplete }) {
  const [index, setIndex] = useState(0)
  const [selections, setSelections] = useState({})

  const handleExit = (dir, q) => {
    const chosen = dir === 'right' ? (selections[q.key] ?? '') : ''
    onAnswer(q.key, chosen)
    if (index + 1 >= questions.length) {
      setTimeout(() => onComplete && onComplete(), 120)
    }
    setIndex(i => i + 1)
  }

  return (
    <div className="relative h-[440px] w-full max-w-sm mx-auto">
      <AnimatePresence>
        {questions.map((q, i) => {
          if (i < index || i > index + 2) return null
          const isTop = i === index
          const depth = i - index
          return (
            <SwipeCard
              key={q.key}
              question={q}
              depth={depth}
              isTop={isTop}
              selection={selections[q.key] ?? ''}
              onSelect={(val) => setSelections(s => ({ ...s, [q.key]: val }))}
              onExit={(dir) => handleExit(dir, q)}
            />
          )
        })}
      </AnimatePresence>
      {index >= questions.length && (
        <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-sm">
          Toutes les cartes ont été swipées ✨
        </div>
      )}
    </div>
  )
}

function SwipeCard({ question, depth, isTop, selection, onSelect, onExit }) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-250, 0, 250], [-18, 0, 18])
  const leftOpacity = useTransform(x, [-200, -40, 0], [1, 0.4, 0])
  const rightOpacity = useTransform(x, [0, 40, 200], [0, 0.4, 1])

  const scale = 1 - depth * 0.05
  const yOffset = depth * 14

  const handleDragEnd = (_, info) => {
    if (info.offset.x > 120) onExit('right')
    else if (info.offset.x < -120) onExit('left')
  }

  return (
    <motion.div
      className="absolute inset-0 will-change-transform"
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      style={{ x, rotate, zIndex: 100 - depth }}
      initial={{ scale: scale - 0.05, y: yOffset + 10, opacity: 0 }}
      animate={{ scale, y: yOffset, opacity: 1 }}
      exit={{ x: x.get() > 0 ? 600 : -600, opacity: 0, transition: { duration: 0.3 } }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      onDragEnd={handleDragEnd}
    >
      <div className="h-full w-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl shadow-slate-900/10 dark:shadow-black/40 p-6 flex flex-col overflow-hidden">
        <div className="flex items-start justify-between">
          <span className="text-xs uppercase tracking-widest text-orange-500 font-semibold">Question</span>
          <span className="text-3xl">{question.emoji}</span>
        </div>

        <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-2">{question.label}</h3>

        <div className="flex-1 flex flex-col gap-2 mt-4 overflow-y-auto">
          {question.options.map(opt => (
            <button
              key={opt.value || 'any'}
              onClick={() => onSelect(opt.value)}
              disabled={!isTop}
              className={`text-left px-4 py-3 rounded-2xl border text-sm font-medium transition
                ${selection === opt.value
                  ? 'border-orange-500 bg-orange-500/10 text-orange-600 dark:text-orange-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-orange-400'}`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
          <span>⬅ passer</span>
          <span>valider ➡</span>
        </div>

        {/* Overlays */}
        <motion.div
          style={{ opacity: leftOpacity }}
          className="pointer-events-none absolute top-6 right-6 rotate-12 border-2 border-slate-400 text-slate-400 px-3 py-1 rounded-lg font-extrabold tracking-widest"
        >
          SKIP
        </motion.div>
        <motion.div
          style={{ opacity: rightOpacity }}
          className="pointer-events-none absolute top-6 left-6 -rotate-12 border-2 border-orange-500 text-orange-500 px-3 py-1 rounded-lg font-extrabold tracking-widest"
        >
          OK
        </motion.div>
      </div>
    </motion.div>
  )
}
