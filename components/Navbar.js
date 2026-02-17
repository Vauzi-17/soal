"use client"

import { useEffect, useState } from "react"
import { supabase } from "../lib/supabase"
import Link from "next/link"
import { BookOpen, Home, User, LogIn } from "lucide-react"

export default function Navbar() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    async function getUser() {
      const { data } = await supabase.auth.getUser()
      setUser(data.user)
    }

    getUser()

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
      }
    )

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  async function handleLogout() {
    await supabase.auth.signOut()
  }

  return (
    <nav className="bg-card border-b border-main sticky top-0 z-50 backdrop-blur-lg bg-opacity-90">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <BookOpen className="w-6 h-6 text-main" />
            <span className="text-xl font-bold text-main">Soal</span>
          </Link>

          {/* Navigation */}
          <div className="flex items-center gap-6">

            <Link 
              href="/" 
              className="flex items-center gap-2 text-muted hover:text-main transition-colors"
            >
              <Home className="w-4 h-4" />
              <span className="font-medium">Beranda</span>
            </Link>

            {user ? (
              <>
                <Link 
                  href="/profile" 
                  className="flex items-center gap-2 text-muted hover:text-main transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="font-medium">Profil</span>
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors font-medium"
                >
                  <LogIn className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <Link 
                href="/login"
                className="flex items-center gap-2 px-4 py-2 bg-card border border-main hover:border-text text-main rounded-lg transition-colors font-medium"
              >
                <LogIn className="w-4 h-4" />
                Login
              </Link>
            )}

          </div>
        </div>
      </div>
    </nav>
  )
}
