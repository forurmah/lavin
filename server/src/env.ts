import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { z } from 'zod'

// server/.env sits one folder up from both src/ (tsx) and dist/ (built). Node 24 reads it natively,
// so no dotenv package is needed.
const envFile = fileURLToPath(new URL('../.env', import.meta.url))
if (existsSync(envFile)) process.loadEnvFile(envFile)

const schema = z.object({
  DB_HOST: z.string().min(1),
  DB_PORT: z.coerce.number().int().positive().default(3306),
  DB_USER: z.string().min(1),
  DB_PASSWORD: z.string(),
  DB_NAME: z.string().min(1),
  PORT: z.coerce.number().int().positive().default(4000),
})

const parsed = schema.safeParse(process.env)

if (!parsed.success) {
  // Only the variable NAMES go into the message, never their values.
  const names = parsed.error.issues.map((issue) => issue.path.join('.')).join(', ')
  throw new Error(`server/.env is missing or incomplete (${names}). Copy server/.env.example to server/.env and fill it in.`)
}

export const env = parsed.data
