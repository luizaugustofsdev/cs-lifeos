"use client"

import { useState } from "react"
import { auth } from "@/lib/auth/supabase-auth"

export default function Home() {
  const [email, setEmail] = useState("")

  const handleLogin = async () => {
    await auth.signInWithMagicLink(email)
    alert("Verifique seu email 🚀")
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">CS LifeOS</h1>

      <input
        className="border p-2"
        placeholder="Seu email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button
        className="bg-black text-white px-4 py-2"
        onClick={handleLogin}
      >
        Entrar no LifeOS
      </button>
    </main>
  )
}