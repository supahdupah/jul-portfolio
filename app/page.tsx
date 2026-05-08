import Gallery from '@/components/Gallery'
import overviewImages from '@/data/overview'

export default function HomePage() {
  return (
    <div className="min-h-screen px-6 pb-10 pt-6 md:px-10 xl:px-16">
      <Gallery images={overviewImages} />
    </div>
  )
}
