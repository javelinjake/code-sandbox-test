import type { ReactNode } from 'react'

type StatusMessageProps = {
  tone?: 'info' | 'error'
  children: ReactNode
}

// role="alert" is announced by screen readers straight away.
// role="status" is announced politely, when the user is idle.
export function StatusMessage({ tone = 'info', children }: StatusMessageProps) {
  const role = tone === 'error' ? 'alert' : 'status'

  return <p role={role}>{children}</p>
}
