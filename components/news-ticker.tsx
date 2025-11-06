"use client"

import { useTranslations } from "next-intl"
import { Bell } from "lucide-react"

export function NewsTicker() {
  const t = useTranslations()

  const news = [
    t("newsTicker.news1"),
    t("newsTicker.news2"),
    t("newsTicker.news3"),
    t("newsTicker.news4"),
    t("newsTicker.news5"),
  ]
  return (
    <section className="bg-accent text-accent-foreground py-4 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 flex-shrink-0">
            <Bell className="w-5 h-5 animate-pulse" />
            <span className="font-bold text-sm md:text-base">{t("newsTicker.latestNews")}:</span>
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
