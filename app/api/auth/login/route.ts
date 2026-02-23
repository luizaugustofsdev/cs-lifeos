import { NextResponse } from "next/server"
import { supabaseClient } from "@/lib/supabase"

export async function POST(req: Request) {
  const { email } = await req.json()

  const { error } = await supabaseClient.auth.signInWithOtp({
    email,
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json({ success: true })
}