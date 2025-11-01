import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, FileText, IndianRupee, Eye } from "lucide-react"

const budgetData = [
  { year: "2024-25", allocated: "₹45,00,000", spent: "₹32,50,000", percentage: 72 },
  { year: "2023-24", allocated: "₹42,00,000", spent: "₹40,80,000", percentage: 97 },
  { year: "2022-23", allocated: "₹38,50,000", spent: "₹37,20,000", percentage: 97 },
]

const expenditures = [
  { category: "Infrastructure Development", amount: "₹15,20,000", percentage: 47 },
  { category: "Water Supply & Sanitation", amount: "₹8,50,000", percentage: 26 },
  { category: "Education & Health", amount: "₹4,80,000", percentage: 15 },
  { category: "Administrative Expenses", amount: "₹2,50,000", percentage: 8 },
  { category: "Others", amount: "₹1,50,000", percentage: 4 },
]

const documents = [
  { title: "Annual Budget 2024-25", date: "2024-04-01", size: "2.4 MB" },
  { title: "Audit Report 2023-24", date: "2024-06-15", size: "1.8 MB" },
  { title: "Quarterly Expenditure Report Q3", date: "2024-12-31", size: "856 KB" },
  { title: "Asset Register 2024", date: "2024-03-31", size: "1.2 MB" },
  { title: "Income & Expenditure Statement", date: "2024-12-31", size: "645 KB" },
]

const rtiInfo = [
  { title: "RTI Act Information", description: "Complete information about Right to Information Act" },
  { title: "Public Information Officers", description: "List of PIOs and their contact details" },
  { title: "RTI Application Form", description: "Download RTI application form" },
  { title: "RTI Fee Structure", description: "Information about fees for RTI applications" },
]

export default function TransparencyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHeader
        title="Transparency Portal"
        description="Access financial information, budgets, and public documents"
      />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="budget" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="budget">Budget</TabsTrigger>
              <TabsTrigger value="expenditure">Expenditure</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="rti">RTI</TabsTrigger>
            </TabsList>

            <TabsContent value="budget" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Annual Budget Overview</CardTitle>
                  <CardDescription>Budget allocation and utilization for recent financial years</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {budgetData.map((budget, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-semibold text-lg">Financial Year {budget.year}</h3>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                        </div>
                        <div className="grid md:grid-cols-3 gap-4 mb-3">
                          <div>
                            <p className="text-sm text-muted-foreground">Allocated Budget</p>
                            <p className="text-xl font-bold text-primary">{budget.allocated}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Amount Spent</p>
                            <p className="text-xl font-bold text-accent">{budget.spent}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Utilization</p>
                            <p className="text-xl font-bold">{budget.percentage}%</p>
                          </div>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div
                            className="bg-accent h-2 rounded-full transition-all"
                            style={{ width: `${budget.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="expenditure" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Expenditure Breakdown</CardTitle>
                  <CardDescription>Category-wise expenditure for current financial year 2024-25</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {expenditures.map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <IndianRupee className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">{item.category}</span>
                          </div>
                          <div className="text-right">
                            <p className="font-bold">{item.amount}</p>
                            <p className="text-sm text-muted-foreground">{item.percentage}%</p>
                          </div>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full transition-all"
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Public Documents</CardTitle>
                  <CardDescription>Access financial reports, audit documents, and official records</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {documents.map((doc, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded">
                            <FileText className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{doc.title}</p>
                            <p className="text-sm text-muted-foreground">
                              {new Date(doc.date).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })}{" "}
                              • {doc.size}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="rti" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Right to Information (RTI)</CardTitle>
                  <CardDescription>Information and resources related to RTI Act</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    {rtiInfo.map((item, index) => (
                      <Card key={index}>
                        <CardHeader>
                          <CardTitle className="text-base">{item.title}</CardTitle>
                          <CardDescription>{item.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <Button variant="outline" size="sm" className="w-full bg-transparent">
                            View Details
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <Card className="bg-muted/50">
                    <CardHeader>
                      <CardTitle className="text-base">How to File RTI Application</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                        <li>Download the RTI application form from above</li>
                        <li>Fill in all required details clearly</li>
                        <li>Attach the application fee (₹10 for general category)</li>
                        <li>Submit at the Gram Panchayat office or send by post</li>
                        <li>Response will be provided within 30 days as per RTI Act</li>
                      </ol>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  )
}
