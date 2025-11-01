"use client"

import { Bell } from "lucide-react"

const news = [
  "नवीन पाणी पुरवठा योजना लवकरच सुरू होणार",
  "ग्रामसभा बैठक दिनांक २५ ऑक्टोबर २०२५",
  "स्वच्छता अभियान - सर्व नागरिकांनी सहभाग घ्यावा",
  "रस्ते दुरुस्तीचे काम प्रगतीपथावर",
  "मनरेगा अंतर्गत नवीन रोजगार संधी उपलब्ध",
]

export function NewsTicker() {
  return (
    <section className="bg-accent text-accent-foreground py-4 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 flex-shrink-0">
            <Bell className="w-5 h-5 animate-pulse" />
            <span className="font-bold text-sm md:text-base">ताज्या बातम्या:</span>
          </div>
          <div className="flex-1 overflow-hidden relative">
            <div className="flex animate-marquee whitespace-nowrap">
              {/* First set of news items */}
              {news.map((item, index) => (
                <span key={`first-${index}`} className="text-sm md:text-base mx-8 inline-flex items-center">
                  <span className="w-2 h-2 bg-current rounded-full mr-3"></span>
                  {item}
                </span>
              ))}
              {/* Duplicate set for seamless loop */}
              {news.map((item, index) => (
                <span key={`second-${index}`} className="text-sm md:text-base mx-8 inline-flex items-center">
                  <span className="w-2 h-2 bg-current rounded-full mr-3"></span>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
