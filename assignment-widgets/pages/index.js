import Layout from '../components/Layout'
import TabsWidget from '../components/TabsWidget'
import GalleryWidget from '../components/GalleryWidget'

export default function Home() {
  return (
    <Layout>
      <div className="flex flex-col md:items-start items-center gap-6 w-full">
        <TabsWidget />
        <GalleryWidget />
      </div>
    </Layout>
  )
}
