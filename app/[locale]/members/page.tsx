"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PageHeader } from "@/components/page-header";
import { Mail, Phone } from "lucide-react";
import { useTranslations } from "next-intl";

export default function MembersPage() {
  const t = useTranslations("members")

  // Member Data grouped by ward
  const wards = [
    {
      title: `${t("mainOfficials")}`,
      members: [
        {
          name: "Rajesh Kumar",
          position: t("sarpanch"),
          phone: "+91 98765 43210",
          email: "sarpanch@grampanchayat.gov.in",
          photo: "/placeholder-user.jpg",
        },
        {
          name: "Sunita Devi",
          position: t("upSarpanch"),
          phone: "+91 98765 43211",
          email: "upsarpanch@grampanchayat.gov.in",
          photo: "/placeholder-user.jpg",
        },
      ],
    },
    {
      title: `${t("wardNo")} 1`,
      members: [
        {
          name: "Ramesh Singh",
          position: `${t("wardMember")} - ${t("wardNo")} 1`,
          phone: "+91 98765 43212",
          email: "ward1@grampanchayat.gov.in",
          photo: "/placeholder-user.jpg",
        },
      ],
    },
    {
      title: `${t("wardNo")} 2`,
      members: [
        {
          name: "Meera Sharma",
          position: `${t("wardMember")} - ${t("wardNo")} 2`,
          phone: "+91 98765 43213",
          email: "ward2@grampanchayat.gov.in",
          photo: "/placeholder-user.jpg",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-green-50 via-white to-gray-50">
      {/* Header */}
      <Header />

      {/* Page Header */}
      <PageHeader
        title={t("title")}
        description={t("description")}
      />

      <main className="flex-1 container mx-auto px-4 py-12 space-y-16">
        {wards.map((ward, wardIndex) => (
          <motion.section
            key={wardIndex}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Ward Title */}
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-2xl md:text-3xl font-bold text-green-700 text-center border-b border-green-200 pb-2"
            >
              {ward.title}
            </motion.h2>

            {/* Members Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {ward.members.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl overflow-hidden transition-all border border-green-100"
                >
                  <div className="relative">
                    <img
                      src={member.photo || "/placeholder-user.jpg"}
                      alt={member.name}
                      className="w-full h-56 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent" />
                    <h3 className="absolute bottom-4 left-4 text-white font-semibold text-lg">
                      {member.name}
                    </h3>
                  </div>

                  <div className="p-5 text-center">
                    <p className="text-green-700 font-semibold">
                      {member.position}
                    </p>
                    <div className="mt-3 flex flex-col gap-2 text-sm text-gray-600">
                      <div className="flex justify-center items-center gap-2">
                        <Phone className="h-4 w-4 text-green-600" />
                        <span>{member.phone}</span>
                      </div>
                      <div className="flex justify-center items-center gap-2">
                        <Mail className="h-4 w-4 text-green-600" />
                        <span className="truncate">{member.email}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        ))}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
