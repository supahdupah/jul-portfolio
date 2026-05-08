'use client'

import { withBasePath } from '@/lib/paths'

interface Props {
  image: string | null
  onClose: () => void
}

export default function Lightbox({ image, onClose }: Props) {
  if (!image) return null

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4"
    >
      <img
        src={withBasePath(image)}
        alt=""
        className="max-w-full max-h-full object-contain"
      />
    </div>
  )
}
