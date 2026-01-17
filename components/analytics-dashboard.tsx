"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts"

const ageGroupData = [
  { range: "18-29", yes: 450, no: 3200 },
  { range: "30-44", yes: 1100, no: 6800 },
  { range: "45-59", yes: 1800, no: 5400 },
  { range: "60+", yes: 2100, no: 4200 },
]

const jobSuccessData = [
  { job: "retired", success: 32.5 },
  { job: "student", success: 28.3 },
  { job: "management", success: 18.5 },
  { job: "technician", success: 15.2 },
  { job: "admin.", success: 12.8 },
]

const educationImpact = [
  { name: "Primary", value: 2400 },
  { name: "Secondary", value: 8200 },
  { name: "Tertiary", value: 4100 },
  { name: "Unknown", value: 1800 },
]

const COLORS = ["hsl(260 100% 55%)", "hsl(190 100% 55%)", "hsl(150 100% 50%)", "hsl(30 100% 55%)"]

export default function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border shadow-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2 uppercase tracking-wide">Total Customers</p>
              <p className="text-4xl font-bold text-foreground">45,211</p>
              <p className="text-xs text-muted-foreground mt-2">Campaign database</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border shadow-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2 uppercase tracking-wide">Conversion Rate</p>
              <p className="text-4xl font-bold text-chart-3">11.3%</p>
              <p className="text-xs text-muted-foreground mt-2">Historic avg</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border shadow-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2 uppercase tracking-wide">Model Accuracy</p>
              <p className="text-4xl font-bold text-primary">89.2%</p>
              <p className="text-xs text-muted-foreground mt-2">XGBoost v1</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border shadow-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2 uppercase tracking-wide">Best Segment</p>
              <p className="text-4xl font-bold text-chart-4">Retired</p>
              <p className="text-xs text-muted-foreground mt-2">32.5% success</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Age Group Analysis */}
        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle>Age Group Impact</CardTitle>
            <CardDescription>Subscription rate distribution by age</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ageGroupData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 5% 90%)" vertical={false} />
                <XAxis dataKey="range" stroke="hsl(240 5% 50%)" style={{ fontSize: "12px" }} />
                <YAxis stroke="hsl(240 5% 50%)" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "hsl(0 0% 100%)", border: "1px solid hsl(240 5% 85%)" }}
                  cursor={{ fill: "hsl(260 100% 50% / 0.1)" }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Bar dataKey="yes" fill="hsl(150 100% 50%)" name="Subscribed" radius={[4, 4, 0, 0]} />
                <Bar dataKey="no" fill="hsl(240 4% 95%)" name="Not Subscribed" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Job Success Rate */}
        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle>Success Rate by Job</CardTitle>
            <CardDescription>Top 5 job categories performance</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={jobSuccessData} layout="vertical" margin={{ top: 20, right: 30, left: 100, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 5% 90%)" vertical={true} horizontal={false} />
                <XAxis type="number" stroke="hsl(240 5% 50%)" style={{ fontSize: "12px" }} />
                <YAxis dataKey="job" type="category" width={90} stroke="hsl(240 5% 50%)" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "hsl(0 0% 100%)", border: "1px solid hsl(240 5% 85%)" }}
                  cursor={{ fill: "hsl(260 100% 50% / 0.1)" }}
                />
                <Bar dataKey="success" fill="hsl(260 100% 55%)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Education Distribution */}
        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle>Education Level Distribution</CardTitle>
            <CardDescription>Customer breakdown by education level</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={educationImpact}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  label={({ name, value }) => `${name}: ${value.toLocaleString()}`}
                  outerRadius={90}
                  fill="hsl(260 100% 55%)"
                  dataKey="value"
                >
                  {educationImpact.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: "hsl(0 0% 100%)", border: "1px solid hsl(240 5% 85%)" }}
                  formatter={(value) => value.toLocaleString()}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Key Insights */}
        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle>Key Insights</CardTitle>
            <CardDescription>Critical findings from historical data</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex gap-3 p-3 rounded-lg bg-primary/5 border border-primary/10">
                <div className="w-1 bg-primary rounded-full flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-foreground">Age Matters</p>
                  <p className="text-sm text-muted-foreground">Customers 60+ are 4.7x more likely to subscribe</p>
                </div>
              </div>
              <div className="flex gap-3 p-3 rounded-lg bg-chart-3/5 border border-chart-3/10">
                <div className="w-1 bg-chart-3 rounded-full flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-foreground">Job Type Impact</p>
                  <p className="text-sm text-muted-foreground">Retired and students show highest conversion rates</p>
                </div>
              </div>
              <div className="flex gap-3 p-3 rounded-lg bg-chart-2/5 border border-chart-2/10">
                <div className="w-1 bg-chart-2 rounded-full flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-foreground">Education Influence</p>
                  <p className="text-sm text-muted-foreground">
                    Higher education correlates with better subscription odds
                  </p>
                </div>
              </div>
              <div className="flex gap-3 p-3 rounded-lg bg-chart-4/5 border border-chart-4/10">
                <div className="w-1 bg-chart-4 rounded-full flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-foreground">Contact Duration</p>
                  <p className="text-sm text-muted-foreground">
                    Longer call duration significantly improves conversion
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
