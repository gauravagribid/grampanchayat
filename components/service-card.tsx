"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { LucideIcon } from "lucide-react"
import Link from "next/link"
import { Download } from "lucide-react"

interface ServiceCardProps {
  title: string
  description: string
  icon: LucideIcon
  link?: string
  pdfLink?: string
}

export function ServiceCard({ title, description, icon: Icon, link, pdfLink }: ServiceCardProps) {
  const t = useTranslations();
  return (
    <Card className="hover:shadow-lg transition-shadow h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon className="h-6 w-6 text-primary" />
          </div>
        </div>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto">
        {link ? (
          <div className="space-y-2">
            <Button asChild className="w-full bg-green-600 hover:bg-green-700 font-bold">
              <Link href={link}>{t("common.apply")}</Link>
            </Button>
            {pdfLink && (
              <Button asChild variant="outline" className="w-full bg-transparent">
                <Link href={pdfLink}>
                  <Download className="h-4 w-4 mr-2" />
                  {t("common.download")} PDF
                </Link>
              </Button>
            )}
          </div>
        ) : (
          <Button className="w-full" variant="secondary">
            {t("common.learnMore")}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
