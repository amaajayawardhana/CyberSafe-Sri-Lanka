'use client'

import { useEffect, useState } from 'react'
import CyberSafeDashboard from '@/components/cybersafe-dashboard'
import CyberSafeLanding from '@/components/cybersafe-landing'

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

export default function Page() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [checking, setChecking] = useState(true)

  // Keep a learner signed in across page refreshes while their session token is still valid.
  useEffect(() => {
    const token = sessionStorage.getItem('cybersafe_token')
    if (!token) { setChecking(false); return }
    fetch(`${API}/api/me`, { headers: { Authorization: `Bearer ${token}` } })
      .then((response) => {
        if (response.ok) setLoggedIn(true)
        else if (response.status === 401) sessionStorage.removeItem('cybersafe_token')
      })
      .catch(() => undefined)
      .finally(() => setChecking(false))
  }, [])

  if (checking) return null
  return loggedIn ? <CyberSafeDashboard onLogout={() => setLoggedIn(false)} /> : <CyberSafeLanding onLogin={() => setLoggedIn(true)} />
}
