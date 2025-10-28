"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Shirt, MessageSquare, LogOut, User, Package, CreditCard } from "lucide-react"

export default function StudentDashboard() {
  const [studentData] = useState({
    name: "Cadet John Smith",
    registrationNumber: "AIT2024001",
    hostel: "Hostel A",
    room: "201",
  })

  const [laundrySchedule] = useState({
    nextVisit: "2024-01-15",
    nextVisitTime: "10:00 AM",
    hostel: "Hostel A",
  })

  const [lastLaundry] = useState({
    date: "2024-01-08",
    clothesCount: 12,
    status: "Completed",
  })

  const handleRaiseQuery = () => {
    window.location.href = "/student/query"
  }

  const handleLogout = () => {
    window.location.href = "/"
  }

  const handleSpecialLaundry = () => {
    window.location.href = "/student/special-laundry"
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Shirt className="w-4 h-4 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-serif font-bold text-foreground">AIT Laundry System</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-foreground">{studentData.name}</span>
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
        <div className="space-y-6">
          {/* Welcome Section */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-6 border border-border">
            <h2 className="text-2xl font-serif font-bold text-foreground mb-2">Welcome back, {studentData.name}!</h2>
            <p className="text-muted-foreground">
              Registration: {studentData.registrationNumber} | {studentData.hostel} - Room {studentData.room}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Next Laundry Schedule */}
            <Card className="border-border shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Calendar className="w-5 h-5 text-primary" />
                  Next Laundry Visit
                </CardTitle>
                <CardDescription>Upcoming laundry collection schedule</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Date:</span>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {new Date(laundrySchedule.nextVisit).toLocaleDateString()}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Time:</span>
                  <div className="flex items-center gap-1 text-sm font-medium">
                    <Clock className="w-3 h-3" />
                    {laundrySchedule.nextVisitTime}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Location:</span>
                  <span className="text-sm font-medium">{laundrySchedule.hostel}</span>
                </div>
              </CardContent>
            </Card>

            {/* Last Laundry Details */}
            <Card className="border-border shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Shirt className="w-5 h-5 text-accent" />
                  Last Laundry
                </CardTitle>
                <CardDescription>Your previous laundry details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Date:</span>
                  <span className="text-sm font-medium">{new Date(lastLaundry.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Clothes Count:</span>
                  <Badge variant="outline" className="border-accent text-accent">
                    {lastLaundry.clothesCount} items
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Status:</span>
                  <Badge className="bg-green-100 text-green-800 border-green-200">{lastLaundry.status}</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-border shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MessageSquare className="w-5 h-5 text-secondary" />
                  Need Help?
                </CardTitle>
                <CardDescription>Contact laundry administration</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={handleRaiseQuery}
                  className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Raise a Query
                </Button>
              </CardContent>
            </Card>

            {/* Special Laundry */}
            <Card className="border-border shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Package className="w-5 h-5 text-accent" />
                  Special Laundry
                </CardTitle>
                <CardDescription>Blankets, jackets & thick items</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={handleSpecialLaundry}
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  Submit Special Items
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card className="border-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-serif">Recent Activity</CardTitle>
              <CardDescription>Your laundry history and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div>
                      <p className="text-sm font-medium">Laundry Completed</p>
                      <p className="text-xs text-muted-foreground">12 items returned on Jan 8, 2024</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800 border-green-200">Completed</Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div>
                      <p className="text-sm font-medium">Laundry Collected</p>
                      <p className="text-xs text-muted-foreground">12 items collected on Jan 5, 2024</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-blue-200 text-blue-800">
                    Processed
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
