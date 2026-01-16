import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function shouldUseMockLLM() {
  // Explicit override always wins
  if (process.env.MOCK_LLM === "true") return true
  if (process.env.MOCK_LLM === "false") return false

  // Default behavior:
  // - Non-production => mock (great for local dev + Vercel preview)
  // - Production => real LLM (unless key missing, then fallback to mock)
  const isProd = process.env.NODE_ENV === "production"
  if (!isProd) return true

  // In prod, if there's no key, fallback to mock to avoid hard-breaking
  // (optional — you can choose to error instead)
  return !process.env.OPENAI_API_KEY
}
