"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { QrCode, Users, MessageCircle, Download, Share, MapPin, Calendar, Zap } from "lucide-react"

const CAMPUS_CAMPAIGNS = [
  {
    id: 1,
    name: "IIT Delhi Tech Fest",
    location: "IIT Delhi",
    date: "2024-01-25",
    status: "active",
    qrScans: 156,
    signups: 47,
    conversions: 12,
  },
  {
    id: 2,
    name: "NIT Placement Drive",
    location: "NIT Trichy",
    date: "2024-01-28",
    status: "scheduled",
    qrScans: 0,
    signups: 0,
    conversions: 0,
  },
  {
    id: 3,
    name: "BITS Career Fair",
    location: "BITS Pilani",
    date: "2024-01-30",
    status: "scheduled",
    qrScans: 0,
    signups: 0,
    conversions: 0,
  },
]

const WHATSAPP_GROUPS = [
  {
    name: "IIT Delhi - Tech Students",
    members: 247,
    active: 89,
    conversions: 23,
    status: "active",
  },
  {
    name: "NIT Trichy - Final Year",
    members: 189,
    active: 67,
    conversions: 18,
    status: "active",
  },
  {
    name: "BITS Pilani - CS Branch",
    members: 156,
    active: 45,
    conversions: 12,
    status: "active",
  },
]

export default function CampusOutreach() {
  const [selectedCampaign, setSelectedCampaign] = useState(CAMPUS_CAMPAIGNS[0])
  const [qrCodeData, setQrCodeData] = useState("https://coursebot.ai/signup?ref=iit-delhi-2024")

  return (
    <div className="space-y-6">
      {/* Campaign Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CAMPUS_CAMPAIGNS.map((campaign) => (
          <Card
            key={campaign.id}
            className={`cursor-pointer transition-all ${
              selectedCampaign.id === campaign.id ? "ring-2 ring-indigo-500" : ""
            }`}
            onClick={() => setSelectedCampaign(campaign)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <MapPin className="h-5 w-5 text-gray-500" />
                <Badge variant={campaign.status === "active" ? "default" : "secondary"}>{campaign.status}</Badge>
              </div>
              <CardTitle className="text-lg">{campaign.name}</CardTitle>
              <CardDescription>
                {campaign.location} • {campaign.date}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="text-lg font-bold">{campaign.qrScans}</div>
                  <div className="text-xs text-gray-500">QR Scans</div>
                </div>
                <div>
                  <div className="text-lg font-bold">{campaign.signups}</div>
                  <div className="text-xs text-gray-500">Sign-ups</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-green-600">{campaign.conversions}</div>
                  <div className="text-xs text-gray-500">Enrolled</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* QR Code Generator */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <QrCode className="h-5 w-5" />
              <span>QR Code Generator</span>
            </CardTitle>
            <CardDescription>Generate QR codes for campus promotions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Campaign URL</label>
              <Input
                value={qrCodeData}
                onChange={(e) => setQrCodeData(e.target.value)}
                placeholder="https://coursebot.ai/signup?ref=..."
              />
            </div>

            {/* QR Code Display */}
            <div className="flex justify-center p-6 bg-gray-50 rounded-lg">
              <div className="w-48 h-48 bg-white border-2 border-gray-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <QrCode className="h-16 w-16 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm text-gray-500">QR Code Preview</p>
                  <p className="text-xs text-gray-400">Scan to join course</p>
                </div>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button className="flex-1">
                <Download className="h-4 w-4 mr-2" />
                Download PNG
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                <Share className="h-4 w-4 mr-2" />
                Share Link
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* WhatsApp Groups */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageCircle className="h-5 w-5" />
              <span>WhatsApp Groups</span>
            </CardTitle>
            <CardDescription>Manage student WhatsApp groups</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {WHATSAPP_GROUPS.map((group, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold">{group.name}</h3>
                    <Badge className="bg-green-100 text-green-800">{group.status}</Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="text-center">
                      <div className="font-semibold">{group.members}</div>
                      <div className="text-gray-500">Members</div>
                    </div>
                    <div className="text-center">
                      <div className="font-semibold">{group.active}</div>
                      <div className="text-gray-500">Active</div>
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-green-600">{group.conversions}</div>
                      <div className="text-gray-500">Enrolled</div>
                    </div>
                  </div>

                  <div className="flex space-x-2 mt-3">
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      <MessageCircle className="h-4 w-4 mr-1" />
                      Broadcast
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      <Users className="h-4 w-4 mr-1" />
                      Manage
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Campaign Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Poster Generator */}
        <Card>
          <CardHeader>
            <CardTitle>Digital Poster Generator</CardTitle>
            <CardDescription>Create promotional materials for campus events</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Event Title</label>
              <Input placeholder="Free Tech Workshop - Full Stack Development" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Event Details</label>
              <Textarea
                placeholder="Join us for an exclusive workshop on Full Stack Development. Learn React, Node.js, and get hands-on experience building real projects."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Date & Time</label>
                <Input type="datetime-local" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Venue</label>
                <Input placeholder="Auditorium Hall A" />
              </div>
            </div>

            <Button className="w-full">
              <Download className="h-4 w-4 mr-2" />
              Generate Poster
            </Button>
          </CardContent>
        </Card>

        {/* Follow-up Automation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="h-5 w-5" />
              <span>Follow-up Automation</span>
            </CardTitle>
            <CardDescription>Automated sequences for interested students</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-medium">Welcome Message</div>
                  <div className="text-sm text-gray-500">Sent immediately after QR scan</div>
                </div>
                <Badge className="bg-green-100 text-green-800">Active</Badge>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-medium">Course Information</div>
                  <div className="text-sm text-gray-500">Sent 1 hour after signup</div>
                </div>
                <Badge className="bg-green-100 text-green-800">Active</Badge>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-medium">Limited Time Offer</div>
                  <div className="text-sm text-gray-500">Sent 24 hours after signup</div>
                </div>
                <Badge className="bg-green-100 text-green-800">Active</Badge>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-medium">Final Reminder</div>
                  <div className="text-sm text-gray-500">Sent 3 days after signup</div>
                </div>
                <Badge variant="secondary">Paused</Badge>
              </div>
            </div>

            <Button variant="outline" className="w-full bg-transparent">
              <Calendar className="h-4 w-4 mr-2" />
              Configure Sequences
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Performance Analytics */}
      <Card>
        <CardHeader>
          <CardTitle>Campus Outreach Analytics</CardTitle>
          <CardDescription>Track performance across all campus campaigns</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold">8</div>
              <div className="text-sm text-gray-500">Active Campaigns</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold">1,247</div>
              <div className="text-sm text-gray-500">QR Code Scans</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold">389</div>
              <div className="text-sm text-gray-500">Student Sign-ups</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-green-600">97</div>
              <div className="text-sm text-gray-500">Course Enrollments</div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold">Top Performing Colleges</h3>
            {[
              { name: "IIT Delhi", scans: 156, conversions: 12, rate: "7.7%" },
              { name: "NIT Trichy", scans: 134, conversions: 18, rate: "13.4%" },
              { name: "BITS Pilani", scans: 98, conversions: 8, rate: "8.2%" },
            ].map((college, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="font-medium">{college.name}</div>
                <div className="flex items-center space-x-6 text-sm">
                  <div className="text-center">
                    <div className="font-semibold">{college.scans}</div>
                    <div className="text-gray-500">Scans</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold">{college.conversions}</div>
                    <div className="text-gray-500">Enrolled</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-green-600">{college.rate}</div>
                    <div className="text-gray-500">Rate</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
