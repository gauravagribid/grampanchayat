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
import { useTranslations } from "next-intl";

export default function GrievancePage() {
  const t = useTranslations("grievance");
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
      `✅ ${t("submitSuccess")}` + Math.floor(Math.random() * 10000)
    );
    setIsSubmitting(false);
  };

  const handleDownloadPDF = () => {
    alert(`📄 ${t("downloadAlert")}`);
  };

  const categories = [
    t("categories.waterSupply"),
    t("categories.roadRepair"),
    t("categories.electricity"),
    t("categories.sanitation"),
    t("categories.drainage"),
    t("categories.streetLights"),
    t("categories.wasteManagement"),
    t("categories.certificates"),
    t("categories.corruption"),
    t("categories.others"),
  ];

  const priorities = [
    t("priorities.high"),
    t("priorities.medium"),
    t("priorities.low"),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-green-50 via-white to-gray-50">
      <Header />
      <PageHeader
        title={t("title")}
        description={t("description")}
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
                      {t("onlineSubmit")}
                    </CardTitle>
                    <CardDescription>
                      {t("onlineSubmitDesc")}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• {t("benefit1")}</li>
                  <li>• {t("benefit2")}</li>
                  <li>• {t("benefit3")}</li>
                  <li>• {t("benefit4")}</li>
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
                      {t("downloadPDF")}
                    </CardTitle>
                    <CardDescription>{t("downloadPDFDesc")}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  {t("pdfDesc")}
                </p>
                <Button
                  onClick={handleDownloadPDF}
                  variant="outline"
                  className="w-full border-blue-300 text-blue-700 hover:bg-blue-50"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  {t("downloadButton")}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Alert */}
          <Alert className="bg-blue-50 border border-blue-200 shadow-sm">
            <AlertCircle className="h-5 w-5 text-blue-600" />
            <AlertDescription className="text-blue-900">
              <strong>{t("importantNotice")}:</strong> {t("noticeText")}
            </AlertDescription>
          </Alert>

          {/* Grievance Form */}
          <Card className="shadow-md border border-green-100 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl text-green-700 font-semibold">
                {t("grievanceForm")}
              </CardTitle>
              <CardDescription>{t("pleaseFill")}</CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-10">
                {/* Step 1: Personal Info */}
                <FormSection number="1" title={t("personalInfo")}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      id="fullName"
                      label={t("fullName")}
                      required
                      placeholder={t("fullNamePlaceholder")}
                    />
                    <FormField
                      id="mobile"
                      label={t("mobileNumber")}
                      required
                      placeholder={t("mobilePlaceholder")}
                    />
                    <FormField
                      id="email"
                      label={t("emailAddress")}
                      placeholder={t("emailPlaceholder")}
                    />
                    <FormField
                      id="aadhar"
                      label={t("aadharNumber")}
                      placeholder={t("aadharPlaceholder")}
                    />
                  </div>
                </FormSection>

                {/* Step 2: Address */}
                <FormSection number="2" title={t("addressInfo")}>
                  <FormField
                    id="address"
                    label={t("fullAddress")}
                    required
                    textarea
                    placeholder={t("addressPlaceholder")}
                  />
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField id="village" label={t("village")} placeholder={t("villagePlaceholder")} />
                    <FormField
                      id="pincode"
                      label={t("pincode")}
                      placeholder={t("pincodePlaceholder")}
                    />
                  </div>
                </FormSection>

                {/* Step 3: Complaint Details */}
                <FormSection number="3" title={t("complaintDetails")}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <SelectField
                      id="category"
                      label={t("complaintType")}
                      required
                      options={categories}
                      selectPlaceholder={t("selectPlaceholder")}
                    />
                    <SelectField
                      id="priority"
                      label={t("priority")}
                      required
                      options={priorities}
                      selectPlaceholder={t("selectPlaceholder")}
                    />
                  </div>

                  <FormField
                    id="subject"
                    label={t("complaintSubject")}
                    required
                    placeholder={t("subjectPlaceholder")}
                  />
                  <FormField
                    id="description"
                    label={t("complaintDescription")}
                    required
                    textarea
                    placeholder={t("descriptionPlaceholder")}
                  />
                </FormSection>

                {/* Step 4: Upload */}
                <FormSection number="4" title={t("uploadPhotos")}>
                  <div className="border-2 border-dashed rounded-xl border-gray-300 p-8 text-center hover:border-green-400 transition-colors">
                    <Upload className="h-12 w-12 mx-auto mb-3 text-gray-500" />
                    <Label
                      htmlFor="photos"
                      className="cursor-pointer text-green-700 font-semibold"
                    >
                      {t("selectFiles")}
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
                      {t("fileInfo")}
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
                    <>⏳ {t("submitting")}</>
                  ) : (
                    <>
                      <CheckCircle2 className="h-5 w-5 mr-2" /> {t("submitButton")}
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
  selectPlaceholder,
}: {
  id: string;
  label: string;
  required?: boolean;
  options: string[];
  selectPlaceholder?: string;
}) => (
  <div className="space-y-2">
    <Label htmlFor={id}>
      {label} {required && <span className="text-red-500">*</span>}
    </Label>
    <Select>
      <SelectTrigger id={id}>
        <SelectValue placeholder={selectPlaceholder || "Select"} />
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
