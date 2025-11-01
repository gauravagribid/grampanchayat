"use client"

import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const banners = [
  {
    image: "/beautiful-indian-village-landscape-with-green-fiel.jpg",
    title: "स्वागत आहे नांदगाव ग्रामपंचायतीत",
    subtitle: "पारदर्शकता, विकास आणि सेवा - आमचे ध्येय",
  },
  {
    image: "/village-development-banner.jpg",
    title: "गावाचा विकास - आमची प्राथमिकता",
    subtitle: "रस्ते, पाणीपुरवठा आणि विद्युतीकरण प्रकल्प प्रगतीपथावर",
  },
  {
    image: "/digital-services-banner.jpg",
    title: "डिजिटल सेवा आता तुमच्या हातात",
    subtitle: "ऑनलाइन अर्ज करा आणि वेळ वाचवा",
  },
  {
    image: "/community-welfare-banner.jpg",
    title: "समाज कल्याण योजना",
    subtitle: "प्रत्येक नागरिकासाठी सरकारी योजनांचा लाभ",
  },
]

export function Banner() {
  const [currentBanner, setCurrentBanner] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length)
  }

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length)
  }

  const goToBanner = (index: number) => {
    setCurrentBanner(index)
  }

  return (
    <section className="relative h-[400px] md:h-[500px] overflow-hidden">
      {banners.map((banner, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentBanner ? "opacity-100" : "opacity-0"
          }`}
        >
          <img src={banner.image || "/placeholder.svg"} alt={banner.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
        </div>
      ))}

      <div className="relative h-full flex items-center justify-center">
        <div
          className={`text-center text-white px-4 transition-all duration-1000 delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">{banners[currentBanner].title}</h2>
          <p className="text-lg md:text-xl opacity-90 text-pretty">{banners[currentBanner].subtitle}</p>
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
        onClick={prevBanner}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
        onClick={nextBanner}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToBanner(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentBanner ? "bg-white w-8" : "bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Go to banner ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
