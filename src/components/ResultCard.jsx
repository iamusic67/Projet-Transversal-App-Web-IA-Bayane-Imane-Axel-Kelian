import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { toPng } from 'html-to-image'
import { SPOTIFY_PLAYLISTS, FAKE_REVIEWS } from '../data.js'
import { useAuth } from '../context/AuthContext.jsx'
import PeopleNearbyModal from './PeopleNearbyModal.jsx'

const today = () => {
  const d = new Date()
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()
}

const pad = (n, len = 6) => String(n).padStart(len, '0')

export default function ResultCard({ activity, onReset }) {
  const ticketRef = useRef(null)
  const { user, requireAuth } = useAuth()
  const [nearbyOpen, setNearbyOpen] = useState(false)
  const [fav, setFav] = useState(false)
  const storageKey = `vq_activity_${activity.nom}`

  // Load favorite + reviews
  const [localReviews, setLocalReviews] = useState([])
  const [myRating, setMyRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [newComment, setNewComment] = useState('')

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem('vq_favorites') || '[]')
    setFav(favs.some(f => f.nom === activity.nom))
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}')
    setLocalReviews(saved.reviews || [])
    setMyRating(saved.myRating || 0)
  }, [activity.nom])

  const persistActivity = (patch) => {
    const current = JSON.parse(localStorage.getItem(storageKey) || '{}')
    const next = { ...current, ...patch }
    localStorage.setItem(storageKey, JSON.stringify(next))
  }

  const toggleFavorite = () => {
    requireAuth(() => {
      const favs = JSON.parse(localStorage.getItem('vq_favorites') || '[]')
      const exists = favs.some(f => f.nom === activity.nom)
      const next = exists
        ? favs.filter(f => f.nom !== activity.nom)
        : [...favs, { nom: activity.nom, emoji: activity.emoji, description: activity.description }]
      localStorage.setItem('vq_favorites', JSON.stringify(next))
      setFav(!exists)
    })
  }

  const handleRate = (n) => {
    requireAuth(() => {
      setMyRating(n)
      persistActivity({ myRating: n })
    })
  }

  const handlePublishComment = () => {
    requireAuth(() => {
      if (!newComment.trim()) return
      const review = { user: user?.pseudo || 'Moi', rating: myRating || 5, text: newComment.trim() }
      const next = [...localReviews, review]
      setLocalReviews(next)
      persistActivity({ reviews: next })
      setNewComment('')
    })
  }

  const whatsappUrl = useMemo(() => {
    const text = `🚨 ALERTE VIBE : J'ai scanné mon énergie sur VibeQuest... On part sur : ${activity.nom} ! 💥 Prépare-toi pour ça : ${activity.description} T'es in ou t'es out ? 👀`
    return `https://wa.me/?text=${encodeURIComponent(text)}`
  }, [activity])

  const downloadPass = async () => {
    if (!ticketRef.current) return
    try {
      const dataUrl = await toPng(ticketRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#ffffff',
      })
      const link = document.createElement('a')
      link.download = `vibequest-pass-${activity.nom.replace(/\s+/g, '-').toLowerCase()}.png`
      link.href = dataUrl
      link.click()
    } catch (e) {
      console.error(e)
      alert("Impossible de générer l'image.")
    }
  }

  const playlistId = SPOTIFY_PLAYLISTS[activity.energie] || SPOTIFY_PLAYLISTS.moderee
  const ticketNumber = pad(
    Math.abs([...activity.nom].reduce((a, c) => a + c.charCodeAt(0), 0)) % 999999
  )
  const allReviews = [...FAKE_REVIEWS, ...localReviews]

  return (
    <div className="max-w-2xl mx-auto mt-8">
      {/* VIP TICKET */}
      <div
        ref={ticketRef}
        className="ticket relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl"
      >
        {/* Popular badge */}
        {activity.isPopular && (
          <div className="absolute top-4 right-4 z-10 animate-pulseGlow px-3 py-1.5 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white text-xs font-bold shadow-lg">
            🔥 Très populaire dans ta zone
          </div>
        )}

        {/* Header strip */}
        <div className="bg-gradient-to-r from-orange-500 via-pink-500 to-fuchsia-500 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-sm">🔥</div>
            <div className="leading-tight">
              <p className="text-[10px] uppercase tracking-[0.2em] opacity-80">VibeQuest</p>
              <p className="font-display font-bold">VIP PASS</p>
            </div>
          </div>
          <div className="text-right leading-tight">
            <p className="text-[10px] uppercase tracking-[0.2em] opacity-80">Date</p>
            <p className="font-mono text-sm">{today()}</p>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 pt-6 pb-4 grid grid-cols-3 gap-4">
          <div className="col-span-2">
            <p className="text-[10px] uppercase tracking-widest text-slate-400">Ton activité</p>
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white leading-tight mt-1">
              <span className="mr-2">{activity.emoji}</span>{activity.nom}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mt-2 text-sm leading-relaxed">
              {activity.description}
            </p>
            {activity.views && (
              <p className="text-xs text-slate-400 mt-2">👁 {activity.views}</p>
            )}
          </div>
          <div className="col-span-1 flex flex-col items-center justify-center border-l border-dashed border-slate-300 dark:border-slate-700 pl-4">
            <div className="text-5xl">{activity.emoji}</div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 mt-2">N° du pass</p>
            <p className="font-mono font-bold text-slate-900 dark:text-white">#{ticketNumber}</p>
          </div>
        </div>

        {/* Meta */}
        <div className="px-6 pb-3 grid grid-cols-5 gap-2">
          {[
            ['Énergie', activity.energie],
            ['Mode', activity.mode],
            ['Lieu', activity.lieu],
            ['Budget', activity.budget],
            ['Durée', activity.duree],
          ].map(([k, v]) => (
            <div key={k} className="text-center rounded-xl bg-slate-100 dark:bg-slate-800 py-2">
              <p className="text-[9px] uppercase text-slate-400 tracking-widest">{k}</p>
              <p className="text-[11px] font-semibold text-slate-800 dark:text-slate-100 capitalize">{v}</p>
            </div>
          ))}
        </div>

        {/* Instructor */}
        {activity.instructor && (
          <div className="mx-6 mb-4 flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-r from-slate-50 to-orange-50 dark:from-slate-800 dark:to-slate-800 border border-slate-200 dark:border-slate-700">
            <img
              src={activity.instructor.avatar_url}
              alt={activity.instructor.name}
              crossOrigin="anonymous"
              className="w-12 h-12 rounded-full object-cover border-2 border-white shadow"
            />
            <div className="leading-tight">
              <p className="text-[10px] uppercase tracking-widest text-orange-500 font-semibold">Encadré par</p>
              <p className="font-semibold text-slate-900 dark:text-white">{activity.instructor.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{activity.instructor.role}</p>
            </div>
          </div>
        )}

        {/* Spotify */}
        <div className="px-6 pb-4">
          <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-2">Bande son</p>
          <iframe
            title="Spotify vibe"
            className="rounded-xl"
            src={`https://open.spotify.com/embed/playlist/${playlistId}?utm_source=generator&theme=0`}
            width="100%"
            height="152"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          ></iframe>
        </div>

        {/* Barcode footer */}
        <div className="border-t border-dashed border-slate-300 dark:border-slate-700 px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex-1 barcode"></div>
          <div className="text-right">
            <p className="text-[9px] uppercase tracking-widest text-slate-400">Admit one</p>
            <p className="font-mono text-xs text-slate-700 dark:text-slate-200">VQ-{ticketNumber}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold shadow-lg shadow-green-500/30 hover:scale-[1.02] transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-5 h-5 fill-current">
            <path d="M19.11 17.16c-.26-.13-1.55-.76-1.79-.85-.24-.09-.41-.13-.59.13-.17.26-.67.85-.82 1.03-.15.17-.3.2-.56.07-.26-.13-1.11-.41-2.11-1.3-.78-.7-1.3-1.56-1.45-1.82-.15-.26-.02-.4.11-.53.11-.11.26-.3.39-.44.13-.15.17-.26.26-.43.09-.17.04-.33-.02-.46-.07-.13-.59-1.41-.8-1.93-.21-.51-.43-.44-.59-.45h-.5c-.17 0-.46.07-.69.33-.24.26-.91.89-.91 2.17 0 1.28.93 2.52 1.06 2.7.13.17 1.83 2.79 4.43 3.91.62.27 1.1.43 1.48.55.62.2 1.18.17 1.63.1.5-.07 1.55-.63 1.77-1.24.22-.61.22-1.13.15-1.24-.06-.11-.24-.17-.5-.3zM16.04 6C10.5 6 6 10.5 6 16.04c0 1.78.47 3.52 1.36 5.05L6 27l6.05-1.34c1.47.8 3.12 1.22 4.78 1.22h.01c5.54 0 10.04-4.5 10.04-10.04C26.88 10.5 22.38 6 16.84 6h-.8zm-.01 18.3h-.01c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.58.8.76-3.48-.2-.32a8.42 8.42 0 01-1.28-4.47c.01-4.61 3.76-8.35 8.37-8.35 2.23 0 4.33.87 5.91 2.45 1.58 1.58 2.45 3.68 2.45 5.91 0 4.61-3.75 8.35-8.36 8.35z"/>
          </svg>
          Chauffer mes potes 🔥
        </a>
        <button
          onClick={downloadPass}
          className="flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold shadow-lg hover:scale-[1.02] transition"
        >
          ⬇️ Télécharger mon Pass VIP
        </button>
      </div>

      <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
        <button
          onClick={toggleFavorite}
          className={`px-4 py-3 rounded-2xl border font-semibold transition ${fav
            ? 'border-pink-500 bg-pink-500/10 text-pink-500'
            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:border-pink-400'}`}
        >
          {fav ? '💖 Dans tes favoris' : '🤍 Ajouter aux favoris'}
        </button>
        <button
          onClick={() => setNearbyOpen(true)}
          className="px-4 py-3 rounded-2xl border border-orange-400 bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-300 font-semibold hover:bg-orange-100 dark:hover:bg-orange-500/20 transition"
        >
          📍 Voir qui est chaud dans le coin
        </button>
        <button
          onClick={onReset}
          className="px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-semibold hover:border-orange-400 transition"
        >
          🔄 Recommencer
        </button>
      </div>

      {/* Ratings + Comments */}
      <div className="mt-8 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl">
        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">Ton avis</h3>
        <div className="mt-2 flex items-center gap-1" onMouseLeave={() => setHoverRating(0)}>
          {[1, 2, 3, 4, 5].map(n => (
            <button
              key={n}
              onMouseEnter={() => setHoverRating(n)}
              onClick={() => handleRate(n)}
              className="text-3xl transition"
              aria-label={`Noter ${n} étoiles`}
            >
              <span className={n <= (hoverRating || myRating) ? 'text-yellow-400' : 'text-slate-300 dark:text-slate-600'}>★</span>
            </button>
          ))}
          {myRating > 0 && <span className="text-sm text-slate-500 ml-2">({myRating}/5)</span>}
        </div>

        <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-6">Avis de la communauté</h4>
        <div className="mt-3 space-y-3">
          {allReviews.map((r, i) => (
            <div key={i} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-slate-800 dark:text-slate-100 text-sm">{r.user}</p>
                <p className="text-yellow-400 text-sm">{'★'.repeat(r.rating)}<span className="text-slate-300 dark:text-slate-600">{'★'.repeat(5 - r.rating)}</span></p>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{r.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col sm:flex-row gap-2">
          <input
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Laisse ton avis…"
            className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-orange-400"
          />
          <button
            onClick={handlePublishComment}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold"
          >
            Publier
          </button>
        </div>
        {!user && (
          <p className="text-xs text-slate-400 mt-2">Connecte-toi pour noter ou commenter.</p>
        )}
      </div>

      <PeopleNearbyModal open={nearbyOpen} onClose={() => setNearbyOpen(false)} activity={activity} />
    </div>
  )
}
