"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Instagram, MessageCircle, Send, Calendar, Settings, Play, Pause } from "lucide-react"

const SOCIAL_PLATFORMS = [
  {
    name: "WhatsApp Business",
    icon: MessageCircle,
    status: "active",
    leads: 156,
    conversions: 47,
    color: "bg-green-500",
  },
  {
    name: "Instagram",
    icon: Instagram,
    status: "active",
    leads: 89,
    conversions: 23,
    color: "bg-pink-500",
  },
  {
    name: "Facebook Messenger",
    icon: Send,
    status: "active",
    leads: 67,
    conversions: 19,
    color: "bg-blue-500",
  },
  {
    name: "Telegram",
    icon: Send,
    status: "paused",
    leads: 34,
    conversions: 8,
    color: "bg-sky-500",
  },
]

const AUTOMATED_POSTS = [
  {
    id: 1,
    platform: "Instagram",
    content:
      "🚀 Ready to become a Full Stack Developer? Our comprehensive course covers React, Node.js, and more! Limited seats available. DM for details! #FullStack #WebDev #TechCareers",
    scheduledTime: "2024-01-22 10:00 AM",
    status: "scheduled",
    engagement: { likes: 245, comments: 18, shares: 12 },
  },
  {
    id: 2,
    platform: "WhatsApp",
    content:
      "🎯 Special offer for Data Science course! Learn Python, ML, and AI from industry experts. Early bird discount ends soon. Reply 'INFO' for details.",
    scheduledTime: "2024-01-22 2:00 PM",
    status: "sent",
    engagement: { views: 1200, replies: 89, clicks: 156 },
  },
  {
    id: 3,
    platform: "Facebook",
    content:
      "📱 Master Digital Marketing in 4 months! SEO, Social Media, Analytics & more. Join 500+ successful graduates. Comment 'LEARN' to get started!",
    scheduledTime: "2024-01-22 6:00 PM",
    status: "scheduled",
    engagement: { likes: 0, comments: 0, shares: 0 },
  },
]

export default function SocialMediaDashboard() {
  const [selectedPlatform, setSelectedPlatform] = useState("whatsapp")

  return (
    <div className="space-y-6">
      {/* Platform Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {SOCIAL_PLATFORMS.map((platform) => {
          const Icon = platform.icon
          return (
            <Card key={platform.name}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Icon className="h-6 w-6" />
                  <Badge variant={platform.status === "active" ? "default" : "secondary"}>{platform.status}</Badge>
                </div>
                <CardTitle className="text-lg">{platform.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Leads</span>
                    <span className="font-semibold">{platform.leads}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Conversions</span>
                    <span className="font-semibold text-green-600">{platform.conversions}</span>
                  </div>
                  <Progress value={(platform.conversions / platform.leads) * 100} className="h-2" />
                  <p className="text-xs text-gray-500">
                    {Math.round((platform.conversions / platform.leads) * 100)}% conversion rate
                  </p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Tabs defaultValue="automation" className="space-y-4">
        <TabsList>
          <TabsTrigger value="automation">Automation</TabsTrigger>
          <TabsTrigger value="posts">Scheduled Posts</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="automation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Automation Rules</CardTitle>
              <CardDescription>Configure automated responses and campaigns</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">Welcome Message</h3>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Automatically greet new followers and provide course information
                  </p>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Settings className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline">
                      <Pause className="h-4 w-4 mr-1" />
                      Pause
                    </Button>
                  </div>
                </div>

                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">Lead Qualification</h3>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Ask qualifying questions and route to appropriate course</p>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Settings className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline">
                      <Pause className="h-4 w-4 mr-1" />
                      Pause
                    </Button>
                  </div>
                </div>

                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">Follow-up Sequence</h3>
                    <Badge variant="secondary">Paused</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Send follow-up messages to interested prospects</p>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Settings className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline">
                      <Play className="h-4 w-4 mr-1" />
                      Activate
                    </Button>
                  </div>
                </div>

                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">Upsell Campaign</h3>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Offer additional courses to enrolled students</p>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Settings className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline">
                      <Pause className="h-4 w-4 mr-1" />
                      Pause
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="posts" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Scheduled Posts</CardTitle>
                  <CardDescription>Automated content across all platforms</CardDescription>
                </div>
                <Button>
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule New
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {AUTOMATED_POSTS.map((post) => (
                  <div key={post.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">{post.platform}</Badge>
                        <Badge variant={post.status === "sent" ? "default" : "secondary"}>{post.status}</Badge>
                      </div>
                      <span className="text-sm text-gray-500">{post.scheduledTime}</span>
                    </div>

                    <p className="text-sm mb-3">{post.content}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex space-x-4 text-sm text-gray-600">
                        {post.platform === "WhatsApp" ? (
                          <>
                            <span>👁️ {post.engagement.views}</span>
                            <span>💬 {post.engagement.replies}</span>
                            <span>🔗 {post.engagement.clicks}</span>
                          </>
                        ) : (
                          <>
                            <span>❤️ {post.engagement.likes}</span>
                            <span>💬 {post.engagement.comments}</span>
                            <span>🔄 {post.engagement.shares}</span>
                          </>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          Edit
                        </Button>
                        {post.status === "scheduled" && (
                          <Button size="sm" variant="outline">
                            Cancel
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Reach</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12,847</div>
                <p className="text-xs text-green-600">+23% from last week</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Engagement Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8.4%</div>
                <p className="text-xs text-green-600">+1.2% from last week</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Leads Generated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">346</div>
                <p className="text-xs text-green-600">+18% from last week</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">28%</div>
                <p className="text-xs text-red-600">-2% from last week</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Platform Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {SOCIAL_PLATFORMS.map((platform) => {
                  const conversionRate = (platform.conversions / platform.leads) * 100
                  return (
                    <div key={platform.name} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <platform.icon className="h-5 w-5" />
                        <span className="font-medium">{platform.name}</span>
                      </div>
                      <div className="flex items-center space-x-6 text-sm">
                        <div className="text-center">
                          <div className="font-semibold">{platform.leads}</div>
                          <div className="text-gray-500">Leads</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold">{platform.conversions}</div>
                          <div className="text-gray-500">Conversions</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold">{conversionRate.toFixed(1)}%</div>
                          <div className="text-gray-500">Rate</div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Platform Connections</CardTitle>
              <CardDescription>Manage your social media integrations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {SOCIAL_PLATFORMS.map((platform) => (
                <div key={platform.name} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <platform.icon className="h-5 w-5" />
                    <div>
                      <div className="font-medium">{platform.name}</div>
                      <div className="text-sm text-gray-500">
                        {platform.status === "active" ? "Connected" : "Disconnected"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={platform.status === "active" ? "default" : "secondary"}>{platform.status}</Badge>
                    <Button size="sm" variant="outline">
                      {platform.status === "active" ? "Configure" : "Connect"}
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
