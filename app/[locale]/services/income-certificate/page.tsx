"use client"

import type React from "react"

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
import { useState } from "react"

export default function IncomeCertificatePage() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    alert("अर्ज यशस्वीरित्या सादर झाला! आपला अर्ज क्रमांक: IC" + Math.floor(Math.random() * 10000))
    setIsSubmitting(false)
  }

  const handleDownloadPDF = () => {
    alert("उत्पन्न दाखला फॉर्म डाउनलोड होत आहे... कृपया फॉर्म भरून ग्रामपंचायत कार्यालयात सादर करा.")
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHeader title="उत्पन्न दाखला" description="उत्पन्न प्रमाणपत्रासाठी अर्ज" />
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
                  <li>• आधार कार्ड</li>
                  <li>• पॅन कार्ड</li>
                  <li>• उत्पन्नाचा पुरावा</li>
                  <li>• रहिवासी पुरावा</li>
                  <li>• राशन कार्ड</li>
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
                  अर्ज सादर केल्यानंतर <span className="font-semibold text-foreground">१०-१५ कामकाजाच्या दिवसांत</span>{" "}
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
                <p className="text-2xl font-bold text-primary">₹30</p>
                <p className="text-sm text-muted-foreground mt-1">प्रति प्रमाणपत्र</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>उत्पन्न दाखला अर्ज फॉर्म (ऑनलाइन)</CardTitle>
              <CardDescription>कृपया सर्व माहिती अचूक भरा</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">अर्जदाराची वैयक्तिक माहिती</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">पूर्ण नाव *</Label>
                      <Input id="fullName" placeholder="पूर्ण नाव प्रविष्ट करा" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fatherName">वडिलांचे नाव *</Label>
                      <Input id="fatherName" placeholder="वडिलांचे नाव" required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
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

                    <div className="space-y-2">
                      <Label htmlFor="dob">जन्म तारीख *</Label>
                      <Input id="dob" type="date" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="age">वय *</Label>
                      <Input id="age" type="number" placeholder="वय" required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="aadhar">आधार क्रमांक *</Label>
                      <Input id="aadhar" placeholder="XXXX-XXXX-XXXX" maxLength={12} required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="pan">पॅन कार्ड क्रमांक</Label>
                      <Input id="pan" placeholder="ABCDE1234F" maxLength={10} />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="mobile">मोबाईल नंबर *</Label>
                      <Input id="mobile" type="tel" placeholder="मोबाईल नंबर" maxLength={10} required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">ईमेल</Label>
                      <Input id="email" type="email" placeholder="ईमेल पत्ता" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">पत्ता माहिती</h3>

                  <div className="space-y-2">
                    <Label htmlFor="address">संपूर्ण पत्ता *</Label>
                    <Textarea id="address" placeholder="घर क्रमांक, गाव, तालुका, जिल्हा" rows={3} required />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="village">गाव *</Label>
                      <Input id="village" placeholder="गाव" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="taluka">तालुका *</Label>
                      <Input id="taluka" placeholder="तालुका" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="district">जिल्हा *</Label>
                      <Input id="district" placeholder="जिल्हा" required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="pincode">पिन कोड *</Label>
                      <Input id="pincode" placeholder="पिन कोड" maxLength={6} required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="yearsOfResidence">रहिवासी वर्षे *</Label>
                      <Input id="yearsOfResidence" type="number" placeholder="किती वर्षांपासून रहात आहात" required />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">उत्पन्न माहिती</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="occupation">व्यवसाय *</Label>
                      <Select>
                        <SelectTrigger id="occupation">
                          <SelectValue placeholder="व्यवसाय निवडा" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="farmer">शेतकरी</SelectItem>
                          <SelectItem value="business">व्यवसाय</SelectItem>
                          <SelectItem value="service">नोकरी</SelectItem>
                          <SelectItem value="labor">मजूर</SelectItem>
                          <SelectItem value="other">इतर</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="annualIncome">वार्षिक उत्पन्न (₹) *</Label>
                      <Input id="annualIncome" type="number" placeholder="वार्षिक उत्पन्न" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="incomeSource">उत्पन्नाचा स्रोत *</Label>
                    <Textarea id="incomeSource" placeholder="उत्पन्नाचा तपशील" rows={2} required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="purpose">प्रमाणपत्राचा उद्देश *</Label>
                    <Select>
                      <SelectTrigger id="purpose">
                        <SelectValue placeholder="उद्देश निवडा" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="education">शिक्षण</SelectItem>
                        <SelectItem value="scholarship">शिष्यवृत्ती</SelectItem>
                        <SelectItem value="loan">कर्ज</SelectItem>
                        <SelectItem value="government-scheme">सरकारी योजना</SelectItem>
                        <SelectItem value="other">इतर</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">कुटुंब माहिती</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="familyMembers">कुटुंबातील सदस्य संख्या *</Label>
                      <Input id="familyMembers" type="number" placeholder="सदस्य संख्या" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="rationCard">राशन कार्ड प्रकार</Label>
                      <Select>
                        <SelectTrigger id="rationCard">
                          <SelectValue placeholder="राशन कार्ड प्रकार" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="apl">APL (दारिद्र्य रेषेवरील)</SelectItem>
                          <SelectItem value="bpl">BPL (दारिद्र्य रेषेखालील)</SelectItem>
                          <SelectItem value="aay">AAY (अंत्योदय)</SelectItem>
                          <SelectItem value="none">नाही</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">कागदपत्रे अपलोड करा</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="aadharDoc">आधार कार्ड *</Label>
                      <Input id="aadharDoc" type="file" accept=".pdf,.jpg,.jpeg,.png" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="panDoc">पॅन कार्ड</Label>
                      <Input id="panDoc" type="file" accept=".pdf,.jpg,.jpeg,.png" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="incomeProof">उत्पन्नाचा पुरावा *</Label>
                      <Input id="incomeProof" type="file" accept=".pdf,.jpg,.jpeg,.png" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="residenceProof">रहिवासी पुरावा *</Label>
                      <Input id="residenceProof" type="file" accept=".pdf,.jpg,.jpeg,.png" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rationCardDoc">राशन कार्ड</Label>
                    <Input id="rationCardDoc" type="file" accept=".pdf,.jpg,.jpeg,.png" />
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
