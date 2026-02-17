"use client"
import Link from "next/link"
import { BookOpen, FileQuestion, LayoutDashboard, LogOut } from "lucide-react"
import { supabase } from "../../lib/supabase"
import { useRouter } from "next/navigation"

export default function AdminDashboard() {
  const router = useRouter()

  async function handleLogout() {
    await supabase.auth.signOut()
    router.replace("/login")
  }

  const menuItems = [
    {
      title: "Kelola Mata Pelajaran",
      description: "Tambah, edit, dan hapus mata pelajaran",
      href: "/admin/mapel",
      icon: BookOpen,
      color: "text-blue-600 dark:text-blue-400"
    },
    {
      title: "Kelola Soal",
      description: "Tambah, edit, dan hapus soal",
      href: "/admin/soal",
      icon: FileQuestion,
      color: "text-green-600 dark:text-green-400"
    }
  ]

  return (
    <div className="min-h-screen bg-main">
      {/* Header */}
      <div className="bg-card border-b border-main">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <LayoutDashboard className="w-8 h-8 text-main" />
              <div>
                <h1 className="text-3xl font-bold text-main">
                  Admin Dashboard
                </h1>
                <p className="text-muted mt-1">
                  Kelola sistem pembelajaran
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors duration-300"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <Link key={item.href} href={item.href}>
                <div className="group bg-card p-6 rounded-xl border border-main hover:border-text transition-all duration-300 cursor-pointer hover:shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-main rounded-lg">
                      <Icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-main mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}