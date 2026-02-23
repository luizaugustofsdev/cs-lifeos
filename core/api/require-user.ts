import { NextResponse } from "next/server"
import { getSessionUser } from "@/lib/auth/lifeos-auth"

export async function requireUser() {
  const user = await getSessionUser()

  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    )
  }

  return user
}