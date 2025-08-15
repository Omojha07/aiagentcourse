"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Users, MessageCircle, Target, DollarSign, BarChart3, PieChart } from "lucide-react"

const PERFORMANCE_METRICS = [
  {
    title: "Total Conversations",
    value: "2,847",
    change: "+23%",
    trend: "up",
    icon: MessageCircle,
    color: "text-blue-600",
  },
  {
    title: "Qualified Leads",
    value: "892",
    change: "+18%",
    trend: "up",
    icon: Users,
    color: "text-green-600",
  },
  {
    title: "Course Enrollments",
    value: "247",
    change: "+31%",
    trend: "up",
    icon: Target,
    color: "text-purple-600",
  },
  {
    title: "Revenue Generated",
    value: "₹73,41,753",
    change: "+28%",
    trend: "up",
    icon: DollarSign,
    color: "text-orange-600",
  },
]

const CONVERSION_FUNNEL = [
  { stage: "Awareness", count: 12847, percentage: 100 },
  { stage: "Interest", count: 3892, percentage: 30.3 },
  { stage: "Consideration", count: 1247, percentage: 9.7 },
  { stage: "Intent", count: 589, percentage: 4.6 },
  { stage: "Purchase", count: 247, percentage: 1.9 },
]

const PLATFORM_PERFORMANCE = [
  { platform: "WhatsApp", leads: 456, conversions: 127, rate: 27.9, color: "bg-green-500" },
  { platform: "Instagram", leads: 234, conversions: 67, rate: 28.6, color: "bg-pink-500" },
  { platform: "Facebook", leads: 189, conversions: 43, rate: 22.8, color: "bg-blue-500" },
  { platform: "Telegram", leads: 123, conversions: 28, rate: 22.8, color: "bg-sky-500" },
]

export default function Analytics() {
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {PERFORMANCE_METRICS.map((metric, index) => {
          const Icon = metric.icon
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                <Icon className={`h-4 w-4 ${metric.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {metric.change} from last month
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conversion Funnel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Sales Funnel</span>
            </CardTitle>
            <CardDescription>Track user journey from awareness to purchase</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {CONVERSION_FUNNEL.map((stage, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{stage.stage}</span>
                  <span>
                    {stage.count.toLocaleString()} ({stage.percentage}%)
                  </span>
                </div>
                <Progress value={stage.percentage} className="h-2" />
              </div>
            ))}
            <div className="mt-4 p-3 bg-green-50 rounded-lg">
              <div className="text-sm font-medium text-green-800">Overall Conversion Rate</div>
              <div className="text-lg font-bold text-green-600">1.9%</div>
              <div className="text-xs text-green-600">Above industry average (1.2%)</div>
            </div>
          </CardContent>
        </Card>

        {/* Platform Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <PieChart className="h-5 w-5" />
              <span>Platform Performance</span>
            </CardTitle>
            <CardDescription>Conversion rates across different platforms</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {PLATFORM_PERFORMANCE.map((platform, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${platform.color}`}></div>
                  <span className="font-medium">{platform.platform}</span>
                </div>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="text-center">
                    <div className="font-semibold">{platform.leads}</div>
                    <div className="text-gray-500">Leads</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold">{platform.conversions}</div>
                    <div className="text-gray-500">Sales</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-green-600">{platform.rate}%</div>
                    <div className="text-gray-500">Rate</div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Response Time</CardTitle>
            <CardDescription>AI agent response performance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">1.2s</div>
              <div className="text-sm text-gray-500">Average Response Time</div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{"< 1 second"}</span>
                <span>67%</span>
              </div>
              <Progress value={67} className="h-2" />
              <div className="flex justify-between text-sm">
                <span>{"1-3 seconds"}</span>
                <span>28%</span>
              </div>
              <Progress value={28} className="h-2" />
              <div className="flex justify-between text-sm">
                <span>{"> 3 seconds"}</span>
                <span>5%</span>
              </div>
              <Progress value={5} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>User Satisfaction</CardTitle>
            <CardDescription>Feedback from conversations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">4.7/5</div>
              <div className="text-sm text-gray-500">Average Rating</div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>5 stars</span>
                <span>72%</span>
              </div>
              <Progress value={72} className="h-2" />
              <div className="flex justify-between text-sm">
                <span>4 stars</span>
                <span>18%</span>
              </div>
              <Progress value={18} className="h-2" />
              <div className="flex justify-between text-sm">
                <span>3 stars</span>
                <span>7%</span>
              </div>
              <Progress value={7} className="h-2" />
              <div className="flex justify-between text-sm">
                <span>1-2 stars</span>
                <span>3%</span>
              </div>
              <Progress value={3} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Peak Hours</CardTitle>
            <CardDescription>When users are most active</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">2-6 PM</div>
              <div className="text-sm text-gray-500">Peak Activity Window</div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Morning (6-12)</span>
                <span>23%</span>
              </div>
              <Progress value={23} className="h-2" />
              <div className="flex justify-between text-sm">
                <span>Afternoon (12-6)</span>
                <span>45%</span>
              </div>
              <Progress value={45} className="h-2" />
              <div className="flex justify-between text-sm">
                <span>Evening (6-10)</span>
                <span>28%</span>
              </div>
              <Progress value={28} className="h-2" />
              <div className="flex justify-between text-sm">
                <span>Night (10-6)</span>
                <span>4%</span>
              </div>
              <Progress value={4} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest conversions and interactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                time: "2 min ago",
                action: "Course enrollment",
                user: "Rahul S.",
                course: "Full Stack Development",
                amount: "₹29,999",
              },
              { time: "5 min ago", action: "Lead qualified", user: "Priya M.", course: "Data Science", amount: "-" },
              {
                time: "8 min ago",
                action: "Course enrollment",
                user: "Amit K.",
                course: "Digital Marketing",
                amount: "₹19,999",
              },
              {
                time: "12 min ago",
                action: "WhatsApp inquiry",
                user: "Sneha R.",
                course: "Full Stack Development",
                amount: "-",
              },
              {
                time: "15 min ago",
                action: "Course enrollment",
                user: "Vikash P.",
                course: "Data Science",
                amount: "₹39,999",
              },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      activity.action.includes("enrollment")
                        ? "bg-green-500"
                        : activity.action.includes("qualified")
                          ? "bg-blue-500"
                          : "bg-gray-400"
                    }`}
                  ></div>
                  <div>
                    <div className="font-medium">{activity.action}</div>
                    <div className="text-sm text-gray-500">
                      {activity.user} • {activity.course}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-green-600">{activity.amount}</div>
                  <div className="text-xs text-gray-500">{activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
