import { Header } from "@/components/header"
import { Banner } from "@/components/banner"
import { QuickActions } from "@/components/quick-actions"
import { NewsTicker } from "@/components/news-ticker"
import { StatsSection } from "@/components/stats-section"
import { LatestUpdates } from "@/components/latest-updates"
import { DevelopmentProjects } from "@/components/development-projects"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Banner />
      <main className="flex-1">
        <QuickActions />
        <NewsTicker />
        <StatsSection />
        <LatestUpdates />
        <DevelopmentProjects />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}


