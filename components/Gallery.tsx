'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Lightbox from './Lightbox'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll'
import { withBasePath } from '@/lib/paths'

interface GalleryProps {
  images: string[]
}

export default function Gallery({ images }: GalleryProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [itemsPerBatch, setItemsPerBatch] = useState(3)
  const [displayedCount, setDisplayedCount] = useState(3)

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 768
      setItemsPerBatch(isMobile ? 1 : 3)
      // Reset displayed count based on new batch size
      setDisplayedCount(isMobile ? 1 : 3)
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleLoadMore = () => {
    setDisplayedCount((prev) => Math.min(prev + itemsPerBatch, images.length))
  }

  const { sentinelRef } = useInfiniteScroll({ onLoadMore: handleLoadMore })

  const displayedImages = images.slice(0, displayedCount)

  return (
    <>
      <div className="app-gallery">
        {displayedImages.map((src) => (
          <button
            key={src}
            onClick={() => setSelected(src)}
            className="gallery-item"
            aria-label="Open image"
          >
            <Image
              src={withBasePath(src)}
              alt=""
              fill
              sizes="(max-width: 767px) calc(100vw - 3rem), calc((100vw - 320px - 9rem) / 3)"
              className="gallery-image"
            />
          </button>
        ))}
        <div ref={sentinelRef} className="gallery-sentinel" />
      </div>

      <Lightbox image={selected} onClose={() => setSelected(null)} />
    </>
  )
}
