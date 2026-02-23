import { supabaseClient } from "@/lib/supabase"

export const auth = {
  signInWithMagicLink: async (email: string) => {
    return supabaseClient.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: "http://localhost:3001",
      },
    })
  },

  signOut: async () => {
    return supabaseClient.auth.signOut()
  },

  getUser: async () => {
    const { data } = await supabaseClient.auth.getUser()
    return data.user
  },
}