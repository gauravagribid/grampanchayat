"use client";

import React from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PageHeader } from "@/components/page-header";
import { useTranslations } from "next-intl";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CheckCircle2 } from "lucide-react";

export default function SchemesPage() {
  const t = useTranslations("schemes")
  
  const schemes = [
    {
      title: t("pmayTitle"),
      category: "Housing",
      description: t("pmayDesc"),
      eligibility: [
        t("pmayEligibility1"),
        t("pmayEligibility2"),
        t("pmayEligibility3"),
      ],
      benefits: t("pmayBenefits"),
      howToApply: t("pmayHowToApply"),
      status: t("schemeActive"),
    },
    {
      title: t("mgnregaTitle"),
      category: "Employment",
      description: t("mgnregaDesc"),
      eligibility: [
        t("mgnregaEligibility1"),
        t("mgnregaEligibility2"),
      ],
      benefits: t("mgnregaBenefits"),
      howToApply: t("mgnregaHowToApply"),
      status: t("schemeActive"),
    },
    {
      title: t("ayushmanTitle"),
      category: "Health",
      description: t("ayushmanDesc"),
      eligibility: [
        t("ayushmanEligibility1"),
        t("ayushmanEligibility2"),
      ],
      benefits: t("ayushmanBenefits"),
      howToApply: t("ayushmanHowToApply"),
      status: t("schemeActive"),
    },
  ];

  const categories = [
    { key: "all", label: t("all") },
    { key: "housing", label: t("housing") },
    { key: "employment", label: t("employment") },
    { key: "welfare", label: t("welfare") },
    { key: "agriculture", label: t("agriculture") },
    { key: "pension", label: t("pension") },
    { key: "sanitation", label: t("sanitation") },
    { key: "health", label: t("health") },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-50 via-white to-green-100">
      <Header />
      <PageHeader
        title={t("title")}
        description={t("description")}
      />
      <main className="flex-1 container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          {/* Category Buttons */}
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold mb-4 text-green-800">
              {t("availableSchemes")}
            </h2>
            <p className="text-muted-foreground mb-6">
              {t("schemeInfo")}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <motion.div
                  key={category.key}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full border-green-600 text-green-700 hover:bg-green-600 hover:text-white"
                  >
                    {category.label}
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Scheme Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {schemes.map((scheme, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
              >
                <Card className="hover:shadow-xl transition-all border border-green-100 bg-white/70 backdrop-blur-md rounded-2xl">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex gap-2 mb-3">
                          <Badge className="bg-green-100 text-green-700">
                            {scheme.category}
                          </Badge>
                          <Badge
                            variant="outline"
                            className="text-green-600 border-green-600 flex items-center gap-1"
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            {scheme.status}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg font-semibold text-green-800">
                          {scheme.title}
                        </CardTitle>
                        <CardDescription className="text-gray-600 mt-1">
                          {scheme.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Accordion
                      type="single"
                      collapsible
                      className="w-full mt-2 text-sm"
                    >
                      <AccordionItem value="eligibility">
                        <AccordionTrigger>
                          {t("eligibility")}
                        </AccordionTrigger>
                        <AccordionContent>
                          <ul className="list-disc list-inside space-y-1 text-gray-600">
                            {scheme.eligibility.map((criteria, idx) => (
                              <li key={idx}>{criteria}</li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="benefits">
                        <AccordionTrigger>{t("benefits")}</AccordionTrigger>
                        <AccordionContent>
                          <p className="text-gray-600">{scheme.benefits}</p>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="apply">
                        <AccordionTrigger>
                          {t("howToApply")}
                        </AccordionTrigger>
                        <AccordionContent>
                          <p className="text-gray-600 mb-3">
                            {scheme.howToApply}
                          </p>
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700 text-white"
                          >
                            {t("applyNow")}
                          </Button>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
