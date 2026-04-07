import React, { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [authModalOpen, setAuthModalOpen] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('vq_user')
      if (saved) setUser(JSON.parse(saved))
    } catch (e) { /* ignore */ }
  }, [])

  const signUp = ({ pseudo, password }) => {
    const u = { pseudo, password, connectedAt: new Date().toISOString() }
    localStorage.setItem('vq_user', JSON.stringify(u))
    setUser(u)
    return u
  }

  const signOut = () => {
    localStorage.removeItem('vq_user')
    setUser(null)
  }

  const requireAuth = (callback) => {
    if (user) {
      callback && callback()
      return true
    }
    setAuthModalOpen(true)
    return false
  }

  return (
    <AuthContext.Provider
      value={{ user, signUp, signOut, authModalOpen, setAuthModalOpen, requireAuth }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
