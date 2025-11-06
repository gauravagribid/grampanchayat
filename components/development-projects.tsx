"use client"

import { useState, useEffect } from "react"
import { useTranslations } from "next-intl"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import Image from "next/image"

export function DevelopmentProjects() {
  const t = useTranslations()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const projects = [
    {
      image: "/rural-road-construction-work.jpg",
      title: t("developmentProjects.roadConstruction"),
      description: t("developmentProjects.roadConstructionDesc"),
      progress: 75,
      status: t("developmentProjects.inProgress"),
      budget: "₹50 लाख",
      color: "from-blue-500 to-blue-600",
    },
    {
      image: "/water-pipeline-installation-in-village.jpg",
      title: t("developmentProjects.waterSupply"),
      description: t("developmentProjects.waterSupplyDesc"),
      progress: 60,
      status: t("developmentProjects.inProgress"),
      budget: "₹35 लाख",
      color: "from-cyan-500 to-cyan-600",
    },
    {
      image: "/street-light-installation-in-village.jpg",
      title: t("developmentProjects.electrification"),
      description: t("developmentProjects.electrificationDesc"),
      progress: 90,
      status: t("developmentProjects.almostComplete"),
      budget: "₹25 लाख",
      color: "from-yellow-500 to-yellow-600",
    },
    {
      image: "/village-meeting-hall-with-people.jpg",
      title: t("developmentProjects.communityCenter"),
      description: t("developmentProjects.communityCenterDesc"),
      progress: 45,
      status: t("developmentProjects.inProgress"),
      budget: "₹75 लाख",
      color: "from-green-500 to-green-600",
    },
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t("developmentProjects.title")}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">{t("developmentProjects.subtitle")}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`overflow-hidden hover:shadow-2xl transition-all duration-500 group ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-60 group-hover:opacity-70 transition-opacity`}
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-sm font-semibold text-gray-900">{project.budget}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-white/90 text-sm">{project.description}</p>
                </div>
              </div>
              <div className="p-6 bg-white">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-600">{t("developmentProjects.progressStatus")}</span>
                    <span className="text-sm font-bold text-gray-900">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-3" />
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">{project.status}</span>
                    <span className="text-xs font-semibold text-blue-600">{t("common.viewDetails")} →</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
