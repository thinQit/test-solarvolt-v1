'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 bg-background text-foreground px-4 text-center">
      <h2 className="text-3xl font-semibold">Something went wrong.</h2>
      <p className="text-muted-foreground max-w-xl">{error.message || 'Please try again.'}</p>
      <button
        onClick={() => reset()}
        className="bg-primary text-primary-foreground rounded-lg px-6 py-3 font-semibold uppercase tracking-wide transition-all duration-200 hover:scale-105"
      >
        Try again
      </button>
    </div>
  )
}
