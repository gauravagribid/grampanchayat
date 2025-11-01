"use client";

import React from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  }),
};

export default function ContactPage() {
  const contactInfo = [
    {
      title: "📍 कार्यालयाचा पत्ता",
      details: "ग्रामपंचायत नांदगाव, तालुका कराड, जिल्हा सातारा, महाराष्ट्र",
    },
    {
      title: "📞 संपर्क क्रमांक",
      details: "02166 - 123456 / 789012",
    },
    {
      title: "✉️ ई-मेल",
      details: "nandgaon.grampanchayat@gmail.com",
    },
    {
      title: "🕓 कार्यालय वेळ",
      details: "सोमवार ते शुक्रवार: सकाळी १० ते सायंकाळी ६",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-green-50 via-white to-gray-50">
      {/* Header */}
      <Header />

      {/* Page Header */}
      <PageHeader
        title="संपर्क साधा"
        description="ग्रामपंचायत नांदगावशी संपर्क साधा — आम्ही आपल्या सेवेसाठी सदैव तत्पर आहोत."
      />

      <main className="flex-1 container mx-auto px-4 py-12 space-y-16">
        {/* Contact Info Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={fadeUp}
              className="flex"
            >
              <Card className="flex flex-col justify-center items-center text-center h-full w-full rounded-2xl border border-green-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white">
                <CardContent className="p-6 flex flex-col justify-center items-center space-y-3 h-full">
                  <h3 className="text-xl font-semibold text-green-700">
                    {item.title}
                  </h3>
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {item.details}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.section>

        {/* Contact Form */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={5}
          className="max-w-4xl mx-auto"
        >
          <Card className="rounded-2xl shadow-lg border border-green-100 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl text-green-700 font-bold">
                संदेश पाठवा
              </CardTitle>
              <CardDescription className="text-gray-600">
                खालील फॉर्म भरून आपला संदेश आम्हाला पाठवा. आम्ही लवकरच आपल्याशी
                संपर्क साधू.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">पूर्ण नाव *</Label>
                    <Input
                      id="name"
                      placeholder="आपले पूर्ण नाव टाका"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">ई-मेल *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="आपला ई-मेल टाका"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">मोबाईल क्रमांक *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">विषय *</Label>
                    <Input
                      id="subject"
                      placeholder="आपल्या संदेशाचा विषय"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">संदेश *</Label>
                  <Textarea
                    id="message"
                    placeholder="आपला संदेश येथे लिहा..."
                    rows={5}
                    required
                  />
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold text-lg py-3 rounded-xl transition-all duration-300"
                  >
                    संदेश पाठवा
                  </Button>
                </motion.div>
              </form>
            </CardContent>
          </Card>
        </motion.section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
