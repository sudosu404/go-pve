import { Code, Route } from 'lucide-react'

export const fileTypeLabels = {
  config: { label: 'Tailnet Config', icon: Code },
  provider: { label: 'Route Files', icon: Route },
  middleware: { label: 'Middleware Compose', icon: Code },
} as const
