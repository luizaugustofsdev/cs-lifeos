"use client"

import { supabase } from "@/lib/auth/client"
import { useState } from "react"

export default function Signup() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const signup = async () => {
    await supabase.auth.signUp({
      email,
      password,
    })
  }

  return (
    <div>
      <input onChange={e=>setEmail(e.target.value)} />
      <input type="password" onChange={e=>setPassword(e.target.value)} />
      <button onClick={signup}>Criar conta</button>
    </div>
  )
}