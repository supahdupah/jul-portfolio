import { useEffect, useRef, useState, useCallback } from 'react'

interface UseInfiniteScrollOptions {
  onLoadMore: () => void
  threshold?: number
}

export function useInfiniteScroll({ onLoadMore, threshold = 0.1 }: UseInfiniteScrollOptions) {
  const sentinelRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries
      if (entry.isIntersecting && !isLoading) {
        setIsLoading(true)
        onLoadMore()
        setIsLoading(false)
      }
    },
    [isLoading, onLoadMore]
  )

  useEffect(() => {
    if (!sentinelRef.current) return

    const observer = new IntersectionObserver(handleIntersection, {
      threshold,
      rootMargin: '200px',
    })

    observer.observe(sentinelRef.current)

    return () => {
      observer.disconnect()
    }
  }, [handleIntersection])

  return { sentinelRef }
}
