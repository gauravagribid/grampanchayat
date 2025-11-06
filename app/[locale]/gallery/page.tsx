import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar } from "lucide-react"
import { getTranslations } from "next-intl/server"

export default async function GalleryPage() {
  const t = await getTranslations("gallery")
  
  const galleryItems = [
    {
      title: t("item1Title"),
      date: "2025-01-20",
      category: "Meetings",
      image: "/village-meeting-hall-with-people.jpg",
    },
    {
      title: t("item2Title"),
      date: "2025-01-15",
      category: "Infrastructure",
      image: "/rural-road-construction-work.jpg",
    },
    {
      title: t("item3Title"),
      date: "2025-01-18",
      category: "Health",
      image: "/vaccination-camp-in-village.jpg",
    },
    {
      title: t("item4Title"),
      date: "2025-01-10",
      category: "Infrastructure",
      image: "/water-pipeline-installation-in-village.jpg",
    },
    {
      title: t("item5Title"),
      date: "2024-08-15",
      category: "Events",
      image: "/independence-day-celebration-in-village.jpg",
    },
    {
      title: t("item6Title"),
      date: "2024-10-02",
      category: "Sanitation",
      image: "/village-cleanliness-drive.jpg",
    },
    {
      title: t("item7Title"),
      date: "2024-12-20",
      category: "Infrastructure",
      image: "/street-light-installation-in-village.jpg",
    },
    {
      title: t("item8Title"),
      date: "2024-11-25",
      category: "Welfare",
      image: "/women-self-help-group-meeting.jpg",
    },
    {
      title: t("item9Title"),
      date: "2024-07-15",
      category: "Environment",
      image: "/tree-plantation-in-village.jpg",
    },
    {
      title: t("item10Title"),
      date: "2024-09-10",
      category: "Events",
      image: "/village-sports-day-event.jpg",
    },
    {
      title: t("item11Title"),
      date: "2024-12-01",
      category: "Welfare",
      image: "/pension-distribution-in-village.jpg",
    },
    {
      title: t("item12Title"),
      date: "2024-06-20",
      category: "Education",
      image: "/school-building-renovation-work.jpg",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHeader title={t("title")} description={t("description")} />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">{t("recentActivities")}</h2>
            <p className="text-muted-foreground mb-6">
              {t("browseDesc")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2">
                    <span className="px-2 py-1 bg-background/90 backdrop-blur-sm rounded text-xs font-medium">
                      {item.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2 line-clamp-2">{item.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {new Date(item.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
