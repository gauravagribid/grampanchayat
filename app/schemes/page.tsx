"use client";

import React from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PageHeader } from "@/components/page-header";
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

const schemes = [
  {
    title: "Pradhan Mantri Awas Yojana (PMAY)",
    category: "Housing",
    description:
      "Financial assistance for construction of pucca houses for rural poor.",
    eligibility: [
      "Annual household income below ₹3 lakh",
      "Family should not own a pucca house",
      "No family member should have availed central assistance under any housing scheme",
    ],
    benefits:
      "Financial assistance of ₹1.20 lakh to ₹1.30 lakh for construction of house.",
    howToApply:
      "Apply online through PMAY portal or visit Panchayat office with required documents.",
    status: "Active",
  },
  {
    title: "Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)",
    category: "Employment",
    description:
      "Guaranteed 100 days of wage employment in a financial year to rural households.",
    eligibility: [
      "Adult members of rural households willing to do unskilled manual work",
      "Must be registered with the Gram Panchayat",
    ],
    benefits:
      "Minimum 100 days of guaranteed wage employment per household per year.",
    howToApply:
      "Register at the Gram Panchayat office with proof of residence and identity.",
    status: "Active",
  },
  {
    title: "Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana",
    category: "Health",
    description:
      "Health insurance scheme providing coverage up to ₹5 lakh per family per year.",
    eligibility: [
      "Families identified as per SECC 2011",
      "Deprived and vulnerable families",
    ],
    benefits:
      "Cashless health insurance coverage up to ₹5 lakh per family per year.",
    howToApply:
      "Check eligibility and get Ayushman Card from nearest Common Service Center.",
    status: "Active",
  },
];

const categories = [
  "All",
  "Housing",
  "Employment",
  "Welfare",
  "Agriculture",
  "Pension",
  "Sanitation",
  "Health",
];

export default function SchemesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-50 via-white to-green-100">
      <Header />
      <PageHeader
        title="सरकारी योजना"
        description="शासकीय योजना आणि लाभांची माहिती येथे पहा"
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
              उपलब्ध योजना
            </h2>
            <p className="text-muted-foreground mb-6">
              विविध शासकीय योजना व त्यांच्या अर्ज प्रक्रियेची माहिती.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <motion.div
                  key={category}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full border-green-600 text-green-700 hover:bg-green-600 hover:text-white"
                  >
                    {category}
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
                          पात्रता निकष (Eligibility)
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
                        <AccordionTrigger>लाभ (Benefits)</AccordionTrigger>
                        <AccordionContent>
                          <p className="text-gray-600">{scheme.benefits}</p>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="apply">
                        <AccordionTrigger>
                          अर्ज कसा करावा (How to Apply)
                        </AccordionTrigger>
                        <AccordionContent>
                          <p className="text-gray-600 mb-3">
                            {scheme.howToApply}
                          </p>
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700 text-white"
                          >
                            Apply Now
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
