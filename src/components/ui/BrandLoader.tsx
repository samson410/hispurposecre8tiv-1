// Accessible branded loading mark used by Next.js route loading states.
export function BrandLoader() {
  return <div className="brand-loader" role="status" aria-label="Loading Kora Frame"><span className="wordmark loader-wordmark"><strong>KORA</strong><span>FRAME</span></span><span className="sr-only">Loading</span></div>
}
