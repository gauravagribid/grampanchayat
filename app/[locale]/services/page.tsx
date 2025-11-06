"use client";

import { useTranslations, useLocale } from "next-intl";
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { ServiceCard } from "@/components/service-card"
import {
  FileText,
  Home,
  Users,
  Droplet,
  Zap,
  Building,
  Heart,
  GraduationCap,
  Briefcase,
  Shield,
  Landmark,
} from "lucide-react"

export default function ServicesPage() {
  const t = useTranslations();
  const locale = useLocale();

  const services = [
    {
      title: t("services.birthCertificate"),
      description: t("services.birthCertificateDesc"),
      icon: FileText,
      link: `/${locale}/services/birth-certificate`,
      pdfLink: `/${locale}/forms/birth-certificate.pdf`,
    },
    {
      title: t("services.deathCertificate"),
      description: t("services.deathCertificateDesc"),
      icon: FileText,
      link: `/${locale}/services/death-certificate`,
      pdfLink: `/${locale}/forms/death-certificate.pdf`,
    },
    {
      title: t("services.propertyTax"),
      description: t("services.propertyTaxDesc"),
      icon: Home,
    },
    {
      title: t("services.casteCertificate"),
      description: t("services.casteCertificateDesc"),
      icon: Users,
      link: `/${locale}/services/caste-certificate`,
      pdfLink: `/${locale}/forms/caste-certificate.pdf`,
    },
    {
      title: t("services.incomeCertificate"),
      description: t("services.incomeCertificateDesc"),
      icon: Briefcase,
      link: `/${locale}/services/income-certificate`,
      pdfLink: `/${locale}/forms/income-certificate.pdf`,
    },
    {
      title: t("services.residenceCertificate"),
      description: t("services.residenceCertificateDesc"),
      icon: Building,
      link: `/${locale}/services/residence-certificate`,
      pdfLink: `/${locale}/forms/residence-certificate.pdf`,
    },
    {
      title: t("services.waterConnection"),
      description: t("services.waterConnectionDesc"),
      icon: Droplet,
    },
    {
      title: t("services.streetLightComplaint"),
      description: t("services.streetLightComplaintDesc"),
      icon: Zap,
    },
    {
      title: t("services.healthServices"),
      description: t("services.healthServicesDesc"),
      icon: Heart,
    },
    {
      title: t("services.educationSupport"),
      description: t("services.educationSupportDesc"),
      icon: GraduationCap,
    },
    {
      title: t("services.rationCard"),
      description: t("services.rationCardDesc"),
      icon: Shield,
      link: `/${locale}/forms`,
      pdfLink: `/${locale}/forms/ration-card.pdf`,
    },
    {
      title: t("services.buildingPermission"),
      description: t("services.buildingPermissionDesc"),
      icon: Landmark,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHeader title={t("services.title")} description={t("services.subtitle")} />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">{t("services.title")}</h2>
            <p className="text-muted-foreground">
              {t("services.subtitle")}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
