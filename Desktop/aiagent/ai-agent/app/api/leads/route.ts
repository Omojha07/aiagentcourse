import { type NextRequest, NextResponse } from "next/server"

// Mock leads database
const LEADS_DB = [
  {
    id: "1",
    name: "Rahul Sharma",
    email: "rahul.sharma@email.com",
    phone: "+91-9876543210",
    course: "Full Stack Development",
    source: "WhatsApp",
    status: "enrolled",
    timestamp: "2024-01-21T10:30:00Z",
    notes: "Interested in React and Node.js",
  },
  {
    id: "2",
    name: "Priya Patel",
    email: "priya.patel@email.com",
    phone: "+91-9876543211",
    course: "Data Science",
    source: "Instagram",
    status: "qualified",
    timestamp: "2024-01-21T11:15:00Z",
    notes: "Has Python background",
  },
  {
    id: "3",
    name: "Amit Kumar",
    email: "amit.kumar@email.com",
    phone: "+91-9876543212",
    course: "Digital Marketing",
    source: "Campus QR",
    status: "enrolled",
    timestamp: "2024-01-21T12:00:00Z",
    notes: "From IIT Delhi tech fest",
  },
]

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      leads: LEADS_DB,
      stats: {
        total: LEADS_DB.length,
        enrolled: LEADS_DB.filter((l) => l.status === "enrolled").length,
        qualified: LEADS_DB.filter((l) => l.status === "qualified").length,
        contacted: LEADS_DB.filter((l) => l.status === "contacted").length,
      },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch leads" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const leadData = await request.json()

    const newLead = {
      id: Date.now().toString(),
      ...leadData,
      timestamp: new Date().toISOString(),
      status: "new",
    }

    LEADS_DB.push(newLead)

    return NextResponse.json({
      success: true,
      lead: newLead,
      message: "Lead created successfully",
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create lead" }, { status: 500 })
  }
}
