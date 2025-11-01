"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { FileText, MessageSquare, Briefcase, Users, Bell, Eye } from "lucide-react"

const actions = [
  {
    title: "प्रमाणपत्रासाठी अर्ज",
    description: "जन्म, मृत्यू, रहिवासी प्रमाणपत्र",
    icon: FileText,
    href: "/services/birth-certificate",
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "तक्रार नोंदवा",
    description: "आपली समस्या आमच्यापर्यंत पोहोचवा",
    icon: MessageSquare,
    href: "/grievance",
    color: "from-green-500 to-green-600",
  },
  {
    title: "योजना",
    description: "सरकारी योजनांची माहिती",
    icon: Briefcase,
    href: "/schemes",
    color: "from-orange-500 to-orange-600",
  },
  {
    title: "सदस्य माहिती",
    description: "पंचायत सदस्यांची यादी",
    icon: Users,
    href: "/members",
    color: "from-purple-500 to-purple-600",
  },
  {
    title: "सूचना",
    description: "ताज्या घोषणा आणि निविदा",
    icon: Bell,
    href: "/notices",
    color: "from-red-500 to-red-600",
  },
  {
    title: "पारदर्शकता",
    description: "बजेट, ऑडिट आणि अहवाल",
    icon: Eye,
    href: "/transparency",
    color: "from-teal-500 to-teal-600",
  },
]

export function QuickActions() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">त्वरित सेवा</h2>
          <p className="text-muted-foreground text-lg text-pretty">आपल्या सोयीसाठी ऑनलाइन सेवा</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {actions.map((action, index) => {
            const Icon = action.icon
            return (
              <Link
                key={action.href}
                href={action.href}
                className={`group transition-all duration-500 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="bg-card rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden h-full">
                  <div className={`bg-gradient-to-r ${action.color} p-6 text-white`}>
                    <Icon className="w-12 h-12 mb-4 group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="text-xl font-bold mb-2">{action.title}</h3>
                    <p className="text-sm opacity-90">{action.description}</p>
                  </div>
                  <div className="p-4 bg-white">
                    <span className="text-sm font-medium text-primary group-hover:underline">अधिक माहिती →</span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
