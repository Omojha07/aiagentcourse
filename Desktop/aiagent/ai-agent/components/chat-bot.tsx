"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Bot, User, Languages, Zap, MessageCircle, Users } from "lucide-react"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
  language?: string
}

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

const BOT_RESPONSES = {
  greeting: [
    "Hello! 👋 I'm CourseBot, your AI assistant for course enrollment. How can I help you today?",
    "Hi there! Welcome to our learning platform. I'm here to help you find the perfect course. What are you interested in?",
    "Namaste! 🙏 I'm CourseBot. I can help you with course information, pricing, and enrollment. What would you like to know?",
  ],
  courses: [
    "We offer 3 amazing courses:\n\n🚀 Full Stack Development (₹29,999)\n📊 Data Science & AI (₹39,999)\n📱 Digital Marketing (₹19,999)\n\nWhich one interests you?",
    "Great question! Here are our popular courses:\n\n• Full Stack Development - Build complete web applications\n• Data Science & AI - Master machine learning\n• Digital Marketing - Grow businesses online\n\nWould you like details about any specific course?",
  ],
  pricing: [
    "Our courses are competitively priced with flexible payment options:\n\n💰 Full Stack: ₹29,999 (EMI available)\n💰 Data Science: ₹39,999 (EMI available)\n💰 Digital Marketing: ₹19,999 (EMI available)\n\nWe also offer early bird discounts! Interested in enrolling?",
    "Here's our pricing structure:\n\n✅ All courses include lifetime access\n✅ 1-on-1 mentorship included\n✅ Job placement assistance\n✅ Certificate upon completion\n\nWhich course would you like to enroll in?",
  ],
  enrollment: [
    "Excellent choice! 🎉 Here's how to enroll:\n\n1️⃣ Choose your course\n2️⃣ Fill the registration form\n3️⃣ Make payment (EMI available)\n4️⃣ Get instant access\n\nShall I send you the registration link?",
    "Ready to start your learning journey? 🚀\n\nI can help you enroll right now! Just tell me:\n• Which course interests you?\n• Preferred payment method?\n• Any questions about the curriculum?\n\nLet's get you started!",
  ],
  support: [
    "I'm here to help! 💪 You can ask me about:\n\n📚 Course content & curriculum\n💳 Pricing & payment options\n🎓 Certification details\n👨‍💼 Job placement assistance\n📞 Contact information\n\nWhat would you like to know?",
    "No worries! I can assist with:\n\n• Course comparisons\n• Learning paths\n• Technical requirements\n• Instructor details\n• Student testimonials\n\nWhat specific information do you need?",
  ],
}

export default function ChatBot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! 👋 I'm CourseBot, your AI assistant for course enrollment. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputText, setInputText] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [language, setLanguage] = useState("en")
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [messages])

  const generateBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase()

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
      return BOT_RESPONSES.courses[Math.floor(Math.random() * BOT_RESPONSES.courses.length)]
    }

    if (message.includes("price") || message.includes("cost") || message.includes("fee")) {
      return BOT_RESPONSES.pricing[Math.floor(Math.random() * BOT_RESPONSES.pricing.length)]
    }

    if (message.includes("enroll") || message.includes("register") || message.includes("join")) {
      return BOT_RESPONSES.enrollment[Math.floor(Math.random() * BOT_RESPONSES.enrollment.length)]
    }

    if (message.includes("help") || message.includes("support") || message.includes("assist")) {
      return BOT_RESPONSES.support[Math.floor(Math.random() * BOT_RESPONSES.support.length)]
    }

    if (message.includes("hello") || message.includes("hi") || message.includes("hey")) {
      return BOT_RESPONSES.greeting[Math.floor(Math.random() * BOT_RESPONSES.greeting.length)]
    }

    // Default response
    return "I understand you're interested in our courses! 😊 I can help you with:\n\n📚 Course information\n💰 Pricing details\n📝 Enrollment process\n🎓 Certification info\n\nWhat would you like to know more about?"
  }

  const handleSendMessage = async () => {
    if (!inputText.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputText("")
    setIsTyping(true)

    // Simulate AI processing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(inputText),
        sender: "bot",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botResponse])
      setIsTyping(false)
    }, 1500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Chat Interface */}
      <div className="lg:col-span-2">
        <Card className="h-[600px] flex flex-col">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Bot className="h-6 w-6 text-indigo-600" />
                <div>
                  <CardTitle>CourseBot AI Assistant</CardTitle>
                  <CardDescription>Intelligent course enrollment assistant</CardDescription>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                  Online
                </Badge>
                <Button variant="outline" size="sm">
                  <Languages className="h-4 w-4 mr-1" />
                  EN
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col">
            <ScrollArea className="flex-1 pr-4" ref={scrollAreaRef}>
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-2 ${
                        message.sender === "user" ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      <div className="flex items-start space-x-2">
                        {message.sender === "bot" && <Bot className="h-4 w-4 mt-1 text-indigo-600" />}
                        {message.sender === "user" && <User className="h-4 w-4 mt-1 text-white" />}
                        <div className="flex-1">
                          <p className="whitespace-pre-line">{message.text}</p>
                          <p
                            className={`text-xs mt-1 ${
                              message.sender === "user" ? "text-indigo-200" : "text-gray-500"
                            }`}
                          >
                            {message.timestamp.toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 rounded-lg px-4 py-2">
                      <div className="flex items-center space-x-2">
                        <Bot className="h-4 w-4 text-indigo-600" />
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            <div className="flex space-x-2 mt-4">
              <Input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about courses, pricing, enrollment..."
                className="flex-1"
              />
              <Button onClick={handleSendMessage} disabled={!inputText.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Features & Stats */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="h-5 w-5" />
              <span>AI Features</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm">Natural Language Processing</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm">Multi-language Support</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm">Context Awareness</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm">Lead Qualification</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm">Automated Follow-ups</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Live Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Conversations Today</span>
              <span className="font-semibold">247</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Leads Generated</span>
              <span className="font-semibold">89</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Conversion Rate</span>
              <span className="font-semibold text-green-600">36%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Response Time</span>
              <span className="font-semibold">&lt; 2s</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start bg-transparent">
              <MessageCircle className="h-4 w-4 mr-2" />
              View All Conversations
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent">
              <Users className="h-4 w-4 mr-2" />
              Manage Leads
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent">
              <Zap className="h-4 w-4 mr-2" />
              Update Responses
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
