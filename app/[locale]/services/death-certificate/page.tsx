"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Download, Info, Upload, FileDown } from "lucide-react"
import { useTranslations } from "next-intl"

export default function DeathCertificatePage() {
  const t = useTranslations("deathCertificate")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    alert(t("submitSuccess") + Math.floor(Math.random() * 10000))
    setIsSubmitting(false)
  }

  const handleDownloadPDF = () => {
    alert(t("downloadAlert"))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHeader title={t("title")} description={t("description")} />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="w-5 h-5 text-primary" />
                  {t("onlineSubmit")}
                </CardTitle>
                <CardDescription>{t("onlineSubmitDesc")}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground mb-4">
                  <li>✓ {t("benefit1")}</li>
                  <li>✓ {t("benefit2")}</li>
                  <li>✓ {t("benefit3")}</li>
                  <li>✓ {t("benefit4")}</li>
                </ul>
                <p className="text-sm font-semibold text-primary">{t("fillForm")}</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-muted hover:border-muted-foreground/40 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileDown className="w-5 h-5 text-accent" />
                  {t("downloadPDF")}
                </CardTitle>
                <CardDescription>{t("downloadPDFDesc")}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground mb-4">
                  <li>• {t("step1")}</li>
                  <li>• {t("step2")}</li>
                  <li>• {t("step3")}</li>
                  <li>• {t("step4")}</li>
                </ul>
                <Button onClick={handleDownloadPDF} variant="outline" className="w-full bg-transparent">
                  <Download className="w-4 h-4 mr-2" />
                  {t("downloadFormButton")}
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  {t("requiredDocuments")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>• {t("hospitalDoc")}</li>
                  <li>• {t("deathProof")}</li>
                  <li>• {t("informantId")}</li>
                  <li>• {t("residenceProof")}</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Info className="w-5 h-5 text-primary" />
                  {t("processingTime")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {t("processingTimeDesc")}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Download className="w-5 h-5 text-primary" />
                  {t("fee")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary">₹50</p>
                <p className="text-sm text-muted-foreground mt-1">{t("feePerCertificate")}</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{t("applicationForm")}</CardTitle>
              <CardDescription>{t("pleaseFillAccurate")}</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">{t("deceasedInfo")}</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="deceasedName">{t("deceasedName")} *</Label>
                      <Input id="deceasedName" placeholder={t("deceasedNamePlaceholder")} required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="gender">{t("gender")} *</Label>
                      <Select>
                        <SelectTrigger id="gender">
                          <SelectValue placeholder={t("genderPlaceholder")} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">{t("male")}</SelectItem>
                          <SelectItem value="female">{t("female")}</SelectItem>
                          <SelectItem value="other">{t("other")}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="age">{t("age")} *</Label>
                      <Input id="age" type="number" placeholder={t("agePlaceholder")} required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="aadhar">{t("aadhar")}</Label>
                      <Input id="aadhar" placeholder={t("aadharPlaceholder")} maxLength={12} />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="deathDate">{t("deathDate")} *</Label>
                      <Input id="deathDate" type="date" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="deathTime">{t("deathTime")}</Label>
                      <Input id="deathTime" type="time" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="deathPlace">{t("deathPlace")} *</Label>
                    <Input id="deathPlace" placeholder={t("deathPlacePlaceholder")} required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="deathCause">{t("deathCause")} *</Label>
                    <Textarea id="deathCause" placeholder={t("deathCausePlaceholder")} rows={2} required />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">{t("informantInfo")}</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="informantName">{t("informantName")} *</Label>
                      <Input id="informantName" placeholder={t("informantNamePlaceholder")} required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="relation">{t("relation")} *</Label>
                      <Input id="relation" placeholder={t("relationPlaceholder")} required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="informantAadhar">{t("informantAadhar")} *</Label>
                      <Input id="informantAadhar" placeholder={t("informantAadharPlaceholder")} maxLength={12} required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="mobile">{t("mobileNumber")} *</Label>
                      <Input id="mobile" type="tel" placeholder={t("mobilePlaceholder")} maxLength={10} required />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">{t("addressInfo")}</h3>

                  <div className="space-y-2">
                    <Label htmlFor="address">{t("fullAddress")} *</Label>
                    <Textarea id="address" placeholder={t("addressPlaceholder")} rows={3} required />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="pincode">{t("pincode")} *</Label>
                      <Input id="pincode" placeholder={t("pincodePlaceholder")} maxLength={6} required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">{t("email")}</Label>
                      <Input id="email" type="email" placeholder={t("emailPlaceholder")} />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">{t("uploadDocuments")}</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="hospitalDoc">{t("hospitalDoc")} *</Label>
                      <Input id="hospitalDoc" type="file" accept=".pdf,.jpg,.jpeg,.png" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="deceasedAadhar">{t("deathProof")}</Label>
                      <Input id="deceasedAadhar" type="file" accept=".pdf,.jpg,.jpeg,.png" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="informantId">{t("informantId")} *</Label>
                      <Input id="informantId" type="file" accept=".pdf,.jpg,.jpeg,.png" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="residenceProof">{t("residenceProof")}</Label>
                      <Input id="residenceProof" type="file" accept=".pdf,.jpg,.jpeg,.png" />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    type="submit"
                    className="flex-1 bg-green-600 hover:bg-green-700 font-bold"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? t("submitting") : t("submitApplication")}
                  </Button>
                  <Button type="reset" variant="outline" disabled={isSubmitting}>
                    {t("reset")}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
