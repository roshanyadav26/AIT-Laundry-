"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Send, MessageSquare } from "lucide-react"

export default function StudentQueryPage() {
  const [queryData, setQueryData] = useState({
    subject: "",
    category: "",
    description: "",
    priority: "medium",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Query submitted:", queryData)
    // TODO: Implement query submission logic
    alert("Query submitted successfully! You will receive a response within 24 hours.")
    window.location.href = "/student/dashboard"
  }

  const handleBack = () => {
    window.location.href = "/student/dashboard"
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Button variant="ghost" onClick={handleBack} className="mr-4 flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Button>
            <h1 className="text-xl font-serif font-bold text-foreground">Raise a Query</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl font-serif">
              <MessageSquare className="w-6 h-6 text-primary" />
              Submit Your Query
            </CardTitle>
            <CardDescription>
              Have a question or concern about the laundry service? Let us know and we'll get back to you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    placeholder="Brief description of your query"
                    value={queryData.subject}
                    onChange={(e) =>
                      setQueryData({
                        ...queryData,
                        subject: e.target.value,
                      })
                    }
                    required
                    className="bg-input border-border focus:ring-ring"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={queryData.category}
                    onValueChange={(value) =>
                      setQueryData({
                        ...queryData,
                        category: value,
                      })
                    }
                    required
                  >
                    <SelectTrigger className="bg-input border-border">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="missing-items">Missing Items</SelectItem>
                      <SelectItem value="damaged-clothes">Damaged Clothes</SelectItem>
                      <SelectItem value="schedule-inquiry">Schedule Inquiry</SelectItem>
                      <SelectItem value="service-quality">Service Quality</SelectItem>
                      <SelectItem value="billing">Billing</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority">Priority Level</Label>
                <Select
                  value={queryData.priority}
                  onValueChange={(value) =>
                    setQueryData({
                      ...queryData,
                      priority: value,
                    })
                  }
                >
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low - General inquiry</SelectItem>
                    <SelectItem value="medium">Medium - Standard issue</SelectItem>
                    <SelectItem value="high">High - Urgent matter</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Detailed Description</Label>
                <Textarea
                  id="description"
                  placeholder="Please provide detailed information about your query..."
                  value={queryData.description}
                  onChange={(e) =>
                    setQueryData({
                      ...queryData,
                      description: e.target.value,
                    })
                  }
                  required
                  rows={6}
                  className="bg-input border-border focus:ring-ring resize-none"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="button" variant="outline" onClick={handleBack} className="flex-1 bg-transparent">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Send className="w-4 h-4 mr-2" />
                  Submit Query
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
