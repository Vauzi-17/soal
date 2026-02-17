"use client"

import { useEffect, useState } from "react"
import { supabase } from "../../../lib/supabase"
import { BookOpen, Plus, Edit2, Trash2, Save, X } from "lucide-react"

export default function AdminMapel() {
  const [mapel, setMapel] = useState([])
  const [nama, setNama] = useState("")
  const [editingId, setEditingId] = useState(null)

  async function fetchMapel() {
    const { data } = await supabase
      .from("mapel")
      .select("*")
      .order("created_at", { ascending: false })
    setMapel(data || [])
  }

  useEffect(() => {
    fetchMapel()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    if (editingId) {
      await supabase.from("mapel")
        .update({ nama })
        .eq("id", editingId)
      setEditingId(null)
    } else {
      await supabase.from("mapel")
        .insert([{ nama }])
    }
    setNama("")
    fetchMapel()
  }

  async function handleDelete(id) {
    const confirmDelete = confirm("Yakin mau hapus mapel ini?")
    if (!confirmDelete) return
    await supabase.from("mapel").delete().eq("id", id)
    fetchMapel()
  }

  function handleEdit(m) {
    setNama(m.nama)
    setEditingId(m.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleCancel() {
    setNama("")
    setEditingId(null)
  }

  return (
    <div className="min-h-screen bg-main p-6 lg:p-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-8 h-8 text-main" />
          <h1 className="text-3xl font-bold text-main">Kelola Mata Pelajaran</h1>
        </div>
        <p className="text-muted">Tambah, edit, dan hapus mata pelajaran</p>
      </div>

      {/* Form */}
      <div className="bg-card border border-main rounded-xl p-6 mb-8 max-w-2xl">
        <h2 className="text-xl font-semibold text-main mb-4">
          {editingId ? "Edit Mata Pelajaran" : "Tambah Mata Pelajaran Baru"}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-main mb-2">
              Nama Mata Pelajaran
            </label>
            <input
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Contoh: Matematika, Bahasa Indonesia, IPA..."
              className="w-full p-3 rounded-lg bg-main border border-main text-main focus:outline-none focus:border-text transition-colors"
              required
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
            >
              {editingId ? (
                <>
                  <Save className="w-4 h-4" />
                  Update
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Tambah
                </>
              )}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={handleCancel}
                className="flex items-center gap-2 px-6 py-3 bg-card border border-main text-muted hover:text-main rounded-lg font-semibold transition-colors"
              >
                <X className="w-4 h-4" />
                Batal
              </button>
            )}
          </div>
        </form>
      </div>

      {/* List Mapel */}
      <div>
        <h2 className="text-xl font-semibold text-main mb-4">
          Daftar Mata Pelajaran ({mapel.length})
        </h2>
        <div className="space-y-3 max-w-2xl">
          {mapel.map((m) => (
            <div
              key={m.id}
              className="flex items-center justify-between p-4 bg-card border border-main rounded-xl hover:border-text transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-main rounded-lg flex items-center justify-center text-main font-bold">
                  {m.nama.charAt(0).toUpperCase()}
                </div>
                <span className="text-main font-medium">{m.nama}</span>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleEdit(m)} 
                  className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                  title="Edit"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleDelete(m.id)} 
                  className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                  title="Hapus"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}