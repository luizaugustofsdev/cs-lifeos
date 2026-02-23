import { supabaseClient } from "@/lib/supabase"

export async function getUserWorkspace(userId: string) {
  const { data, error } = await supabaseClient
    .from("workspace_members")
    .select("workspace_id")
    .eq("user_id", userId)
    .single()

  if (error) return null

  return data.workspace_id
}