"use client"

import { useEffect, useState } from "react"
import { supabase } from "../../../../lib/supabase"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { 
  BookOpen, 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  Loader2,
  Home,
  User,
  LogIn,
  RotateCcw
} from "lucide-react"

export default function MapelDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [mapel, setMapel] = useState(null)
  const [soal, setSoal] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [isCorrect, setIsCorrect] = useState(null)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)

  useEffect(() => {
    async function fetchData() {
      // Check user
      const { data: userData } = await supabase.auth.getUser()
      setUser(userData.user)

      // Fetch mapel
      const { data: mapelData } = await supabase
        .from("mapel")
        .select("*")
        .eq("id", params.id)
        .single()

      // Fetch soal
      const { data: soalData } = await supabase
        .from("soal")
        .select("*")
        .eq("mapel_id", params.id)
        .order("created_at", { ascending: false })

      setMapel(mapelData)
      setSoal(soalData || [])
      setLoading(false)
    }

    fetchData()
  }, [params.id])

  async function handleLogout() {
    await supabase.auth.signOut()
    setUser(null)
  }

  function handleAnswer(option) {
    if (answered.includes(currentIndex)) return

    const current = soal[currentIndex]
    const correct = option === current.jawaban_benar

    setSelectedAnswer(option)
    setIsCorrect(correct)
    setAnswered([...answered, currentIndex])

    if (correct) {
      setScore(score + 1)
    }
  }

  function handleNext() {
    if (currentIndex < soal.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setSelectedAnswer(null)
      setIsCorrect(null)
    }
  }

  function handlePrevious() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setSelectedAnswer(null)
      setIsCorrect(null)
    }
  }

  function handleReset() {
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setIsCorrect(null)
    setScore(0)
    setAnswered([])
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-main flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-muted animate-spin" />
      </div>
    )
  }

  const currentSoal = soal[currentIndex]
  const progress = ((answered.length / soal.length) * 100).toFixed(0)
  const isFinished = answered.length === soal.length

  return (
    <div className="min-h-screen bg-main">

      {/* Header */}
      <div className="bg-card border-b border-main">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-muted hover:text-main transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
          <h1 className="text-3xl font-bold text-main mb-2">{mapel?.nama}</h1>
          <p className="text-muted">
            Soal {currentIndex + 1} dari {soal.length}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        {soal.length === 0 ? (
          <div className="text-center py-20 bg-card rounded-xl border border-main">
            <FileText className="w-16 h-16 text-muted mx-auto mb-4" />
            <p className="text-xl text-main font-semibold mb-2">
              Belum ada soal
            </p>
            <p className="text-muted mb-6">
              Soal untuk mata pelajaran ini belum tersedia
            </p>
            <Link 
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-main hover:border-text text-main rounded-lg transition-colors font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </Link>
          </div>
        ) : isFinished ? (
          <div className="bg-card rounded-xl border border-main p-8 text-center">
            <div className="w-20 h-20 bg-card border-2 border-main rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-main" />
            </div>
            <h2 className="text-3xl font-bold text-main mb-4">
              Selamat! Anda Telah Selesai
            </h2>
            <p className="text-xl text-muted mb-8">
              Skor Anda: <span className="font-bold text-main">{score}</span> dari {soal.length}
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-6 py-3 bg-card border border-main hover:border-text text-main rounded-lg transition-colors font-medium"
              >
                <RotateCcw className="w-4 h-4" />
                Ulangi
              </button>
              <Link
                href="/"
                className="flex items-center gap-2 px-6 py-3 bg-card border border-main hover:border-text text-main rounded-lg transition-colors font-medium"
              >
                <Home className="w-4 h-4" />
                Beranda
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted">Progress</span>
                <span className="text-sm font-medium text-main">{progress}%</span>
              </div>
              <div className="w-full bg-card border border-main rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-main h-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Score */}
            <div className="flex items-center justify-between mb-6 p-4 bg-card border border-main rounded-xl">
              <span className="text-main font-medium">Skor Saat Ini</span>
              <span className="text-2xl font-bold text-main">
                {score} / {answered.length}
              </span>
            </div>

            {/* Question */}
            <div className="bg-card border border-main rounded-xl p-8 mb-6">
              <h2 className="text-xl font-semibold text-main mb-6">
                {currentSoal.pertanyaan}
              </h2>

              <div className="space-y-3">
                {["A", "B", "C", "D"].map((option) => {
                  const isSelected = selectedAnswer === option
                  const isAnswered = answered.includes(currentIndex)
                  const isCorrectAnswer = option === currentSoal.jawaban_benar
                  
                  let bgClass = "bg-main hover:bg-card hover:border-text"
                  let textClass = "text-main"
                  let iconBg = "bg-card border-main"
                  
                  if (isAnswered) {
                    if (isCorrectAnswer) {
                      bgClass = "bg-card border-green-500"
                      textClass = "text-green-600 dark:text-green-400"
                      iconBg = "bg-green-100 dark:bg-green-900 border-green-500"
                    } else if (isSelected && !isCorrect) {
                      bgClass = "bg-card border-red-500"
                      textClass = "text-red-600 dark:text-red-400"
                      iconBg = "bg-red-100 dark:bg-red-900 border-red-500"
                    }
                  }

                  return (
                    <button
                      key={option}
                      onClick={() => handleAnswer(option)}
                      disabled={isAnswered}
                      className={`w-full p-4 rounded-xl border transition-all duration-300 text-left ${bgClass} ${!isAnswered && 'hover:shadow-md'} disabled:cursor-not-allowed`}
                    >
                      <div className="flex items-center gap-4">
                        <span className={`w-8 h-8 rounded-lg border flex items-center justify-center font-bold flex-shrink-0 ${iconBg} ${textClass}`}>
                          {option}
                        </span>
                        <span className={`font-medium ${textClass}`}>
                          {currentSoal[`opsi_${option.toLowerCase()}`]}
                        </span>
                        {isAnswered && isCorrectAnswer && (
                          <CheckCircle2 className="w-5 h-5 ml-auto text-green-600 dark:text-green-400" />
                        )}
                        {isAnswered && isSelected && !isCorrect && (
                          <XCircle className="w-5 h-5 ml-auto text-red-600 dark:text-red-400" />
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Feedback */}
              {isCorrect !== null && (
                <div className={`mt-6 p-4 rounded-xl border ${isCorrect ? 'bg-card border-green-500' : 'bg-card border-red-500'}`}>
                  <p className={`font-semibold ${isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {isCorrect ? "✓ Jawaban Benar!" : "✗ Jawaban Salah"}
                  </p>
                  {!isCorrect && (
                    <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                      Jawaban yang benar adalah: <strong>{currentSoal.jawaban_benar}</strong>
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className="flex items-center gap-2 px-6 py-3 bg-card border border-main hover:border-text text-main rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                Sebelumnya
              </button>

              <button
                onClick={handleNext}
                disabled={currentIndex === soal.length - 1 || !answered.includes(currentIndex)}
                className="flex items-center gap-2 px-6 py-3 bg-card border border-main hover:border-text text-main rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Selanjutnya
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}