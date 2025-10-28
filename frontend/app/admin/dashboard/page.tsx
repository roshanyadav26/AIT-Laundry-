"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Calendar,
  Users,
  MessageSquare,
  Settings,
  LogOut,
  Shield,
  Building,
  AlertCircle,
  CheckCircle,
  Plus,
  Package,
  CreditCard,
} from "lucide-react"

export default function AdminDashboard() {
  const [adminData] = useState({
    name: "Admin User",
    email: "admin@ait.edu.in",
  })

  const [stats] = useState({
    totalStudents: 1247,
    activeQueries: 8,
    scheduledVisits: 12,
    completedToday: 156,
    specialRequests: 5,
  })

  const [recentQueries] = useState([
    {
      id: 1,
      student: "Cadet John Smith",
      registration: "AIT2024001",
      subject: "Missing Items",
      priority: "high",
      date: "2024-01-15",
      status: "pending",
    },
    {
      id: 2,
      student: "Cadet Sarah Johnson",
      registration: "AIT2024002",
      subject: "Schedule Inquiry",
      priority: "medium",
      date: "2024-01-14",
      status: "resolved",
    },
    {
      id: 3,
      student: "Cadet Mike Wilson",
      registration: "AIT2024003",
      subject: "Damaged Clothes",
      priority: "high",
      date: "2024-01-14",
      status: "pending",
    },
  ])

  const [specialRequests] = useState([
    {
      id: 1,
      student: "Cadet John Smith",
      registration: "AIT2024001",
      items: [
        { name: "Blanket", quantity: 2, price: 50 },
        { name: "Jacket", quantity: 1, price: 40 },
      ],
      totalAmount: 140,
      paymentStatus: "completed",
      status: "pending_collection",
      date: "2024-01-15",
      instructions: "Handle with extra care",
    },
    {
      id: 2,
      student: "Cadet Sarah Johnson",
      registration: "AIT2024002",
      items: [
        { name: "Comforter", quantity: 1, price: 60 },
        { name: "Sweater", quantity: 2, price: 30 },
      ],
      totalAmount: 120,
      paymentStatus: "completed",
      status: "in_progress",
      date: "2024-01-14",
      instructions: "",
    },
    {
      id: 3,
      student: "Cadet Mike Wilson",
      registration: "AIT2024003",
      items: [{ name: "Thick Bedsheet", quantity: 3, price: 25 }],
      totalAmount: 75,
      paymentStatus: "completed",
      status: "completed",
      date: "2024-01-13",
      instructions: "Stain on corner needs attention",
    },
  ])

  const [upcomingSchedule] = useState([
    {
      hostel: "Hostel A",
      date: "2024-01-16",
      time: "10:00 AM",
      studentsCount: 45,
      status: "scheduled",
    },
    {
      hostel: "Hostel B",
      date: "2024-01-16",
      time: "2:00 PM",
      studentsCount: 38,
      status: "scheduled",
    },
    {
      hostel: "Hostel C",
      date: "2024-01-17",
      time: "9:00 AM",
      studentsCount: 52,
      status: "scheduled",
    },
  ])

  const handleLogout = () => {
    window.location.href = "/"
  }

  const handleManageSchedule = () => {
    window.location.href = "/admin/schedule"
  }

  const handleViewQueries = () => {
    window.location.href = "/admin/queries"
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved":
      case "completed":
        return "bg-green-100 text-green-800 border-green-200"
      case "pending":
      case "pending_collection":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "in_progress":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const updateSpecialRequestStatus = (id: number, newStatus: string) => {
    // In a real app, this would make an API call
    console.log(`Updating request ${id} to status: ${newStatus}`)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Shield className="w-4 h-4 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-serif font-bold text-foreground">AIT Laundry Admin</h1>
                <p className="text-xs text-muted-foreground">Management Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{adminData.name}</p>
                <p className="text-xs text-muted-foreground">{adminData.email}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="flex items-center gap-2 bg-transparent"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="border-border shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                    <p className="text-2xl font-bold text-foreground">{stats.totalStudents}</p>
                  </div>
                  <Users className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Queries</p>
                    <p className="text-2xl font-bold text-foreground">{stats.activeQueries}</p>
                  </div>
                  <MessageSquare className="w-8 h-8 text-secondary" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Scheduled Visits</p>
                    <p className="text-2xl font-bold text-foreground">{stats.scheduledVisits}</p>
                  </div>
                  <Calendar className="w-8 h-8 text-accent" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Special Requests</p>
                    <p className="text-2xl font-bold text-foreground">{stats.specialRequests}</p>
                  </div>
                  <Package className="w-8 h-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Completed Today</p>
                    <p className="text-2xl font-bold text-foreground">{stats.completedToday}</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Dashboard Tabs */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="schedule">Schedule Management</TabsTrigger>
              <TabsTrigger value="queries">Student Queries</TabsTrigger>
              <TabsTrigger value="special">Special Laundry</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Upcoming Schedule */}
                <Card className="border-border shadow-sm">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-lg font-serif">Upcoming Schedule</CardTitle>
                      <CardDescription>Next hostel visits</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleManageSchedule}>
                      <Settings className="w-4 h-4 mr-2" />
                      Manage
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {upcomingSchedule.slice(0, 3).map((schedule, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="flex items-center gap-3">
                          <Building className="w-4 h-4 text-primary" />
                          <div>
                            <p className="text-sm font-medium">{schedule.hostel}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(schedule.date).toLocaleDateString()} at {schedule.time}
                            </p>
                          </div>
                        </div>
                        <Badge variant="outline" className="border-primary text-primary">
                          {schedule.studentsCount} students
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Recent Queries */}
                <Card className="border-border shadow-sm">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-lg font-serif">Recent Queries</CardTitle>
                      <CardDescription>Latest student inquiries</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleViewQueries}>
                      <MessageSquare className="w-4 h-4 mr-2" />
                      View All
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentQueries.slice(0, 3).map((query) => (
                      <div key={query.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="flex items-center gap-3">
                          <AlertCircle className="w-4 h-4 text-secondary" />
                          <div>
                            <p className="text-sm font-medium">{query.subject}</p>
                            <p className="text-xs text-muted-foreground">
                              {query.student} - {query.registration}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Badge className={getPriorityColor(query.priority)}>{query.priority}</Badge>
                          <Badge className={getStatusColor(query.status)}>{query.status}</Badge>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Schedule Management Tab */}
            <TabsContent value="schedule" className="space-y-6">
              <Card className="border-border shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-serif">Schedule Management</CardTitle>
                    <CardDescription>Manage hostel visit schedules</CardDescription>
                  </div>
                  <Button
                    onClick={handleManageSchedule}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Schedule
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingSchedule.map((schedule, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 border border-border rounded-lg"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Building className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-medium text-foreground">{schedule.hostel}</h3>
                            <p className="text-sm text-muted-foreground">
                              {new Date(schedule.date).toLocaleDateString()} at {schedule.time}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {schedule.studentsCount} students registered
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                          <Button variant="outline" size="sm">
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Queries Tab */}
            <TabsContent value="queries" className="space-y-6">
              <Card className="border-border shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl font-serif">Student Queries</CardTitle>
                  <CardDescription>Manage and respond to student inquiries</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentQueries.map((query) => (
                      <div
                        key={query.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                            <MessageSquare className="w-6 h-6 text-secondary" />
                          </div>
                          <div>
                            <h3 className="font-medium text-foreground">{query.subject}</h3>
                            <p className="text-sm text-muted-foreground">
                              {query.student} ({query.registration})
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Submitted on {new Date(query.date).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge className={getPriorityColor(query.priority)}>{query.priority}</Badge>
                          <Badge className={getStatusColor(query.status)}>{query.status}</Badge>
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Special Laundry Tab */}
            <TabsContent value="special" className="space-y-6">
              <Card className="border-border shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl font-serif flex items-center gap-2">
                    <Package className="w-5 h-5 text-purple-500" />
                    Special Laundry Requests
                  </CardTitle>
                  <CardDescription>Manage thick/woolen items with UPI payments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {specialRequests.map((request) => (
                      <div key={request.id} className="border border-border rounded-lg p-4 space-y-4">
                        <div className="flex items-start justify-between">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <h3 className="font-medium text-foreground">{request.student}</h3>
                              <Badge variant="outline">{request.registration}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              Submitted on {new Date(request.date).toLocaleDateString()}
                            </p>
                            {request.instructions && (
                              <p className="text-sm text-muted-foreground italic">
                                Instructions: {request.instructions}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-green-100 text-green-800 border-green-200 flex items-center gap-1">
                              <CreditCard className="w-3 h-3" />₹{request.totalAmount}
                            </Badge>
                            <Badge className={getStatusColor(request.status)}>{request.status.replace("_", " ")}</Badge>
                          </div>
                        </div>

                        <div className="bg-muted rounded-lg p-3">
                          <h4 className="text-sm font-medium mb-2">Items:</h4>
                          <div className="space-y-1">
                            {request.items.map((item, index) => (
                              <div key={index} className="flex justify-between text-sm">
                                <span>
                                  {item.name} × {item.quantity}
                                </span>
                                <span>₹{item.price * item.quantity}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex gap-2">
                          {request.status === "pending_collection" && (
                            <Button
                              size="sm"
                              onClick={() => updateSpecialRequestStatus(request.id, "in_progress")}
                              className="bg-blue-600 hover:bg-blue-700"
                            >
                              Mark as Collected
                            </Button>
                          )}
                          {request.status === "in_progress" && (
                            <Button
                              size="sm"
                              onClick={() => updateSpecialRequestStatus(request.id, "completed")}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              Mark as Completed
                            </Button>
                          )}
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
