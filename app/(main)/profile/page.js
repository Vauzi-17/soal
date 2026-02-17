"use client"

import { useEffect, useState } from "react"
import { supabase } from "../../../lib/supabase"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
    BookOpen,
    Home,
    User,
    LogIn,
    Loader2,
    Mail,
    Calendar,
    Edit2,
    Save,
    X,
    Shield
} from "lucide-react"

export default function ProfilePage() {
    const router = useRouter()
    const [user, setUser] = useState(null)
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [editing, setEditing] = useState(false)
    const [nama, setNama] = useState("")

    useEffect(() => {
        async function fetchProfile() {
            const { data: userData } = await supabase.auth.getUser()

            if (!userData.user) {
                router.replace("/login")
                return
            }

            setUser(userData.user)

            const { data: profileData } = await supabase
                .from("profiles")
                .select("*")
                .eq("id", userData.user.id)
                .single()

            if (!profileData) {
                await supabase.from("profiles").insert([
                    {
                        id: userData.user.id,
                        role: "user",
                        nama: ""
                    }
                ])

                setProfile({ role: "user", nama: "" })
                setNama("")
            } else {
                setProfile(profileData)
                setNama(profileData.nama || "")
            }

            setLoading(false) // <<< INI YANG KURANG
        }

        fetchProfile()
    }, [router])


    async function handleLogout() {
        await supabase.auth.signOut()
        router.replace("/login")
    }

    async function handleUpdateProfile() {
        const { error } = await supabase
            .from("profiles")
            .update({ nama })
            .eq("id", user.id)

        if (!error) {
            setProfile({ ...profile, nama })
            setEditing(false)
        }
    }

    function handleCancel() {
        setNama(profile?.nama || "")
        setEditing(false)
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-main flex items-center justify-center">
                <Loader2 className="w-12 h-12 text-muted animate-spin" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-main">

            {/* Header */}
            <div className="bg-card border-b border-main">
                <div className="max-w-4xl mx-auto px-6 py-12 text-center">
                    <div className="w-24 h-24 bg-main border-2 border-main rounded-full flex items-center justify-center mx-auto mb-4">
                        <User className="w-12 h-12 text-main" />
                    </div>
                    <h1 className="text-3xl font-bold text-main mb-2">
                        {profile?.nama || "User"}
                    </h1>
                    <p className="text-muted">{user?.email}</p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-4xl mx-auto px-6 py-12">
                {/* Profile Info Card */}
                <div className="bg-card border border-main rounded-xl p-8 mb-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-main">Informasi Profil</h2>
                        {!editing && (
                            <button
                                onClick={() => setEditing(true)}
                                className="flex items-center gap-2 px-4 py-2 bg-card border border-main hover:border-text text-main rounded-lg transition-colors font-medium"
                            >
                                <Edit2 className="w-4 h-4" />
                                Edit
                            </button>
                        )}
                    </div>

                    <div className="space-y-6">
                        {/* Nama */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-muted mb-2">
                                <User className="w-4 h-4" />
                                Nama Lengkap
                            </label>
                            {editing ? (
                                <input
                                    type="text"
                                    value={nama}
                                    onChange={(e) => setNama(e.target.value)}
                                    className="w-full p-3 rounded-lg bg-main border border-main text-main focus:outline-none focus:border-text transition-colors"
                                    placeholder="Masukkan nama lengkap"
                                />
                            ) : (
                                <p className="text-lg text-main font-medium">
                                    {profile?.nama || "-"}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-muted mb-2">
                                <Mail className="w-4 h-4" />
                                Email
                            </label>
                            <p className="text-lg text-main font-medium">{user?.email}</p>
                        </div>

                        {/* Role */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-muted mb-2">
                                <Shield className="w-4 h-4" />
                                Role
                            </label>
                            <span className={`inline-flex px-3 py-1 rounded-lg text-sm font-medium ${profile?.role === "admin"
                                ? "bg-card border border-main text-main"
                                : "bg-card border border-main text-muted"
                                }`}>
                                {profile?.role === "admin" ? "Administrator" : "Pengguna"}
                            </span>
                        </div>

                        {/* Created At */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-muted mb-2">
                                <Calendar className="w-4 h-4" />
                                Bergabung Sejak
                            </label>
                            <p className="text-lg text-main font-medium">
                                {new Date(user?.created_at).toLocaleDateString("id-ID", {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric"
                                })}
                            </p>
                        </div>
                    </div>

                    {/* Action Buttons (when editing) */}
                    {editing && (
                        <div className="flex gap-3 mt-6 pt-6 border-t border-main">
                            <button
                                onClick={handleUpdateProfile}
                                className="flex items-center gap-2 px-6 py-3 bg-card border border-main hover:border-text text-main rounded-lg transition-colors font-medium"
                            >
                                <Save className="w-4 h-4" />
                                Simpan
                            </button>
                            <button
                                onClick={handleCancel}
                                className="flex items-center gap-2 px-6 py-3 bg-card border border-main hover:border-text text-muted rounded-lg transition-colors font-medium"
                            >
                                <X className="w-4 h-4" />
                                Batal
                            </button>
                        </div>
                    )}
                </div>

                {/* Admin Link */}
                {profile?.role === "admin" && (
                    <div className="bg-card border border-main rounded-xl p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-semibold text-main mb-2">
                                    Admin Panel
                                </h3>
                                <p className="text-muted">
                                    Kelola mata pelajaran dan soal-soal
                                </p>
                            </div>
                            <Link
                                href="/admin"
                                className="flex items-center gap-2 px-6 py-3 bg-card border border-main hover:border-text text-main rounded-lg transition-colors font-medium"
                            >
                                <Shield className="w-4 h-4" />
                                Buka Admin
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}