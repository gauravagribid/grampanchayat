"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertCircle,
  Upload,
  FileText,
  Send,
  Download,
  CheckCircle2,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function GrievancePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setSelectedFiles(Array.from(e.target.files));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    alert(
      "✅ तुमची तक्रार यशस्वीरित्या सबमिट झाली आहे. तक्रार क्रमांक: GRV" +
        Math.floor(Math.random() * 10000)
    );
    setIsSubmitting(false);
  };

  const handleDownloadPDF = () => {
    alert("📄 तक्रार फॉर्म PDF डाउनलोड होत आहे...");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-green-50 via-white to-gray-50">
      <Header />
      <PageHeader
        title="तक्रार निवारण प्रणाली"
        description="आपली तक्रार नोंदवा, सबमिट करा आणि त्याचा मागोवा घ्या"
      />

      <main className="flex-1 container mx-auto px-4 py-16">
        <motion.div
          className="max-w-6xl mx-auto space-y-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Submission Options */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="backdrop-blur-md border border-green-100 bg-white/70 shadow-sm hover:shadow-md transition-all">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <Send className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg text-green-800">
                      ऑनलाइन तक्रार सबमिट करा
                    </CardTitle>
                    <CardDescription>
                      तात्काळ प्रक्रिया आणि मागोवा मिळवा
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• त्वरित तक्रार क्रमांक मिळवा</li>
                  <li>• ऑनलाइन स्थिती तपासा</li>
                  <li>• SMS / Email अपडेट मिळवा</li>
                  <li>• २४/७ उपलब्ध</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-md border border-blue-100 bg-white/70 shadow-sm hover:shadow-md transition-all">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Download className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg text-blue-800">
                      PDF डाउनलोड करा
                    </CardTitle>
                    <CardDescription>ऑफलाइन सबमिशनसाठी</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  फॉर्म डाउनलोड करा, भरा आणि ग्रामपंचायत कार्यालयात सबमिट करा.
                </p>
                <Button
                  onClick={handleDownloadPDF}
                  variant="outline"
                  className="w-full border-blue-300 text-blue-700 hover:bg-blue-50"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  तक्रार फॉर्म डाउनलोड करा
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Alert */}
          <Alert className="bg-blue-50 border border-blue-200 shadow-sm">
            <AlertCircle className="h-5 w-5 text-blue-600" />
            <AlertDescription className="text-blue-900">
              <strong>महत्वाची सूचना:</strong> सर्व माहिती अचूक भरा. तुमची
              तक्रार ७ कामकाजाच्या दिवसांत सोडवली जाईल.
            </AlertDescription>
          </Alert>

          {/* Grievance Form */}
          <Card className="shadow-md border border-green-100 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl text-green-700 font-semibold">
                तक्रार फॉर्म
              </CardTitle>
              <CardDescription>कृपया खालील माहिती भरा</CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-10">
                {/* Step 1: Personal Info */}
                <FormSection number="1" title="वैयक्तिक माहिती">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      id="fullName"
                      label="पूर्ण नाव"
                      required
                      placeholder="आपले पूर्ण नाव"
                    />
                    <FormField
                      id="mobile"
                      label="मोबाइल नंबर"
                      required
                      placeholder="10 अंकी मोबाइल नंबर"
                    />
                    <FormField
                      id="email"
                      label="ईमेल पत्ता"
                      placeholder="your.email@example.com"
                    />
                    <FormField
                      id="aadhar"
                      label="आधार नंबर"
                      placeholder="12 अंकी आधार नंबर"
                    />
                  </div>
                </FormSection>

                {/* Step 2: Address */}
                <FormSection number="2" title="पत्ता माहिती">
                  <FormField
                    id="address"
                    label="पूर्ण पत्ता"
                    required
                    textarea
                    placeholder="घर क्रमांक, गल्ली, परिसर"
                  />
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField id="village" label="गाव" placeholder="नांदगाव" />
                    <FormField
                      id="pincode"
                      label="पिन कोड"
                      placeholder="444601"
                    />
                  </div>
                </FormSection>

                {/* Step 3: Complaint Details */}
                <FormSection number="3" title="तक्रार तपशील">
                  <div className="grid md:grid-cols-2 gap-6">
                    <SelectField
                      id="category"
                      label="तक्रार प्रकार"
                      required
                      options={[
                        "पाणी पुरवठा",
                        "रस्ते दुरुस्ती",
                        "वीज पुरवठा",
                        "स्वच्छता",
                        "गटार व्यवस्था",
                        "रस्त्यावरील दिवे",
                        "कचरा व्यवस्थापन",
                        "प्रमाणपत्र",
                        "भ्रष्टाचार",
                        "इतर",
                      ]}
                    />
                    <SelectField
                      id="priority"
                      label="प्राधान्यता"
                      required
                      options={["उच्च", "मध्यम", "कमी"]}
                    />
                  </div>

                  <FormField
                    id="subject"
                    label="तक्रार विषय"
                    required
                    placeholder="संक्षिप्त विषय"
                  />
                  <FormField
                    id="description"
                    label="तक्रार तपशील"
                    required
                    textarea
                    placeholder="समस्येचे तपशीलवार वर्णन द्या."
                  />
                </FormSection>

                {/* Step 4: Upload */}
                <FormSection number="4" title="फोटो अपलोड करा (पर्यायी)">
                  <div className="border-2 border-dashed rounded-xl border-gray-300 p-8 text-center hover:border-green-400 transition-colors">
                    <Upload className="h-12 w-12 mx-auto mb-3 text-gray-500" />
                    <Label
                      htmlFor="photos"
                      className="cursor-pointer text-green-700 font-semibold"
                    >
                      फाइल निवडा किंवा येथे ड्रॅग करा
                    </Label>
                    <Input
                      id="photos"
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <p className="text-xs text-gray-500 mt-2">
                      JPG, PNG, JPEG (कमाल 5MB प्रति फाइल, 5 फाइल्स)
                    </p>
                  </div>

                  {selectedFiles.length > 0 && (
                    <ul className="mt-3 text-sm text-gray-600">
                      {selectedFiles.map((file, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-green-600" />{" "}
                          {file.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </FormSection>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-green-600 hover:bg-green-700 text-white text-lg py-6 font-semibold"
                >
                  {isSubmitting ? (
                    <>⏳ प्रक्रिया सुरू आहे...</>
                  ) : (
                    <>
                      <CheckCircle2 className="h-5 w-5 mr-2" /> तक्रार सबमिट करा
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}

/* 🔹 Helper Components for cleaner structure */

const FormSection = ({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="space-y-6">
    <h3 className="text-lg font-semibold flex items-center gap-3 text-green-700">
      <span className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center">
        {number}
      </span>
      {title}
    </h3>
    <div className="pl-10 space-y-4">{children}</div>
  </div>
);

const FormField = ({
  id,
  label,
  required,
  placeholder,
  textarea,
}: {
  id: string;
  label: string;
  required?: boolean;
  placeholder?: string;
  textarea?: boolean;
}) => (
  <div className="space-y-2">
    <Label htmlFor={id}>
      {label} {required && <span className="text-red-500">*</span>}
    </Label>
    {textarea ? (
      <Textarea
        id={id}
        placeholder={placeholder}
        rows={4}
        required={required}
      />
    ) : (
      <Input id={id} placeholder={placeholder} required={required} />
    )}
  </div>
);

const SelectField = ({
  id,
  label,
  required,
  options,
}: {
  id: string;
  label: string;
  required?: boolean;
  options: string[];
}) => (
  <div className="space-y-2">
    <Label htmlFor={id}>
      {label} {required && <span className="text-red-500">*</span>}
    </Label>
    <Select>
      <SelectTrigger id={id}>
        <SelectValue placeholder="निवडा" />
      </SelectTrigger>
      <SelectContent>
        {options.map((opt, i) => (
          <SelectItem key={i} value={opt.toLowerCase()}>
            {opt}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);
