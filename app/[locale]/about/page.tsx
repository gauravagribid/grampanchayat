"use client";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, Target, Users, ClipboardList, Landmark } from "lucide-react";

export default function AboutPage() {
  const t = useTranslations();
  
  // Animation presets
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-amber-50 to-white">
      <Header />
      <PageHeader
        title={t("about.title")}
        description={t("about.description")}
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
            {t("about.aboutTitle")}
          </h2>
          <p className="text-muted-foreground leading-relaxed text-lg">
            {t("about.aboutDesc")}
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
                <CardTitle>{t("about.vision")}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                <p>
                  {t("about.visionDesc")}
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }}>
            <Card className="border-l-4 border-green-500 shadow-md transition">
              <CardHeader className="flex items-center space-x-3">
                <Users className="w-6 h-6 text-green-600" />
                <CardTitle>{t("about.mission")}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground leading-relaxed">
                  <li>{t("about.mission1")}</li>
                  <li>{t("about.mission2")}</li>
                  <li>{t("about.mission3")}</li>
                  <li>{t("about.mission4")}</li>
                  <li>{t("about.mission5")}</li>
                  <li>{t("about.mission6")}</li>
                  <li>{t("about.mission7")}</li>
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
            <h2 className="text-2xl font-semibold">{t("about.workResponsibilities")}</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: t("about.administrative"),
                icon: <Building className="w-5 h-5 text-amber-600" />,
                items: t.raw("about.administrativeItems"),
              },
              {
                title: t("about.development"),
                icon: <Landmark className="w-5 h-5 text-green-600" />,
                items: t.raw("about.developmentItems"),
              },
              {
                title: t("about.welfare"),
                icon: <Users className="w-5 h-5 text-pink-600" />,
                items: t.raw("about.welfareItems"),
              },
              {
                title: t("about.regulatory"),
                icon: <ClipboardList className="w-5 h-5 text-blue-600" />,
                items: t.raw("about.regulatoryItems"),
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
