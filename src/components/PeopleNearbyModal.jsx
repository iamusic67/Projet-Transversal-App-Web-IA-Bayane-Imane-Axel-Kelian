import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FAKE_PROFILES } from '../data.js'

export default function PeopleNearbyModal({ open, onClose, activity }) {
  const [chatWith, setChatWith] = useState(null)
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState([])

  useEffect(() => {
    if (!open) {
      setChatWith(null)
      setMessages([])
      setTyping(false)
    }
  }, [open])

  const startChat = (profile) => {
    setChatWith(profile)
    const initial = [{ from: 'me', text: 'Salut, chaud pour cette activité ?' }]
    setMessages(initial)
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages(prev => [...prev, { from: profile.name, text: "Grave chaud ! On s'y retrouve à 18h ? 🚀" }])
    }, 2000)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ y: 30, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
          >
            {!chatWith ? (
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-orange-500 font-semibold">Radar</p>
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">Personnes motivées autour de toi</h3>
                    <p className="text-xs text-slate-400 mt-1">Pour : {activity?.nom}</p>
                  </div>
                  <button onClick={onClose} className="text-slate-400 hover:text-slate-700 dark:hover:text-white text-xl">✕</button>
                </div>
                <ul className="mt-5 space-y-3">
                  {FAKE_PROFILES.map(p => (
                    <li key={p.id} className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                      <img src={p.avatar} alt={p.name} className="w-12 h-12 rounded-full object-cover" />
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900 dark:text-white">{p.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{p.distance}</p>
                      </div>
                      <button
                        onClick={() => startChat(p)}
                        className="px-3 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 text-white text-xs font-semibold"
                      >
                        Envoyer un message
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="flex flex-col h-[460px]">
                <div className="flex items-center gap-3 p-4 border-b border-slate-200 dark:border-slate-800">
                  <button onClick={() => setChatWith(null)} className="text-slate-400 hover:text-slate-700 dark:hover:text-white">←</button>
                  <img src={chatWith.avatar} alt={chatWith.name} className="w-10 h-10 rounded-full object-cover" />
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900 dark:text-white text-sm">{chatWith.name}</p>
                    <p className="text-xs text-emerald-500">en ligne</p>
                  </div>
                  <button onClick={onClose} className="text-slate-400 hover:text-slate-700 dark:hover:text-white text-xl">✕</button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-slate-50 dark:bg-slate-800">
                  {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm ${m.from === 'me'
                        ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-br-sm'
                        : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-bl-sm border border-slate-200 dark:border-slate-700'}`}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                  {typing && (
                    <div className="flex justify-start">
                      <div className="px-4 py-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-400 text-sm flex items-center gap-1">
                        <span>{chatWith.name} est en train d'écrire</span>
                        <span className="flex gap-0.5 ml-1">
                          <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                          <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '120ms' }}></span>
                          <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '240ms' }}></span>
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex gap-2">
                  <input
                    disabled
                    placeholder="Discussion bientôt disponible…"
                    className="flex-1 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm text-slate-400"
                  />
                  <button onClick={onClose} className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold">Fermer</button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
