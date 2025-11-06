import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileText } from "lucide-react"
import { getTranslations } from "next-intl/server"

export default async function FormsPage() {
  const t = await getTranslations("forms")

  const forms = [
    {
      title: t("birthCertificateApplication"),
      description: t("birthCertificateApplicationDesc"),
      category: t("certificates"),
      fileSize: "245 KB",
      titleKey: "birthCertificateApplication",
    },
    {
      title: t("deathCertificateApplication"),
      description: t("deathCertificateApplicationDesc"),
      category: t("certificates"),
      fileSize: "238 KB",
      titleKey: "deathCertificateApplication",
    },
    {
      title: t("casteCertificateApplication"),
      description: t("casteCertificateApplicationDesc"),
      category: t("certificates"),
      fileSize: "312 KB",
      titleKey: "casteCertificateApplication",
    },
    {
      title: t("incomeCertificateApplication"),
      description: t("incomeCertificateApplicationDesc"),
      category: t("certificates"),
      fileSize: "298 KB",
      titleKey: "incomeCertificateApplication",
    },
    {
      title: t("residenceCertificateApplication"),
      description: t("residenceCertificateApplicationDesc"),
      category: t("certificates"),
      fileSize: "276 KB",
      titleKey: "residenceCertificateApplication",
    },
    {
      title: t("rationCardApplication"),
      description: t("rationCardApplicationDesc"),
      category: t("welfare"),
      fileSize: "425 KB",
      titleKey: "rationCardApplication",
    },
    {
      title: t("waterConnectionApplication"),
      description: t("waterConnectionApplicationDesc"),
      category: t("utilities"),
      fileSize: "189 KB",
      titleKey: "waterConnectionApplication",
    },
    {
      title: t("buildingPermissionApplication"),
      description: t("buildingPermissionApplicationDesc"),
      category: t("infrastructure"),
      fileSize: "567 KB",
      titleKey: "buildingPermissionApplication",
    },
    {
      title: t("propertyTaxPaymentForm"),
      description: t("propertyTaxPaymentFormDesc"),
      category: t("tax"),
      fileSize: "156 KB",
      titleKey: "propertyTaxPaymentForm",
    },
    {
      title: t("grievanceRegistrationForm"),
      description: t("grievanceRegistrationFormDesc"),
      category: t("general"),
      fileSize: "134 KB",
      titleKey: "grievanceRegistrationForm",
    },
    {
      title: t("scholarshipApplication"),
      description: t("scholarshipApplicationDesc"),
      category: t("education"),
      fileSize: "389 KB",
      titleKey: "scholarshipApplication",
    },
    {
      title: t("pensionApplicationForm"),
      description: t("pensionApplicationFormDesc"),
      category: t("welfare"),
      fileSize: "412 KB",
      titleKey: "pensionApplicationForm",
    },
  ]

  const categories = [
    { key: "all", label: t("all") },
    { key: "certificates", label: t("certificates") },
    { key: "welfare", label: t("welfare") },
    { key: "utilities", label: t("utilities") },
    { key: "infrastructure", label: t("infrastructure") },
    { key: "tax", label: t("tax") },
    { key: "general", label: t("general") },
    { key: "education", label: t("education") },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHeader title={t("title")} description={t("subtitle")} />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">{t("applicationForms")}</h2>
            <p className="text-muted-foreground mb-6">
              {t("instruction1")} {t("instruction2")} {t("instruction3")} {t("instruction4")} {t("instruction5")} {t("instruction6")}
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button key={category.key} variant="outline" size="sm">
                  {category.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {forms.map((form, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="p-2 bg-primary/10 rounded-lg mt-1">
                        <FileText className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-1">{form.title}</CardTitle>
                        <CardDescription>{form.description}</CardDescription>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                    <span className="px-2 py-1 bg-secondary rounded text-xs font-medium">{form.category}</span>
                    <span>{form.fileSize}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" variant="default">
                    <Download className="h-4 w-4 mr-2" />
                    {t("downloadForm")}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-8 bg-muted/50">
            <CardHeader>
              <CardTitle>{t("instructions")}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                <li>{t("instruction1")}</li>
                <li>{t("instruction2")}</li>
                <li>{t("instruction3")}</li>
                <li>{t("instruction4")}</li>
                <li>{t("instruction5")}</li>
                <li>{t("instruction6")}</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
