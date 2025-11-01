import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileText } from "lucide-react"

const forms = [
  {
    title: "Birth Certificate Application",
    description: "Form for registering birth and obtaining birth certificate",
    category: "Certificates",
    fileSize: "245 KB",
  },
  {
    title: "Death Certificate Application",
    description: "Form for registering death and obtaining death certificate",
    category: "Certificates",
    fileSize: "238 KB",
  },
  {
    title: "Caste Certificate Application",
    description: "Application form for obtaining caste certificate",
    category: "Certificates",
    fileSize: "312 KB",
  },
  {
    title: "Income Certificate Application",
    description: "Form for applying for income certificate",
    category: "Certificates",
    fileSize: "298 KB",
  },
  {
    title: "Residence Certificate Application",
    description: "Application form for domicile/residence certificate",
    category: "Certificates",
    fileSize: "276 KB",
  },
  {
    title: "Ration Card Application",
    description: "Form for new ration card or modification of existing card",
    category: "Welfare",
    fileSize: "425 KB",
  },
  {
    title: "Water Connection Application",
    description: "Application form for new water connection",
    category: "Utilities",
    fileSize: "189 KB",
  },
  {
    title: "Building Permission Application",
    description: "Form for obtaining building construction permission",
    category: "Infrastructure",
    fileSize: "567 KB",
  },
  {
    title: "Property Tax Payment Form",
    description: "Form for property tax payment and assessment",
    category: "Tax",
    fileSize: "156 KB",
  },
  {
    title: "Grievance Registration Form",
    description: "Form for registering complaints and grievances",
    category: "General",
    fileSize: "134 KB",
  },
  {
    title: "Scholarship Application",
    description: "Application form for educational scholarships",
    category: "Education",
    fileSize: "389 KB",
  },
  {
    title: "Pension Application Form",
    description: "Form for applying for old age, widow, or disability pension",
    category: "Welfare",
    fileSize: "412 KB",
  },
]

const categories = ["All", "Certificates", "Welfare", "Utilities", "Infrastructure", "Tax", "General", "Education"]

export default function FormsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHeader title="Download Forms" description="Access and download various application forms" />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Application Forms</h2>
            <p className="text-muted-foreground mb-6">
              Download the required forms, fill them out, and submit them at the Panchayat office or upload online where
              applicable.
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button key={category} variant="outline" size="sm">
                  {category}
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
                    Download Form
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-8 bg-muted/50">
            <CardHeader>
              <CardTitle>Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                <li>Download the required form in PDF format</li>
                <li>Fill out all mandatory fields clearly and accurately</li>
                <li>Attach all required documents as mentioned in the form</li>
                <li>Submit the completed form at the Gram Panchayat office during working hours</li>
                <li>Keep a copy of the submitted form for your records</li>
                <li>For online submission, use the respective service page</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
