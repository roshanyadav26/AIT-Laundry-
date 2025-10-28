"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Plus, Calendar, Clock, Building, Save } from "lucide-react"

export default function ScheduleManagementPage() {
  const [schedules, setSchedules] = useState([
    {
      id: 1,
      hostel: "Hostel A",
      date: "2024-01-16",
      time: "10:00",
      studentsCount: 45,
      status: "scheduled",
    },
    {
      id: 2,
      hostel: "Hostel B",
      date: "2024-01-16",
      time: "14:00",
      studentsCount: 38,
      status: "scheduled",
    },
    {
      id: 3,
      hostel: "Hostel C",
      date: "2024-01-17",
      time: "09:00",
      studentsCount: 52,
      status: "scheduled",
    },
  ])

  const [newSchedule, setNewSchedule] = useState({
    hostel: "",
    date: "",
    time: "",
    notes: "",
  })

  const [showAddForm, setShowAddForm] = useState(false)

  const hostels = ["Hostel A", "Hostel B", "Hostel C", "Hostel D", "Hostel E"]

  const handleBack = () => {
    window.location.href = "/admin/dashboard"
  }

  const handleAddSchedule = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Adding new schedule:", newSchedule)

    const newId = Math.max(...schedules.map((s) => s.id)) + 1
    const schedule = {
      id: newId,
      hostel: newSchedule.hostel,
      date: newSchedule.date,
      time: newSchedule.time,
      studentsCount: Math.floor(Math.random() * 50) + 20, // Mock student count
      status: "scheduled",
    }

    setSchedules([...schedules, schedule])
    setNewSchedule({ hostel: "", date: "", time: "", notes: "" })
    setShowAddForm(false)
    alert("Schedule added successfully!")
  }

  const handleDeleteSchedule = (id: number) => {
    if (confirm("Are you sure you want to delete this schedule?")) {
      setSchedules(schedules.filter((s) => s.id !== id))
    }
  }

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(":")
    const hour = Number.parseInt(hours)
    const ampm = hour >= 12 ? "PM" : "AM"
    const displayHour = hour % 12 || 12
    return `${displayHour}:${minutes} ${ampm}`
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={handleBack} className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Button>
              <h1 className="text-xl font-serif font-bold text-foreground">Schedule Management</h1>
            </div>
            <Button
              onClick={() => setShowAddForm(true)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Schedule
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Add Schedule Form */}
          {showAddForm && (
            <Card className="border-border shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="w-5 h-5 text-primary" />
                  Add New Schedule
                </CardTitle>
                <CardDescription>Schedule a new laundry collection visit for a hostel</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddSchedule} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="hostel">Hostel</Label>
                      <Select
                        value={newSchedule.hostel}
                        onValueChange={(value) =>
                          setNewSchedule({
                            ...newSchedule,
                            hostel: value,
                          })
                        }
                        required
                      >
                        <SelectTrigger className="bg-input border-border">
                          <SelectValue placeholder="Select hostel" />
                        </SelectTrigger>
                        <SelectContent>
                          {hostels.map((hostel) => (
                            <SelectItem key={hostel} value={hostel}>
                              {hostel}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={newSchedule.date}
                        onChange={(e) =>
                          setNewSchedule({
                            ...newSchedule,
                            date: e.target.value,
                          })
                        }
                        required
                        className="bg-input border-border"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="time">Time</Label>
                      <Input
                        id="time"
                        type="time"
                        value={newSchedule.time}
                        onChange={(e) =>
                          setNewSchedule({
                            ...newSchedule,
                            time: e.target.value,
                          })
                        }
                        required
                        className="bg-input border-border"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button type="button" variant="outline" onClick={() => setShowAddForm(false)} className="flex-1">
                      Cancel
                    </Button>
                    <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
                      <Save className="w-4 h-4 mr-2" />
                      Add Schedule
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Current Schedules */}
          <Card className="border-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-serif">Current Schedules</CardTitle>
              <CardDescription>Manage existing hostel visit schedules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {schedules.map((schedule) => (
                  <div
                    key={schedule.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Building className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground">{schedule.hostel}</h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(schedule.date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatTime(schedule.time)}
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">{schedule.studentsCount} students registered</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className="bg-green-100 text-green-800 border-green-200">{schedule.status}</Badge>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteSchedule(schedule.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
