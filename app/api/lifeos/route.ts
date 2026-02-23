import { NextResponse } from "next/server"
import { requireUser } from "@/core/api/require-user"

export async function GET() {
  const user = await requireUser()

  if (!user || user instanceof NextResponse) {
    return user
  }

  return NextResponse.json({
    message: "CS LifeOS ativo",
    userId: user.id,
    email: user.email,
  })
}