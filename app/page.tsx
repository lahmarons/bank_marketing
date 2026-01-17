"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import PredictionForm from "@/components/prediction-form"
import AnalyticsDashboard from "@/components/analytics-dashboard"
import { FinNovaLogo } from "@/components/finnova-logo"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Premium Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FinNovaLogo />
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">FinNova</h1>
              <p className="text-sm text-muted-foreground">AI-powered deposit prediction</p>
            </div>
          </div>
          <div className="flex gap-2 items-center">
            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20">
              ✓ XGBoost Active
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Tabs defaultValue="predict" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
            <TabsTrigger value="predict">Predict</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="predict" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <PredictionForm />
              </div>
              <div className="lg:col-span-1">
                <Card className="border-border bg-card shadow-md h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">How it works</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm">
                    <div>
                      <p className="font-semibold text-foreground mb-1">1. Enter Details</p>
                      <p className="text-muted-foreground">Fill in customer information for instant analysis.</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">2. AI Prediction</p>
                      <p className="text-muted-foreground">XGBoost analyzes 45K+ historical patterns.</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">3. Get Results</p>
                      <p className="text-muted-foreground">Receive instant predictions with confidence scores.</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="analytics">
            <AnalyticsDashboard />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
