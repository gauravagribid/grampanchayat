import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"

const galleryItems = [
  {
    title: "Gram Sabha Meeting - January 2025",
    date: "2025-01-20",
    category: "Meetings",
    image: "/village-meeting-hall-with-people.jpg",
  },
  {
    title: "Road Construction Work - Main Street",
    date: "2025-01-15",
    category: "Infrastructure",
    image: "/rural-road-construction-work.jpg",
  },
  {
    title: "Vaccination Drive for Children",
    date: "2025-01-18",
    category: "Health",
    image: "/vaccination-camp-in-village.jpg",
  },
  {
    title: "Water Pipeline Installation - Ward 3",
    date: "2025-01-10",
    category: "Infrastructure",
    image: "/water-pipeline-installation-in-village.jpg",
  },
  {
    title: "Independence Day Celebration 2024",
    date: "2024-08-15",
    category: "Events",
    image: "/independence-day-celebration-in-village.jpg",
  },
  {
    title: "Cleanliness Drive - Swachh Bharat",
    date: "2024-10-02",
    category: "Sanitation",
    image: "/village-cleanliness-drive.jpg",
  },
  {
    title: "Street Light Installation - Ward 5",
    date: "2024-12-20",
    category: "Infrastructure",
    image: "/street-light-installation-in-village.jpg",
  },
  {
    title: "Women Self Help Group Meeting",
    date: "2024-11-25",
    category: "Welfare",
    image: "/women-self-help-group-meeting.jpg",
  },
  {
    title: "Tree Plantation Drive",
    date: "2024-07-15",
    category: "Environment",
    image: "/tree-plantation-in-village.jpg",
  },
  {
    title: "Sports Day for Youth",
    date: "2024-09-10",
    category: "Events",
    image: "/village-sports-day-event.jpg",
  },
  {
    title: "Pension Distribution Camp",
    date: "2024-12-01",
    category: "Welfare",
    image: "/pension-distribution-in-village.jpg",
  },
  {
    title: "School Building Renovation",
    date: "2024-06-20",
    category: "Education",
    image: "/school-building-renovation-work.jpg",
  },
]

const categories = [
  "All",
  "Infrastructure",
  "Meetings",
  "Health",
  "Events",
  "Welfare",
  "Sanitation",
  "Environment",
  "Education",
]

export default function GalleryPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHeader title="Photo Gallery" description="Visual documentation of our activities and development work" />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Recent Activities</h2>
            <p className="text-muted-foreground mb-6">
              Browse through photos of various events, development projects, and community activities
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button key={category} variant="outline" size="sm">
                  {category}
                </Button>
              ))}
            </div>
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
