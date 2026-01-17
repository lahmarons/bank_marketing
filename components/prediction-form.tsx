"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { AlertCircle, CheckCircle2, XCircle } from "lucide-react"

const JOBS = [
  "admin.",
  "blue-collar",
  "entrepreneur",
  "housemaid",
  "management",
  "retired",
  "self-employed",
  "services",
  "student",
  "technician",
  "unemployed",
  "unknown",
]

const MARITAL = ["married", "single", "divorced"]
const EDUCATION = ["primary", "secondary", "tertiary", "unknown"]
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
const CONTACT_TYPES = ["cellular", "telephone", "unknown"]

export default function PredictionForm() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState("")

  const [formData, setFormData] = useState({
    age: "35",
    job: "management",
    marital: "single",
    education: "secondary",
    balance: "1000",
    housing: "yes",
    loan: "no",
    contact: "cellular",
    day: "15",
    month: "jan",
    duration: "260",
    campaign: "1",
    pdays: "-1",
    previous: "0",
    poutcome: "unknown",
    default: "no",
  })

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setResult(null)

    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Prediction failed")
      }

      setResult(data)
    } catch (err: any) {
      setError(err.message || "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-border shadow-md">
        <CardHeader>
          <CardTitle>Customer Information</CardTitle>
          <CardDescription>Enter details to predict deposit subscription likelihood</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-7">
            {/* Personal Info */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wide">Personal Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age" className="text-sm font-medium">
                    Age
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => handleChange("age", e.target.value)}
                    min="18"
                    max="100"
                    className="h-10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="job" className="text-sm font-medium">
                    Job
                  </Label>
                  <Select value={formData.job} onValueChange={(v) => handleChange("job", v)}>
                    <SelectTrigger id="job" className="h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {JOBS.map((job) => (
                        <SelectItem key={job} value={job}>
                          {job}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="marital" className="text-sm font-medium">
                    Marital Status
                  </Label>
                  <Select value={formData.marital} onValueChange={(v) => handleChange("marital", v)}>
                    <SelectTrigger id="marital" className="h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MARITAL.map((m) => (
                        <SelectItem key={m} value={m}>
                          {m}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="education" className="text-sm font-medium">
                    Education
                  </Label>
                  <Select value={formData.education} onValueChange={(v) => handleChange("education", v)}>
                    <SelectTrigger id="education" className="h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {EDUCATION.map((ed) => (
                        <SelectItem key={ed} value={ed}>
                          {ed}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Banking Info */}
            <div className="space-y-4 pt-4 border-t border-border">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wide">Banking Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="balance" className="text-sm font-medium">
                    Balance (€)
                  </Label>
                  <Input
                    id="balance"
                    type="number"
                    value={formData.balance}
                    onChange={(e) => handleChange("balance", e.target.value)}
                    className="h-10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="housing" className="text-sm font-medium">
                    Housing Loan
                  </Label>
                  <Select value={formData.housing} onValueChange={(v) => handleChange("housing", v)}>
                    <SelectTrigger id="housing" className="h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Yes</SelectItem>
                      <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="loan" className="text-sm font-medium">
                    Personal Loan
                  </Label>
                  <Select value={formData.loan} onValueChange={(v) => handleChange("loan", v)}>
                    <SelectTrigger id="loan" className="h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Yes</SelectItem>
                      <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="default" className="text-sm font-medium">
                    Credit Default
                  </Label>
                  <Select value={formData.default} onValueChange={(v) => handleChange("default", v)}>
                    <SelectTrigger id="default" className="h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Yes</SelectItem>
                      <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Campaign Info */}
            <div className="space-y-4 pt-4 border-t border-border">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wide">Campaign Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contact" className="text-sm font-medium">
                    Contact Type
                  </Label>
                  <Select value={formData.contact} onValueChange={(v) => handleChange("contact", v)}>
                    <SelectTrigger id="contact" className="h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CONTACT_TYPES.map((ct) => (
                        <SelectItem key={ct} value={ct}>
                          {ct}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="month" className="text-sm font-medium">
                    Month
                  </Label>
                  <Select value={formData.month} onValueChange={(v) => handleChange("month", v)}>
                    <SelectTrigger id="month" className="h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MONTHS.map((m) => (
                        <SelectItem key={m} value={m}>
                          {m}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="day" className="text-sm font-medium">
                    Day
                  </Label>
                  <Input
                    id="day"
                    type="number"
                    value={formData.day}
                    onChange={(e) => handleChange("day", e.target.value)}
                    min="1"
                    max="31"
                    className="h-10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration" className="text-sm font-medium">
                    Duration (s)
                  </Label>
                  <Input
                    id="duration"
                    type="number"
                    value={formData.duration}
                    onChange={(e) => handleChange("duration", e.target.value)}
                    min="0"
                    className="h-10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="campaign" className="text-sm font-medium">
                    Campaign Count
                  </Label>
                  <Input
                    id="campaign"
                    type="number"
                    value={formData.campaign}
                    onChange={(e) => handleChange("campaign", e.target.value)}
                    min="1"
                    className="h-10"
                  />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all duration-200"
            >
              {loading ? (
                <>
                  <Spinner className="w-4 h-4 mr-2" />
                  Predicting...
                </>
              ) : (
                "Get Prediction"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Result */}
      {result && (
        <Card
          className={`border-2 shadow-md ${result.will_subscribe ? "border-green-500/30 bg-green-50/30" : "border-orange-500/30 bg-orange-50/30"}`}
        >
          <CardHeader>
            <div className="flex items-center gap-3">
              {result.will_subscribe ? (
                <div className="p-2 rounded-lg bg-green-500/10">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
              ) : (
                <div className="p-2 rounded-lg bg-orange-500/10">
                  <XCircle className="w-6 h-6 text-orange-600" />
                </div>
              )}
              <CardTitle className={result.will_subscribe ? "text-green-700" : "text-orange-700"}>
                {result.will_subscribe ? "Likely to Subscribe" : "Unlikely to Subscribe"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-foreground">Confidence Score</span>
                <span className={`font-bold text-lg ${result.will_subscribe ? "text-green-600" : "text-orange-600"}`}>
                  {(result.probability * 100).toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                <div
                  className={`h-2.5 rounded-full transition-all duration-500 ${
                    result.will_subscribe
                      ? "bg-gradient-to-r from-green-500 to-green-600"
                      : "bg-gradient-to-r from-orange-500 to-orange-600"
                  }`}
                  style={{ width: `${result.probability * 100}%` }}
                />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              {result.will_subscribe
                ? `This customer has a ${(result.probability * 100).toFixed(1)}% probability of subscribing to a term deposit based on their profile.`
                : `This customer has a ${((1 - result.probability) * 100).toFixed(1)}% probability of not subscribing based on their profile.`}
            </p>
          </CardContent>
        </Card>
      )}

      {error && (
        <Card className="border-2 border-destructive/30 bg-destructive/5 shadow-md">
          <CardContent className="pt-6 flex items-start gap-3">
            <div className="p-1.5 rounded-lg bg-destructive/10 flex-shrink-0 mt-0.5">
              <AlertCircle className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <p className="font-semibold text-destructive">Error</p>
              <p className="text-sm text-destructive/80">{error}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
