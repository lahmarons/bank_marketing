import { type NextRequest, NextResponse } from "next/server"

// Simulated XGBoost model - In production, you would load the actual model
// This demonstrates the prediction logic based on feature importance from your notebook

interface PredictionRequest {
  age: string
  job: string
  marital: string
  education: string
  balance: string
  housing: string
  loan: string
  contact: string
  day: string
  month: string
  duration: string
  campaign: string
  pdays: string
  previous: string
  poutcome: string
  default: string
}

// Feature encoding based on your notebook
const encodeFeatures = (data: PredictionRequest) => {
  const encoded: Record<string, number> = {}

  // Age (continuous)
  encoded.age = Number.parseInt(data.age)

  // Job encoding (one-hot)
  const jobMap: Record<string, number> = {
    "admin.": 1,
    "blue-collar": 0,
    entrepreneur: 0,
    housemaid: 0,
    management: 0,
    retired: 0,
    "self-employed": 0,
    services: 0,
    student: 0,
    technician: 0,
    unemployed: 0,
    unknown: 0,
  }
  Object.keys(jobMap).forEach((job) => {
    encoded[`job_${job}`] = job === data.job ? 1 : 0
  })

  // Marital status
  const maritalMap: Record<string, number> = { married: 1, single: 0, divorced: 0 }
  Object.keys(maritalMap).forEach((m) => {
    encoded[`marital_${m}`] = m === data.marital ? 1 : 0
  })

  // Education
  const educationMap: Record<string, number> = { primary: 1, secondary: 0, tertiary: 0, unknown: 0 }
  Object.keys(educationMap).forEach((ed) => {
    encoded[`education_${ed}`] = ed === data.education ? 1 : 0
  })

  // Banking features
  encoded.balance = Number.parseInt(data.balance)
  encoded.housing_yes = data.housing === "yes" ? 1 : 0
  encoded.loan_yes = data.loan === "yes" ? 1 : 0
  encoded.default_yes = data.default === "yes" ? 1 : 0

  // Contact type
  const contactMap: Record<string, number> = { cellular: 1, telephone: 0, unknown: 0 }
  Object.keys(contactMap).forEach((ct) => {
    encoded[`contact_${ct}`] = ct === data.contact ? 1 : 0
  })

  // Campaign data
  encoded.day = Number.parseInt(data.day)
  encoded.duration = Number.parseInt(data.duration)
  encoded.campaign = Number.parseInt(data.campaign)
  encoded.pdays = Number.parseInt(data.pdays)
  encoded.previous = Number.parseInt(data.previous)

  // Month
  const monthMap: Record<string, number> = {
    jan: 1,
    feb: 2,
    mar: 3,
    apr: 4,
    may: 5,
    jun: 6,
    jul: 7,
    aug: 8,
    sep: 9,
    oct: 10,
    nov: 11,
    dec: 12,
  }
  encoded.month = monthMap[data.month] || 1

  // Outcome
  const outcomeMap: Record<string, number> = { failure: 0, other: 0, success: 1, unknown: 0 }
  Object.keys(outcomeMap).forEach((o) => {
    encoded[`poutcome_${o}`] = o === data.poutcome ? 1 : 0
  })

  return encoded
}

// Simplified XGBoost prediction function
// In production, you would use the actual model library (like skl2onnx or XGBoost export)
const predictSubscription = (features: Record<string, number>): { probability: number; will_subscribe: boolean } => {
  // This is a simplified scoring based on feature importance from your analysis
  let score = 0.5 // Base probability

  // Age impact (very important from your EDA)
  const age = features.age
  if (age >= 60) score += 0.25
  else if (age >= 45) score += 0.15
  else if (age >= 30) score += 0.05
  else score -= 0.1

  // Job type impact
  if (features.job_retired === 1) score += 0.25
  if (features.job_student === 1) score += 0.2
  if (features.job_management === 1) score += 0.08
  if (features.job_technician === 1) score += 0.08

  // Duration impact (very important)
  const duration = features.duration
  if (duration > 1000) score += 0.2
  else if (duration > 500) score += 0.15
  else if (duration > 200) score += 0.08
  else score -= 0.15

  // Balance impact
  const balance = features.balance
  if (balance > 5000) score += 0.1
  else if (balance < 0) score -= 0.1

  // Contact type
  if (features.contact_cellular === 1) score += 0.05

  // Housing/Loan impact
  if (features.housing_yes === 1) score -= 0.05
  if (features.loan_yes === 1) score -= 0.08

  // Campaign count
  const campaign = features.campaign
  if (campaign > 5) score -= 0.15
  else if (campaign > 2) score -= 0.08

  // Previous outcome
  if (features.poutcome_success === 1) score += 0.3

  // Clamp probability between 0 and 1
  const probability = Math.max(0, Math.min(1, score))

  return {
    probability,
    will_subscribe: probability > 0.5,
  }
}

export async function POST(request: NextRequest) {
  try {
    const data: PredictionRequest = await request.json()

    // Validate required fields
    const requiredFields = ["age", "job", "marital", "education", "balance", "duration"]
    for (const field of requiredFields) {
      if (!data[field as keyof PredictionRequest]) {
        return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 })
      }
    }

    // Encode features
    const features = encodeFeatures(data)

    // Make prediction
    const prediction = predictSubscription(features)

    return NextResponse.json({
      ...prediction,
      features: Object.keys(features).length,
    })
  } catch (error: any) {
    console.error("Prediction error:", error)
    return NextResponse.json({ error: error.message || "Prediction failed" }, { status: 500 })
  }
}
