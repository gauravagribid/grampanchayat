"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, ArrowRight } from "lucide-react"
import Link from "next/link"

export function LatestUpdates() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const updates = [
    {
      title: "नवीन पाणी पुरवठा योजना मंजूर",
      date: "15 जानेवारी 2025",
      category: "विकास",
      description: "गावातील सर्व भागांसाठी 24 तास पाणी पुरवठा योजना मंजूर झाली आहे.",
    },
    {
      title: "स्वच्छता अभियान यशस्वी",
      date: "10 जानेवारी 2025",
      category: "स्वच्छता",
      description: "गावातील स्वच्छता अभियानात 500+ नागरिकांनी सहभाग घेतला.",
    },
    {
      title: "नवीन शाळा इमारत उद्घाटन",
      date: "5 जानेवारी 2025",
      category: "शिक्षण",
      description: "प्राथमिक शाळेची नवीन इमारत मुख्यमंत्र्यांच्या हस्ते उद्घाटन झाले.",
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">ताज्या घडामोडी</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">ग्रामपंचायतीच्या नवीनतम बातम्या आणि अपडेट्स</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {updates.map((update, index) => (
            <Card
              key={index}
              className={`p-6 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 group ${
                isVisible ? "animate-slide-in-left" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <Badge className="mb-3 bg-green-100 text-green-700 hover:bg-green-200">{update.category}</Badge>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                {update.title}
              </h3>
              <div className="flex items-center text-sm text-gray-500 mb-3">
                <Calendar className="w-4 h-4 mr-2" />
                {update.date}
              </div>
              <p className="text-gray-600 mb-4">{update.description}</p>
              <Link
                href="/notices"
                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium group-hover:translate-x-2 transition-transform"
              >
                अधिक वाचा
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
