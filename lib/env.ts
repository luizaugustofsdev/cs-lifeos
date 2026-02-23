import "server-only"
import { z } from "zod"

const EnvSchema = z.object({
  APP_NAME: z.string().default("CS LifeOS"),

  WHATSAPP_VERIFY_TOKEN: z.string().min(10),
  WHATSAPP_ACCESS_TOKEN: z.string().min(20),

  SUPABASE_URL: z.string().url(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(20),

  OPENAI_API_KEY: z.string().min(20).optional(),
})

export const env = EnvSchema.parse({
  APP_NAME: process.env.APP_NAME,

  WHATSAPP_VERIFY_TOKEN: process.env.WHATSAPP_VERIFY_TOKEN,
  WHATSAPP_ACCESS_TOKEN: process.env.WHATSAPP_ACCESS_TOKEN,

  SUPABASE_URL: process.env.SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,

  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
})