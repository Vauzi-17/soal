"use client"

import { useEffect, useState } from "react"
import { supabase } from "../../lib/supabase"
import Link from "next/link"
import { BookOpen, ArrowRight, Loader2, FileText, Home, User, LogIn } from "lucide-react"

export default function HomePage() {
  const [mapel, setMapel] = useState([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)

  useEffect(() => {
    async function fetchData() {
      // Check user
      const { data: userData } = await supabase.auth.getUser()
      setUser(userData.user)

      // Fetch mapel
      const { data, error } = await supabase
        .from("mapel")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) {
        console.error(error)
      } else {
        setMapel(data)
      }
      setLoading(false)
    }

    fetchData()
  }, [])

  async function handleLogout() {
    await supabase.auth.signOut()
    setUser(null)
  }

  return (
    <div className="min-h-screen bg-main">

      {/* Header */}
      <div className="bg-card border-b border-main">
        <div className="max-w-7xl mx-auto px-6 py-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-main mb-4">
            Soal
          </h1>
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto">
            Pilih Mapel
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-main mb-2">Mata Pelajaran</h2>
          <p className="text-muted">Pilih mata pelajaran untuk memulai latihan soal</p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-muted animate-spin" />
            <p className="text-muted mt-4">Memuat data...</p>
          </div>
        ) : mapel.length === 0 ? (
          <div className="text-center py-20 bg-card rounded-xl border border-main">
            <FileText className="w-16 h-16 text-muted mx-auto mb-4" />
            <p className="text-xl text-main font-semibold mb-2">
              Belum ada mata pelajaran
            </p>
            <p className="text-muted">
              Mata pelajaran akan segera ditambahkan
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mapel.map((m) => (
              <Link key={m.id} href={`/mapel/${m.id}`}>
                <div className="group bg-card p-6 rounded-xl border border-main hover:border-text transition-all duration-300 cursor-pointer hover:shadow-lg">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-main border border-main rounded-lg flex items-center justify-center text-main font-bold text-xl">
                      {m.nama.charAt(0).toUpperCase()}
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted group-hover:text-main group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-main mb-2">
                    {m.nama}
                  </h3>
                  <p className="text-sm text-muted">
                    Klik untuk mulai latihan
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}