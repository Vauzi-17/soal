"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "../../../lib/supabase"
import Link from "next/link"
import { BookOpen, Mail, Lock, User, UserPlus, Loader2, ArrowLeft, AlertCircle, CheckCircle2, LogIn } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  fadeInUp, 
  scaleIn, 
  fadeInLeft, 
  alertVariants, 
  buttonHover, 
  buttonTap 
} from "../../../lib/animations"

export default function RegisterPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [nama, setNama] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const router = useRouter()

  async function handleRegister(e) {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess("")

    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          nama: nama,
        }
      }
    })

    if (authError) {
      setError(authError.message)
      setLoading(false)
      return
    }

    // Create profile
    if (data.user) {
      const { error: profileError } = await supabase.from("profiles").insert([
        {
          id: data.user.id,
          nama: nama,
          role: "user"
        }
      ])

      if (profileError) {
        setError("Gagal membuat profil: " + profileError.message)
        setLoading(false)
        return
      }

      setSuccess("Registrasi berhasil! Mengalihkan ke halaman login...")
      
      setTimeout(() => {
        router.push("/login")
      }, 2000)
    }
    
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-main">
      {/* Content */}
      <div className="flex items-center justify-center px-6 py-20">
        <div className="w-full max-w-md">
          {/* Card */}
          <motion.div 
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="bg-card border border-main rounded-xl shadow-lg p-8"
          >
            {/* Header */}
            <div className="text-center mb-8">
              <motion.div 
                variants={scaleIn}
                initial="hidden"
                animate="visible"
                className="w-16 h-16 bg-main border border-main rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <UserPlus className="w-8 h-8 text-main" />
              </motion.div>
              <h1 className="text-3xl font-bold text-main mb-2">Daftar</h1>
              <p className="text-muted">Buat akun baru Anda</p>
            </div>

            {/* Alert Messages */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  variants={alertVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="p-4 bg-card border border-red-500 rounded-lg flex items-start gap-3 overflow-hidden"
                >
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-red-600 dark:text-red-400">
                      Registrasi Gagal
                    </p>
                    <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                      {error}
                    </p>
                  </div>
                </motion.div>
              )}

              {success && (
                <motion.div
                  variants={alertVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="p-4 bg-card border border-green-500 rounded-lg flex items-start gap-3 overflow-hidden"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-green-600 dark:text-green-400">
                      Berhasil!
                    </p>
                    <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                      {success}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleRegister} className="space-y-5">
              {/* Nama */}
              <motion.div
                variants={fadeInLeft}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.1 }}
              >
                <label className="flex items-center gap-2 text-sm font-medium text-main mb-2">
                  <User className="w-4 h-4" />
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  placeholder="Nama lengkap Anda"
                  className="w-full p-3 rounded-lg bg-main border border-main text-main placeholder-muted focus:outline-none focus:border-text transition-colors"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  required
                  disabled={loading}
                />
              </motion.div>

              {/* Email */}
              <motion.div
                variants={fadeInLeft}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.2 }}
              >
                <label className="flex items-center gap-2 text-sm font-medium text-main mb-2">
                  <Mail className="w-4 h-4" />
                  Email
                </label>
                <input
                  type="email"
                  placeholder="nama@email.com"
                  className="w-full p-3 rounded-lg bg-main border border-main text-main placeholder-muted focus:outline-none focus:border-text transition-colors"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </motion.div>

              {/* Password */}
              <motion.div
                variants={fadeInLeft}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.3 }}
              >
                <label className="flex items-center gap-2 text-sm font-medium text-main mb-2">
                  <Lock className="w-4 h-4" />
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Minimal 6 karakter"
                  className="w-full p-3 rounded-lg bg-main border border-main text-main placeholder-muted focus:outline-none focus:border-text transition-colors"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  disabled={loading}
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={loading ? {} : buttonHover}
                whileTap={loading ? {} : buttonTap}
                className="w-full py-3 rounded-lg font-semibold bg-card border border-main hover:border-text text-main transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  <>
                    <UserPlus className="w-5 h-5" />
                    Daftar
                  </>
                )}
              </motion.button>
            </form>

            {/* Footer - Tombol Login */}
            <div className="mt-6 pt-6 border-t border-main text-center">
              <p className="text-sm text-muted mb-3">
                Sudah punya akun?
              </p>
              <Link href="/login">
                <motion.button
                  whileHover={buttonHover}
                  whileTap={buttonTap}
                  className="w-full py-2 rounded-lg font-medium bg-card border border-main hover:border-text text-main transition-colors inline-flex items-center justify-center gap-2"
                >
                  <LogIn className="w-4 h-4" />
                  Login Sekarang
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-center"
          >
            <p className="text-sm text-muted">
              Dengan mendaftar, Anda menyetujui{" "}
              <Link href="/terms" className="text-main hover:underline">
                Syarat & Ketentuan
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}