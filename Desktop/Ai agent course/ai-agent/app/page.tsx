"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Bot,
  MessageCircle,
  Users,
  TrendingUp,
  Smartphone,
  QrCode,
  BarChart3,
  Globe,
  Target,
  BookOpen,
  Star,
} from "lucide-react"
import ChatBot from "@/components/chat-bot"
import SocialMediaDashboard from "@/components/social-media-dashboard"
import CampusOutreach from "@/components/campus-outreach"

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <Bot className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">CourseBot AI</h1>
                <p className="text-sm text-gray-600">Automated Course Exchange Agent</p>
              </div>
            </div>
            <Badge variant="default" className="bg-green-600">
              Live Demo
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="chatbot">AI Chatbot</TabsTrigger>
            <TabsTrigger value="social">Social Media</TabsTrigger>
            <TabsTrigger value="campus">Campus Outreach</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Hero Section */}
            <Card className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
              <CardHeader>
                <CardTitle className="text-3xl font-bold">AI-Powered Course Sales Agent</CardTitle>
                <CardDescription className="text-indigo-100 text-lg">
                  Automated course selling through social media and campus outreach with intelligent conversations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                  <div className="text-center">
                    <MessageCircle className="h-12 w-12 mx-auto mb-2" />
                    <h3 className="font-semibold">Smart Conversations</h3>
                    <p className="text-sm text-indigo-100">Multi-lingual AI chatbot handles inquiries 24/7</p>
                  </div>
                  <div className="text-center">
                    <Users className="h-12 w-12 mx-auto mb-2" />
                    <h3 className="font-semibold">Campus Outreach</h3>
                    <p className="text-sm text-indigo-100">QR codes and WhatsApp automation for students</p>
                  </div>
                  <div className="text-center">
                    <TrendingUp className="h-12 w-12 mx-auto mb-2" />
                    <h3 className="font-semibold">Sales Analytics</h3>
                    <p className="text-sm text-indigo-100">Track conversions and optimize performance</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Bot className="h-6 w-6 text-indigo-600" />
                    <CardTitle>AI Chatbot</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li>• Course inquiries & FAQs</li>
                    <li>• Pricing discussions</li>
                    <li>• Registration guidance</li>
                    <li>• Multi-language support</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Smartphone className="h-6 w-6 text-green-600" />
                    <CardTitle>Social Media Integration</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li>• WhatsApp Business API</li>
                    <li>• Instagram DM automation</li>
                    <li>• Facebook Messenger</li>
                    <li>• Telegram groups</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <QrCode className="h-6 w-6 text-purple-600" />
                    <CardTitle>Campus Outreach</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li>• QR code sign-ups</li>
                    <li>• WhatsApp broadcasts</li>
                    <li>• Student group automation</li>
                    <li>• Follow-up sequences</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Target className="h-6 w-6 text-red-600" />
                    <CardTitle>Sales Funnel</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li>• Awareness campaigns</li>
                    <li>• Engagement tracking</li>
                    <li>• Conversion optimization</li>
                    <li>• Upsell automation</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <BarChart3 className="h-6 w-6 text-orange-600" />
                    <CardTitle>Analytics & CRM</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li>• Lead tracking</li>
                    <li>• Conversion metrics</li>
                    <li>• Google Sheets integration</li>
                    <li>• Performance dashboard</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Globe className="h-6 w-6 text-blue-600" />
                    <CardTitle>Multi-Platform</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li>• Web-based interface</li>
                    <li>• Mobile responsive</li>
                    <li>• API integrations</li>
                    <li>• Cloud deployment</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Course Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BookOpen className="h-6 w-6" />
                  <span>Featured Courses</span>
                </CardTitle>
                <CardDescription>AI agent can sell these courses automatically</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="border rounded-lg p-4">
                    <h3 className="font-semibold">Full Stack Development</h3>
                    <p className="text-sm text-gray-600 mt-1">Complete web development bootcamp</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-lg font-bold text-green-600">₹29,999</span>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm">4.8</span>
                      </div>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h3 className="font-semibold">Data Science & AI</h3>
                    <p className="text-sm text-gray-600 mt-1">Machine learning and analytics</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-lg font-bold text-green-600">₹39,999</span>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm">4.9</span>
                      </div>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h3 className="font-semibold">Digital Marketing</h3>
                    <p className="text-sm text-gray-600 mt-1">Social media and growth hacking</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-lg font-bold text-green-600">₹19,999</span>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm">4.7</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="chatbot">
            <ChatBot />
          </TabsContent>

          <TabsContent value="social">
            <SocialMediaDashboard />
          </TabsContent>

          <TabsContent value="campus">
            <CampusOutreach />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
