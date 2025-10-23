"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import DashboardLayout from "@/components/Dashboard/DashboardLayout"
import { AlertTriangle, Car, Camera, TrendingUp, ArrowUpRight } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts"

// Mock data for charts
const weeklyData = [
  { name: "Mon", violations: 4, vehicles: 120 },
  { name: "Tue", violations: 7, vehicles: 132 },
  { name: "Wed", violations: 5, vehicles: 99 },
  { name: "Thu", violations: 8, vehicles: 142 },
  { name: "Fri", violations: 12, vehicles: 189 },
  { name: "Sat", violations: 3, vehicles: 67 },
  { name: "Sun", violations: 2, vehicles: 42 },
]

const violationTypes = [
  { name: "No Helmet", value: 35 },
  { name: "Wrong Direction", value: 25 },
  { name: "Red Light", value: 20 },
  { name: "Speeding", value: 15 },
  { name: "Other", value: 5 },
]

const COLORS = ["#8b5cf6", "#a78bfa", "#c4b5fd", "#ddd6fe", "#ede9fe"]

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="grid gap-6 w-full max-w-full">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard Overview</h2>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 w-full">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between space-x-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Violations</p>
                  <p className="text-3xl font-bold">247</p>
                  <div className="flex items-center pt-1 text-sm text-red-600">
                    <ArrowUpRight className="mr-1 h-4 w-4" />
                    <span>+12% from last week</span>
                  </div>
                </div>
                <div className="rounded-full bg-purple-100 p-3">
                  <AlertTriangle className="h-8 w-8 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between space-x-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Vehicles Monitored</p>
                  <p className="text-3xl font-bold">1,432</p>
                  <div className="flex items-center pt-1 text-sm text-green-600">
                    <ArrowUpRight className="mr-1 h-4 w-4" />
                    <span>+8% from last week</span>
                  </div>
                </div>
                <div className="rounded-full bg-purple-100 p-3">
                  <Car className="h-8 w-8 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between space-x-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Cameras</p>
                  <p className="text-3xl font-bold">8</p>
                  <div className="flex items-center pt-1 text-sm text-gray-600">
                    <span>All systems operational</span>
                  </div>
                </div>
                <div className="rounded-full bg-purple-100 p-3">
                  <Camera className="h-8 w-8 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between space-x-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Notification Rate</p>
                  <p className="text-3xl font-bold">98%</p>
                  <div className="flex items-center pt-1 text-sm text-green-600">
                    <ArrowUpRight className="mr-1 h-4 w-4" />
                    <span>+2% from last week</span>
                  </div>
                </div>
                <div className="rounded-full bg-purple-100 p-3">
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <Tabs defaultValue="weekly" className="space-y-4 w-full">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="weekly">Weekly</TabsTrigger>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="yearly">Yearly</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="weekly" className="space-y-4">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-7">
              <Card className="col-span-4">
                <CardHeader>
                  <CardTitle>Weekly Violations</CardTitle>
                </CardHeader>
                <CardContent className="pl-2">
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={weeklyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="violations" stroke="#8b5cf6" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="col-span-3">
                <CardHeader>
                  <CardTitle>Violation Types</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={violationTypes}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {violationTypes.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Traffic Volume vs. Violations</CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis yAxisId="left" orientation="left" stroke="#8b5cf6" />
                    <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" />
                    <Tooltip />
                    <Bar yAxisId="left" dataKey="violations" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="right" dataKey="vehicles" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="monthly" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Monthly data will appear here</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  Monthly analytics are being processed
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="yearly" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Yearly data will appear here</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  Yearly analytics are being processed
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

