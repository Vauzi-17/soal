"use client"

import { useEffect, useState } from "react"
import { supabase } from "../../../lib/supabase"
import { 
  FileQuestion, 
  Plus, 
  Edit2, 
  Trash2, 
  ChevronLeft, 
  ChevronRight,
  Save,
  X
} from "lucide-react"

export default function AdminSoal() {
  const [mapel, setMapel] = useState([])
  const [soalList, setSoalList] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [page, setPage] = useState(1)
  const limit = 5

  const [form, setForm] = useState({
    mapel_id: "",
    pertanyaan: "",
    opsi_a: "",
    opsi_b: "",
    opsi_c: "",
    opsi_d: "",
    jawaban_benar: "",
  })

  async function fetchData() {
    const from = (page - 1) * limit
    const to = from + limit - 1

    const { data: m } = await supabase.from("mapel").select("*")

    const { data: s } = await supabase
      .from("soal")
      .select("*, mapel(nama)")
      .range(from, to)
      .order("created_at", { ascending: false })

    setMapel(m || [])
    setSoalList(s || [])
  }

  useEffect(() => {
    fetchData()
  }, [page])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (editingId) {
      await supabase.from("soal").update(form).eq("id", editingId)
      setEditingId(null)
    } else {
      await supabase.from("soal").insert([form])
    }

    setForm({
      mapel_id: "",
      pertanyaan: "",
      opsi_a: "",
      opsi_b: "",
      opsi_c: "",
      opsi_d: "",
      jawaban_benar: "",
    })

    fetchData()
  }

  function handleEdit(s) {
    setForm({
      mapel_id: s.mapel_id,
      pertanyaan: s.pertanyaan,
      opsi_a: s.opsi_a,
      opsi_b: s.opsi_b,
      opsi_c: s.opsi_c,
      opsi_d: s.opsi_d,
      jawaban_benar: s.jawaban_benar,
    })
    setEditingId(s.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleCancel() {
    setForm({
      mapel_id: "",
      pertanyaan: "",
      opsi_a: "",
      opsi_b: "",
      opsi_c: "",
      opsi_d: "",
      jawaban_benar: "",
    })
    setEditingId(null)
  }

  async function handleDelete(id) {
    const confirmDelete = confirm("Yakin mau hapus soal ini?")
    if (!confirmDelete) return
    await supabase.from("soal").delete().eq("id", id)
    fetchData()
  }

  return (
    <div className="min-h-screen bg-main p-6 lg:p-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <FileQuestion className="w-8 h-8 text-main" />
          <h1 className="text-3xl font-bold text-main">Kelola Soal</h1>
        </div>
        <p className="text-muted">Tambah, edit, dan hapus soal ujian</p>
      </div>

      {/* Form */}
      <div className="bg-card border border-main rounded-xl p-6 mb-8 max-w-3xl">
        <h2 className="text-xl font-semibold text-main mb-4">
          {editingId ? "Edit Soal" : "Tambah Soal Baru"}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Select Mapel */}
          <div>
            <label className="block text-sm font-medium text-main mb-2">
              Mata Pelajaran
            </label>
            <select 
              name="mapel_id" 
              value={form.mapel_id} 
              onChange={handleChange} 
              required 
              className="w-full p-3 rounded-lg bg-main border border-main text-main focus:outline-none focus:border-text transition-colors"
            >
              <option value="">Pilih Mata Pelajaran</option>
              {mapel.map((m) => (
                <option key={m.id} value={m.id}>{m.nama}</option>
              ))}
            </select>
          </div>

          {/* Pertanyaan */}
          <div>
            <label className="block text-sm font-medium text-main mb-2">
              Pertanyaan
            </label>
            <textarea 
              name="pertanyaan" 
              value={form.pertanyaan} 
              onChange={handleChange} 
              placeholder="Tulis pertanyaan di sini..." 
              required 
              rows={4}
              className="w-full p-3 rounded-lg bg-main border border-main text-main focus:outline-none focus:border-text transition-colors resize-none"
            />
          </div>

          {/* Opsi Jawaban */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-main mb-2">
                Opsi A
              </label>
              <input 
                name="opsi_a" 
                value={form.opsi_a} 
                onChange={handleChange} 
                placeholder="Opsi A" 
                required 
                className="w-full p-3 rounded-lg bg-main border border-main text-main focus:outline-none focus:border-text transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-main mb-2">
                Opsi B
              </label>
              <input 
                name="opsi_b" 
                value={form.opsi_b} 
                onChange={handleChange} 
                placeholder="Opsi B" 
                required 
                className="w-full p-3 rounded-lg bg-main border border-main text-main focus:outline-none focus:border-text transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-main mb-2">
                Opsi C
              </label>
              <input 
                name="opsi_c" 
                value={form.opsi_c} 
                onChange={handleChange} 
                placeholder="Opsi C" 
                required 
                className="w-full p-3 rounded-lg bg-main border border-main text-main focus:outline-none focus:border-text transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-main mb-2">
                Opsi D
              </label>
              <input 
                name="opsi_d" 
                value={form.opsi_d} 
                onChange={handleChange} 
                placeholder="Opsi D" 
                required 
                className="w-full p-3 rounded-lg bg-main border border-main text-main focus:outline-none focus:border-text transition-colors"
              />
            </div>
          </div>

          {/* Jawaban Benar */}
          <div>
            <label className="block text-sm font-medium text-main mb-2">
              Jawaban Benar
            </label>
            <select 
              name="jawaban_benar" 
              value={form.jawaban_benar} 
              onChange={handleChange} 
              required 
              className="w-full p-3 rounded-lg bg-main border border-main text-main focus:outline-none focus:border-text transition-colors"
            >
              <option value="">Pilih Jawaban Benar</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button 
              type="submit"
              className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
            >
              {editingId ? (
                <>
                  <Save className="w-4 h-4" />
                  Update Soal
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Tambah Soal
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

      {/* List Soal */}
      <div>
        <h2 className="text-xl font-semibold text-main mb-4">Daftar Soal</h2>
        <div className="space-y-4">
          {soalList.map((s) => (
            <div 
              key={s.id} 
              className="bg-card border border-main rounded-xl p-6 hover:border-text transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-sm font-medium rounded-lg">
                      {s.mapel?.nama}
                    </span>
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-sm font-medium rounded-lg">
                      Jawaban: {s.jawaban_benar}
                    </span>
                  </div>
                  <p className="text-main font-medium mb-3">{s.pertanyaan}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                    <div className="text-muted">A. {s.opsi_a}</div>
                    <div className="text-muted">B. {s.opsi_b}</div>
                    <div className="text-muted">C. {s.opsi_c}</div>
                    <div className="text-muted">D. {s.opsi_d}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleEdit(s)} 
                    className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDelete(s.id)} 
                    className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                    title="Hapus"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="flex items-center gap-2 px-4 py-2 bg-card border border-main text-main rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:border-text transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Sebelumnya
          </button>

          <span className="text-main font-medium">
            Halaman {page}
          </span>

          <button
            onClick={() => setPage(page + 1)}
            disabled={soalList.length < limit}
            className="flex items-center gap-2 px-4 py-2 bg-card border border-main text-main rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:border-text transition-colors"
          >
            Selanjutnya
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}