"use client";

import { motion } from "framer-motion";
import Image from "next/image";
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
import { Calendar, Download, Eye } from "lucide-react";

const notices = [
  {
    title: "Public Notice: Road Construction Work",
    description:
      "Notice regarding the upcoming road construction work on Main Street. Work will commence from 15th January 2025.",
    date: "2025-01-10",
    category: "Infrastructure",
    type: "Public Notice",
    status: "Active",
    image: "/images/road-work.jpg",
  },
  {
    title: "Tender Notice: Water Supply Project",
    description:
      "Invitation for bids for the installation of water supply pipeline in Ward 3 and Ward 4. Last date for submission: 25th January 2025.",
    date: "2025-01-08",
    category: "Tender",
    type: "Tender",
    status: "Active",
    image: "/images/water-project.jpg",
  },
  {
    title: "Meeting Notice: Gram Sabha Meeting",
    description:
      "Gram Sabha meeting scheduled for 20th January 2025 at 10:00 AM at the Panchayat Bhawan. All villagers are requested to attend.",
    date: "2025-01-05",
    category: "Meeting",
    type: "Meeting Notice",
    status: "Active",
    image: "/images/meeting.jpg",
  },
];

export default function NoticesPage() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 to-white">
      <Header />
      <PageHeader
        title="Notices & Announcements"
        description="Stay updated with latest notices and public announcements"
      />
      <main className="flex-1 container mx-auto px-4 py-16">
        <motion.div
          className="max-w-6xl mx-auto space-y-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={fadeUp} className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight mb-2">
              Latest Notices
            </h2>
            <p className="text-gray-500">
              View all official notices, tenders, and announcements from the
              Gram Panchayat
            </p>
          </motion.div>

          <div className="grid gap-8">
            {notices.map((notice, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                whileHover={{ scale: 1.01 }}
              >
                <Card className="border border-gray-200 bg-white/70 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 overflow-hidden">
                  <div className="md:flex">
                    {/* Thumbnail */}
                    <div className="md:w-1/3 relative h-48 md:h-auto">
                      <Image
                        src={notice.image}
                        alt={notice.title}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Notice Details */}
                    <div className="md:w-2/3 flex flex-col justify-between">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              {/* 🟢 Green Active Badge */}
                              <Badge
                                className={`${
                                  notice.status === "Active"
                                    ? "bg-green-600 text-white"
                                    : "bg-gray-300 text-gray-700"
                                }`}
                              >
                                {notice.status}
                              </Badge>
                              <Badge variant="outline">{notice.type}</Badge>
                            </div>
                            <CardTitle className="text-lg font-semibold text-gray-800 mb-1">
                              {notice.title}
                            </CardTitle>
                            <CardDescription className="text-gray-600 text-sm">
                              {notice.description}
                            </CardDescription>
                          </div>
                        </div>
                        {/* 🗓️ Date Section */}
                        <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
                          <Calendar className="h-4 w-4" />
                          <span>
                            {new Date(notice.date).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                          </span>
                          <span className="mx-2">•</span>
                          <span>{notice.category}</span>
                        </div>
                      </CardHeader>

                      {/* 🧭 Added spacing between date and buttons */}
                      <CardContent className="mt-4 border-t pt-4">
                        <div className="flex gap-3">
                          <Button
                            size="sm"
                            className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white"
                          >
                            <Eye className="h-4 w-4" />
                            View Details
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex items-center gap-1 text-gray-700 border-gray-300 hover:bg-gray-100"
                          >
                            <Download className="h-4 w-4" />
                            Download PDF
                          </Button>
                        </div>
                      </CardContent>
                    </div>
                  </div>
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
