"use client";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, Target, Users, ClipboardList, Landmark } from "lucide-react";

export default function AboutPage() {
  // Animation presets
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-amber-50 to-white">
      <Header />
      <PageHeader
        title="आमच्याबद्दल"
        description="आमच्या ग्रामपंचायतीच्या दृष्टी, ध्येय आणि कार्यांविषयी जाणून घ्या"
      />

      <main className="flex-1 container mx-auto px-4 py-12 space-y-16">
        {/* Intro Section */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-amber-700 mb-4">
            आमच्या ग्रामपंचायतीबद्दल
          </h2>
          <p className="text-muted-foreground leading-relaxed text-lg">
            ग्रामपंचायत ही भारतातील ग्रामीण स्थानिक स्वराज्य संस्थेचा कणा आहे,
            जी गावातील समुदायाचा आवाज दर्शवते. आमची पंचायत तळागाळातील शासनाची
            प्राथमिक एकक म्हणून काम करते आणि आमच्या गावाच्या कल्याण व विकासासाठी
            सतत प्रयत्नशील आहे.
          </p>
        </motion.section>

        {/* Vision and Mission */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          <motion.div whileHover={{ scale: 1.02 }}>
            <Card className="border-l-4 border-amber-500 shadow-md transition">
              <CardHeader className="flex items-center space-x-3">
                <Target className="w-6 h-6 text-amber-600" />
                <CardTitle>आमची दृष्टी</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                <p>
                  एक स्वावलंबी, समृद्ध आणि शाश्वत ग्रामीण समुदाय तयार करणे जिथे
                  प्रत्येक नागरिकाला मूलभूत सुविधा, दर्जेदार शिक्षण, आरोग्यसेवा
                  आणि आर्थिक वाढीच्या संधी उपलब्ध असतील.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }}>
            <Card className="border-l-4 border-green-500 shadow-md transition">
              <CardHeader className="flex items-center space-x-3">
                <Users className="w-6 h-6 text-green-600" />
                <CardTitle>आमचे ध्येय</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground leading-relaxed">
                  <li>पारदर्शक आणि जबाबदार शासन सुनिश्चित करणे</li>
                  <li>कल्याणकारी योजना प्रभावीपणे राबवणे</li>
                  <li>पायाभूत सुविधांचा विकास आणि देखभाल</li>
                  <li>शिक्षण आणि आरोग्य सुविधा वाढवणे</li>
                  <li>आर्थिक विकास आणि रोजगार संधी निर्माण करणे</li>
                  <li>स्थानिक संस्कृतीचे संवर्धन करणे</li>
                  <li>पर्यावरणीय शाश्वतता राखणे</li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Work & Responsibilities */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <ClipboardList className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-semibold">कार्ये आणि जबाबदाऱ्या</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "प्रशासकीय कार्ये",
                icon: <Building className="w-5 h-5 text-amber-600" />,
                items: [
                  "जन्म आणि मृत्यू नोंदणी",
                  "दाखले जारी करणे",
                  "कर संकलन",
                  "नोंदींची देखभाल",
                ],
              },
              {
                title: "विकास कार्ये",
                icon: <Landmark className="w-5 h-5 text-green-600" />,
                items: [
                  "रस्ते व पायाभूत सुविधा",
                  "पाणीपुरवठा",
                  "रस्त्यावरील दिवे",
                  "सार्वजनिक आरोग्य",
                ],
              },
              {
                title: "कल्याणकारी कार्ये",
                icon: <Users className="w-5 h-5 text-pink-600" />,
                items: [
                  "कल्याण योजना",
                  "महिला-बाल विकास",
                  "असुरक्षित घटकांना समर्थन",
                  "शिक्षण प्रोत्साहन",
                ],
              },
              {
                title: "नियामक कार्ये",
                icon: <ClipboardList className="w-5 h-5 text-blue-600" />,
                items: [
                  "इमारत परवानगी",
                  "बाजार नियमन",
                  "पर्यावरण संरक्षण",
                  "विवाद निराकरण",
                ],
              },
            ].map((section, index) => (
              <motion.div key={index} whileHover={{ scale: 1.03 }}>
                <Card className="shadow-sm hover:shadow-md transition border-t-4 border-amber-300">
                  <CardHeader className="flex items-center space-x-2">
                    {section.icon}
                    <CardTitle className="text-lg">{section.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      {section.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
