'use client'

import { useState, useEffect } from 'react'
import LoginRegister from '@/components/login-register'
import ChatApp from '@/components/chat-app'

export default function Home() {
  const [user, setUser] = useState<{ username: string; token: string } | null>(null)

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('chatUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const handleLogin = (userData: { username: string; token: string }) => {
    setUser(userData)
    localStorage.setItem('chatUser', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('chatUser')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {!user ? (
        <LoginRegister onLogin={handleLogin} />
      ) : (
        <ChatApp user={user} onLogout={handleLogout} />
      )}
    </div>
  )
}
