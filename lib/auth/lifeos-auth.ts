import { supabaseClient } from "@/lib/supabase"
import { cookies } from "next/headers"

export async function getSessionUser() {
  const supabase = supabaseClient

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    return null
  }

  return user
}