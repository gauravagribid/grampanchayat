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

const services = [
  {
    title: "जन्म दाखला",
    description: "जन्म नोंदणी करा आणि अधिकृत दस्तऐवज मिळवा",
    icon: FileText,
    link: "/services/birth-certificate",
    pdfLink: "/forms/birth-certificate.pdf",
  },
  {
    title: "मृत्यू दाखला",
    description: "मृत्यू नोंदणी करा आणि अधिकृत प्रमाणपत्र मिळवा",
    icon: FileText,
    link: "/services/death-certificate",
    pdfLink: "/forms/death-certificate.pdf",
  },
  {
    title: "मालमत्ता कर",
    description: "ऑनलाइन मालमत्ता कर भरा आणि पावती डाउनलोड करा",
    icon: Home,
  },
  {
    title: "जात दाखला",
    description: "शैक्षणिक आणि रोजगारासाठी जात प्रमाणपत्र मिळवा",
    icon: Users,
    link: "/services/caste-certificate",
    pdfLink: "/forms/caste-certificate.pdf",
  },
  {
    title: "उत्पन्न दाखला",
    description: "विविध सरकारी योजनांसाठी उत्पन्न प्रमाणपत्र मिळवा",
    icon: Briefcase,
    link: "/services/income-certificate",
    pdfLink: "/forms/income-certificate.pdf",
  },
  {
    title: "रहिवासी दाखला",
    description: "अधिकृत दस्तऐवजीकरणासाठी रहिवासी प्रमाणपत्र मिळवा",
    icon: Building,
    link: "/services/residence-certificate",
    pdfLink: "/forms/residence-certificate.pdf",
  },
  {
    title: "पाणी कनेक्शन",
    description: "नवीन पाणी कनेक्शनसाठी अर्ज करा किंवा समस्या नोंदवा",
    icon: Droplet,
  },
  {
    title: "रस्त्यावरील दिवा तक्रार",
    description: "रस्त्यावरील दिव्याच्या समस्या नोंदवा आणि दुरुस्तीचा मागोवा घ्या",
    icon: Zap,
  },
  {
    title: "आरोग्य सेवा",
    description: "आरोग्य शिबिरे, लसीकरण मोहिमा आणि वैद्यकीय सुविधांची माहिती मिळवा",
    icon: Heart,
  },
  {
    title: "शिक्षण सहाय्य",
    description: "शिष्यवृत्ती आणि शैक्षणिक सहाय्य कार्यक्रमांसाठी अर्ज करा",
    icon: GraduationCap,
  },
  {
    title: "रेशन कार्ड",
    description: "नवीन रेशन कार्डसाठी अर्ज करा किंवा विद्यमान तपशील अद्यतनित करा",
    icon: Shield,
    link: "/forms",
    pdfLink: "/forms/ration-card.pdf",
  },
  {
    title: "बांधकाम परवानगी",
    description: "इमारत बांधकाम किंवा नूतनीकरण परवानगीसाठी अर्ज करा",
    icon: Landmark,
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHeader title="Our Services" description="Access various government services and facilities" />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">उपलब्ध सेवा</h2>
            <p className="text-muted-foreground">
              आमच्या सेवांची संपूर्ण यादी पहा. ऑनलाइन अर्ज करण्यासाठी किंवा PDF डाउनलोड करण्यासाठी कोणत्याही सेवेवर क्लिक करा.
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
