"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Quote } from "lucide-react"

export function Testimonials() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const testimonials = [
    {
      name: "रमेश पाटील",
      role: "शेतकरी",
      content: "ग्रामपंचायतीने शेतकऱ्यांसाठी केलेले काम खरोखरच कौतुकास्पद आहे. पाणी पुरवठा योजनेमुळे आमच्या शेतीला खूप फायदा झाला आहे.",
      image: "/indian-farmer-portrait.png",
    },
    {
      name: "सुनिता देशमुख",
      role: "गृहिणी",
      content: "स्वच्छता अभियान आणि कचरा व्यवस्थापनामुळे आमचे गाव खूप स्वच्छ झाले आहे. ग्रामपंचायतीचे आभार.",
      image: "/indian-woman-portrait.png",
    },
    {
      name: "संजय कुलकर्णी",
      role: "व्यापारी",
      content: "रस्ते बांधकाम आणि विद्युतीकरणामुळे व्यवसायाला चालना मिळाली आहे. ग्रामपंचायतीचे काम उत्तम आहे.",
      image: "/indian-businessman-portrait.png",
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">नागरिकांचे अभिप्राय</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">ग्रामपंचायतीच्या कामाबद्दल नागरिकांचे विचार</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className={`p-6 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <Quote className="w-10 h-10 text-blue-200 mb-4" />
              <p className="text-gray-700 mb-6 italic leading-relaxed">"{testimonial.content}"</p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
