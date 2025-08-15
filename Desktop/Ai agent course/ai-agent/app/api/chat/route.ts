import { type NextRequest, NextResponse } from "next/server"

// Mock OpenAI API integration
const COURSE_DATA = {
  "full-stack": {
    name: "Full Stack Development",
    price: "₹29,999",
    duration: "6 months",
    features: ["React & Node.js", "Database Design", "Deployment", "Portfolio Projects"],
    description: "Complete web development bootcamp covering frontend and backend technologies",
  },
  "data-science": {
    name: "Data Science & AI",
    price: "₹39,999",
    duration: "8 months",
    features: ["Python & R", "Machine Learning", "Deep Learning", "Real Projects"],
    description: "Comprehensive data science program with hands-on AI projects",
  },
  "digital-marketing": {
    name: "Digital Marketing",
    price: "₹19,999",
    duration: "4 months",
    features: ["Social Media", "SEO/SEM", "Analytics", "Campaign Management"],
    description: "Master digital marketing strategies and growth hacking techniques",
  },
}

export async function POST(request: NextRequest) {
  try {
    const { message, language = "en" } = await request.json()

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const response = generateResponse(message.toLowerCase(), language)

    return NextResponse.json({
      success: true,
      response,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to process message" }, { status: 500 })
  }
}

function generateResponse(message: string, language: string): string {
  // Course-specific responses
  if (message.includes("full stack") || message.includes("web development")) {
    const course = COURSE_DATA["full-stack"]
    return `Great choice! 🚀 ${course.name}\n\n💰 Price: ${course.price}\n⏱️ Duration: ${course.duration}\n\n✨ What you'll learn:\n${course.features.map((f) => `• ${f}`).join("\n")}\n\n${course.description}\n\nReady to enroll? I can send you the registration link!`
  }

  if (message.includes("data science") || message.includes("ai") || message.includes("machine learning")) {
    const course = COURSE_DATA["data-science"]
    return `Excellent! 📊 ${course.name}\n\n💰 Price: ${course.price}\n⏱️ Duration: ${course.duration}\n\n✨ What you'll learn:\n${course.features.map((f) => `• ${f}`).join("\n")}\n\n${course.description}\n\nShall I help you get started with enrollment?`
  }

  if (message.includes("digital marketing") || message.includes("marketing") || message.includes("seo")) {
    const course = COURSE_DATA["digital-marketing"]
    return `Perfect! 📱 ${course.name}\n\n💰 Price: ${course.price}\n⏱️ Duration: ${course.duration}\n\n✨ What you'll learn:\n${course.features.map((f) => `• ${f}`).join("\n")}\n\n${course.description}\n\nInterested in starting your marketing journey?`
  }

  // General responses
  if (message.includes("course") || message.includes("what") || message.includes("available")) {
    return "We offer 3 amazing courses:\n\n🚀 Full Stack Development (₹29,999)\n📊 Data Science & AI (₹39,999)\n📱 Digital Marketing (₹19,999)\n\nWhich one interests you?"
  }

  if (message.includes("price") || message.includes("cost") || message.includes("fee")) {
    return "Our courses are competitively priced with flexible payment options:\n\n💰 Full Stack: ₹29,999 (EMI available)\n💰 Data Science: ₹39,999 (EMI available)\n💰 Digital Marketing: ₹19,999 (EMI available)\n\nWe also offer early bird discounts! Interested in enrolling?"
  }

  if (message.includes("enroll") || message.includes("register") || message.includes("join")) {
    return "Excellent choice! 🎉 Here's how to enroll:\n\n1️⃣ Choose your course\n2️⃣ Fill the registration form\n3️⃣ Make payment (EMI available)\n4️⃣ Get instant access\n\nShall I send you the registration link?"
  }

  if (message.includes("hello") || message.includes("hi") || message.includes("hey")) {
    return "Hello! 👋 I'm CourseBot, your AI assistant for course enrollment. How can I help you today?"
  }

  // Default response
  return "I understand you're interested in our courses! 😊 I can help you with:\n\n📚 Course information\n💰 Pricing details\n📝 Enrollment process\n🎓 Certification info\n\nWhat would you like to know more about?"
}
