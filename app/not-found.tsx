import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-background text-foreground px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-bold">Page not found</h1>
      <p className="text-muted-foreground mt-3">The page you’re looking for doesn’t exist.</p>
      <Link
        href="/"
        className="mt-6 bg-primary text-primary-foreground rounded-lg px-6 py-3 font-semibold uppercase tracking-wide transition-all duration-200 hover:scale-105"
      >
        Back to Home
      </Link>
    </div>
  )
}
