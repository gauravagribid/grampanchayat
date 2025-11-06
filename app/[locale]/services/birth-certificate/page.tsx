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

export default function BirthCertificatePage() {
  const t = useTranslations("birthCertificate")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    alert(t("submitSuccess") + Math.floor(Math.random() * 10000))
    setIsSubmitting(false)
  }

  const handleDownloadPDF = () => {
    // In a real application, this would download an actual PDF file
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
                  <li>• {t("parentsAadhar")}</li>
                  <li>• {t("marriageCert")}</li>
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
                  <h3 className="font-semibold text-lg">{t("childInfo")}</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="childName">{t("childName")} *</Label>
                      <Input id="childName" placeholder={t("childNamePlaceholder")} required />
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
                      <Label htmlFor="birthDate">{t("birthDate")} *</Label>
                      <Input id="birthDate" type="date" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="birthTime">{t("birthTime")}</Label>
                      <Input id="birthTime" type="time" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="birthPlace">{t("birthPlace")} *</Label>
                    <Input id="birthPlace" placeholder={t("birthPlacePlaceholder")} required />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">{t("fatherInfo")}</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fatherName">{t("fatherName")} *</Label>
                      <Input id="fatherName" placeholder={t("childNamePlaceholder")} required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fatherAadhar">{t("fatherAadhar")} *</Label>
                      <Input id="fatherAadhar" placeholder={t("fatherAadharPlaceholder")} maxLength={12} required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fatherAge">{t("fatherAge")}</Label>
                      <Input id="fatherAge" type="number" placeholder={t("agePlaceholder")} />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fatherOccupation">{t("fatherOccupation")}</Label>
                      <Input id="fatherOccupation" placeholder={t("occupationPlaceholder")} />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">{t("motherInfo")}</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="motherName">{t("motherName")} *</Label>
                      <Input id="motherName" placeholder={t("childNamePlaceholder")} required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="motherAadhar">{t("motherAadhar")} *</Label>
                      <Input id="motherAadhar" placeholder={t("fatherAadharPlaceholder")} maxLength={12} required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="motherAge">{t("age")}</Label>
                      <Input id="motherAge" type="number" placeholder={t("agePlaceholder")} />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="motherOccupation">{t("fatherOccupation")}</Label>
                      <Input id="motherOccupation" placeholder={t("occupationPlaceholder")} />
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
                      <Label htmlFor="mobile">{t("mobileNumber")} *</Label>
                      <Input id="mobile" type="tel" placeholder={t("mobilePlaceholder")} maxLength={10} required />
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
                      <Label htmlFor="parentsAadhar">{t("parentsAadhar")} *</Label>
                      <Input id="parentsAadhar" type="file" accept=".pdf,.jpg,.jpeg,.png" required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="marriageCert">{t("marriageCert")}</Label>
                      <Input id="marriageCert" type="file" accept=".pdf,.jpg,.jpeg,.png" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="residenceProof">{t("residenceProof")} *</Label>
                      <Input id="residenceProof" type="file" accept=".pdf,.jpg,.jpeg,.png" required />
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
