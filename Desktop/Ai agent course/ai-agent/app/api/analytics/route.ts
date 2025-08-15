import { NextResponse } from "next/server"

const ANALYTICS_DATA = {
  overview: {
    totalConversations: 2847,
    qualifiedLeads: 892,
    courseEnrollments: 247,
    revenueGenerated: 7341753,
    conversionRate: 1.9,
    averageResponseTime: 1.2,
    userSatisfaction: 4.7,
  },
  platforms: [
    { name: "WhatsApp", leads: 456, conversions: 127, rate: 27.9 },
    { name: "Instagram", leads: 234, conversions: 67, rate: 28.6 },
    { name: "Facebook", leads: 189, conversions: 43, rate: 22.8 },
    { name: "Telegram", leads: 123, conversions: 28, rate: 22.8 },
  ],
  funnel: [
    { stage: "Awareness", count: 12847, percentage: 100 },
    { stage: "Interest", count: 3892, percentage: 30.3 },
    { stage: "Consideration", count: 1247, percentage: 9.7 },
    { stage: "Intent", count: 589, percentage: 4.6 },
    { stage: "Purchase", count: 247, percentage: 1.9 },
  ],
  timeDistribution: {
    morning: 23,
    afternoon: 45,
    evening: 28,
    night: 4,
  },
  recentActivity: [
    {
      time: "2 min ago",
      action: "Course enrollment",
      user: "Rahul S.",
      course: "Full Stack Development",
      amount: "₹29,999",
    },
    { time: "5 min ago", action: "Lead qualified", user: "Priya M.", course: "Data Science", amount: "-" },
    { time: "8 min ago", action: "Course enrollment", user: "Amit K.", course: "Digital Marketing", amount: "₹19,999" },
    { time: "12 min ago", action: "WhatsApp inquiry", user: "Sneha R.", course: "Full Stack Development", amount: "-" },
    { time: "15 min ago", action: "Course enrollment", user: "Vikash P.", course: "Data Science", amount: "₹39,999" },
  ],
}

export async function GET() {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300))

    return NextResponse.json({
      success: true,
      data: ANALYTICS_DATA,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch analytics" }, { status: 500 })
  }
}
