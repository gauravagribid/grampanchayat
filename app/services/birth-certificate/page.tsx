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

export default function BirthCertificatePage() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    alert("अर्ज यशस्वीरित्या सादर झाला! आपला अर्ज क्रमांक: BC" + Math.floor(Math.random() * 10000))
    setIsSubmitting(false)
  }

  const handleDownloadPDF = () => {
    // In a real application, this would download an actual PDF file
    alert("जन्म दाखला फॉर्म डाउनलोड होत आहे... कृपया फॉर्म भरून ग्रामपंचायत कार्यालयात सादर करा.")
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHeader title="जन्म दाखला" description="जन्म नोंदणी आणि प्रमाणपत्रासाठी अर्ज" />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="w-5 h-5 text-primary" />
                  ऑनलाइन अर्ज सादर करा
                </CardTitle>
                <CardDescription>वेबसाइटवरून थेट अर्ज भरा आणि सादर करा</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground mb-4">
                  <li>✓ जलद प्रक्रिया</li>
                  <li>✓ ऑनलाइन पेमेंट</li>
                  <li>✓ अर्ज स्थिती ट्रॅकिंग</li>
                  <li>✓ कागदपत्रे अपलोड करा</li>
                </ul>
                <p className="text-sm font-semibold text-primary">खाली फॉर्म भरा →</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-muted hover:border-muted-foreground/40 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileDown className="w-5 h-5 text-accent" />
                  PDF डाउनलोड करा
                </CardTitle>
                <CardDescription>फॉर्म डाउनलोड करा आणि कार्यालयात सादर करा</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground mb-4">
                  <li>• फॉर्म डाउनलोड करा</li>
                  <li>• हाताने किंवा टाइप करून भरा</li>
                  <li>• कागदपत्रे जोडा</li>
                  <li>• ग्रामपंचायत कार्यालयात सादर करा</li>
                </ul>
                <Button onClick={handleDownloadPDF} variant="outline" className="w-full bg-transparent">
                  <Download className="w-4 h-4 mr-2" />
                  PDF फॉर्म डाउनलोड करा
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  आवश्यक कागदपत्रे
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>• रुग्णालयाचा दाखला</li>
                  <li>• पालकांचे आधार कार्ड</li>
                  <li>• पालकांचे विवाह प्रमाणपत्र</li>
                  <li>• रहिवासी पुरावा</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Info className="w-5 h-5 text-primary" />
                  प्रक्रिया वेळ
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  अर्ज सादर केल्यानंतर <span className="font-semibold text-foreground">७-१० कामकाजाच्या दिवसांत</span>{" "}
                  प्रमाणपत्र जारी केले जाईल.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Download className="w-5 h-5 text-primary" />
                  शुल्क
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary">₹50</p>
                <p className="text-sm text-muted-foreground mt-1">प्रति प्रमाणपत्र</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>जन्म दाखला अर्ज फॉर्म (ऑनलाइन)</CardTitle>
              <CardDescription>कृपया सर्व माहिती अचूक भरा</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">बाळाची माहिती</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="childName">बाळाचे पूर्ण नाव *</Label>
                      <Input id="childName" placeholder="पूर्ण नाव प्रविष्ट करा" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="gender">लिंग *</Label>
                      <Select>
                        <SelectTrigger id="gender">
                          <SelectValue placeholder="लिंग निवडा" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">पुरुष</SelectItem>
                          <SelectItem value="female">स्त्री</SelectItem>
                          <SelectItem value="other">इतर</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="birthDate">जन्म तारीख *</Label>
                      <Input id="birthDate" type="date" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="birthTime">जन्म वेळ</Label>
                      <Input id="birthTime" type="time" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="birthPlace">जन्म स्थळ *</Label>
                    <Input id="birthPlace" placeholder="रुग्णालय/घर नाव आणि पत्ता" required />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">वडिलांची माहिती</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fatherName">वडिलांचे पूर्ण नाव *</Label>
                      <Input id="fatherName" placeholder="पूर्ण नाव प्रविष्ट करा" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fatherAadhar">आधार क्रमांक *</Label>
                      <Input id="fatherAadhar" placeholder="XXXX-XXXX-XXXX" maxLength={12} required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fatherAge">वय</Label>
                      <Input id="fatherAge" type="number" placeholder="वय" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fatherOccupation">व्यवसाय</Label>
                      <Input id="fatherOccupation" placeholder="व्यवसाय" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">आईची माहिती</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="motherName">आईचे पूर्ण नाव *</Label>
                      <Input id="motherName" placeholder="पूर्ण नाव प्रविष्ट करा" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="motherAadhar">आधार क्रमांक *</Label>
                      <Input id="motherAadhar" placeholder="XXXX-XXXX-XXXX" maxLength={12} required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="motherAge">वय</Label>
                      <Input id="motherAge" type="number" placeholder="वय" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="motherOccupation">व्यवसाय</Label>
                      <Input id="motherOccupation" placeholder="व्यवसाय" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">पत्ता माहिती</h3>

                  <div className="space-y-2">
                    <Label htmlFor="address">संपूर्ण पत्ता *</Label>
                    <Textarea id="address" placeholder="घर क्रमांक, गाव, तालुका, जिल्हा" rows={3} required />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="pincode">पिन कोड *</Label>
                      <Input id="pincode" placeholder="पिन कोड" maxLength={6} required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="mobile">मोबाईल नंबर *</Label>
                      <Input id="mobile" type="tel" placeholder="मोबाईल नंबर" maxLength={10} required />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">कागदपत्रे अपलोड करा</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="hospitalDoc">रुग्णालयाचा दाखला *</Label>
                      <Input id="hospitalDoc" type="file" accept=".pdf,.jpg,.jpeg,.png" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="parentsAadhar">पालकांचे आधार कार्ड *</Label>
                      <Input id="parentsAadhar" type="file" accept=".pdf,.jpg,.jpeg,.png" required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="marriageCert">विवाह प्रमाणपत्र</Label>
                      <Input id="marriageCert" type="file" accept=".pdf,.jpg,.jpeg,.png" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="residenceProof">रहिवासी पुरावा *</Label>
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
                    {isSubmitting ? "सादर करत आहे..." : "अर्ज सादर करा"}
                  </Button>
                  <Button type="reset" variant="outline" disabled={isSubmitting}>
                    रीसेट करा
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
