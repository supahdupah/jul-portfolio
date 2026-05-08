interface Props {
  videos: string[]
}

export default function VideoGrid({ videos }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 md:p-10">
      {videos.map((src) => (
        <video key={src} controls playsInline className="w-full">
          <source src={src} />
        </video>
      ))}
    </div>
  )
}
