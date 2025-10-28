"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, MessageSquare, Send, Eye, Filter } from "lucide-react"

export default function QueriesManagementPage() {
  const [queries, setQueries] = useState([
    {
      id: 1,
      student: "Cadet John Smith",
      registration: "AIT2024001",
      subject: "Missing Items",
      category: "missing-items",
      description:
        "I submitted 5 shirts and 3 pants for laundry on January 5th, but only received 4 shirts and 2 pants back. One shirt and one pair of pants are missing.",
      priority: "high",
      date: "2024-01-15",
      status: "pending",
      response: "",
    },
    {
      id: 2,
      student: "Cadet Sarah Johnson",
      registration: "AIT2024002",
      subject: "Schedule Inquiry",
      category: "schedule-inquiry",
      description: "When will the next laundry collection be for Hostel B? I need to plan my laundry accordingly.",
      priority: "medium",
      date: "2024-01-14",
      status: "resolved",
      response: "The next collection for Hostel B is scheduled for January 16th at 2:00 PM.",
    },
    {
      id: 3,
      student: "Cadet Mike Wilson",
      registration: "AIT2024003",
      subject: "Damaged Clothes",
      category: "damaged-clothes",
      description:
        "My uniform shirt came back with a tear in the sleeve. This was not there when I submitted it for laundry.",
      priority: "high",
      date: "2024-01-14",
      status: "pending",
      response: "",
    },
  ])

  const [selectedQuery, setSelectedQuery] = useState<number | null>(null)
  const [response, setResponse] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const handleBack = () => {
    window.location.href = "/admin/dashboard"
  }

  const handleViewQuery = (queryId: number) => {
    setSelectedQuery(queryId)
    const query = queries.find((q) => q.id === queryId)
    if (query) {
      setResponse(query.response || "")
    }
  }

  const handleSendResponse = () => {
    if (selectedQuery && response.trim()) {
      setQueries(
        queries.map((query) => (query.id === selectedQuery ? { ...query, response, status: "resolved" } : query)),
      )
      setSelectedQuery(null)
      setResponse("")
      alert("Response sent successfully!")
    }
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
        return "bg-green-100 text-green-800 border-green-200"
      case "pending":
        return "bg-orange-100 text-orange-800 border-orange-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const filteredQueries = filterStatus === "all" ? queries : queries.filter((query) => query.status === filterStatus)

  const selectedQueryData = queries.find((q) => q.id === selectedQuery)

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
              <h1 className="text-xl font-serif font-bold text-foreground">Student Queries</h1>
            </div>
            <div className="flex items-center gap-4">
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-40">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Queries</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Queries List */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="border-border shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl font-serif">Student Queries ({filteredQueries.length})</CardTitle>
                <CardDescription>Click on a query to view details and respond</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredQueries.map((query) => (
                  <div
                    key={query.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors hover:bg-muted/50 ${
                      selectedQuery === query.id ? "border-primary bg-primary/5" : "border-border"
                    }`}
                    onClick={() => handleViewQuery(query.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-medium text-foreground">{query.subject}</h3>
                          <Badge className={getPriorityColor(query.priority)}>{query.priority}</Badge>
                          <Badge className={getStatusColor(query.status)}>{query.status}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">
                          {query.student} ({query.registration})
                        </p>
                        <p className="text-xs text-muted-foreground">{new Date(query.date).toLocaleDateString()}</p>
                        <p className="text-sm text-foreground mt-2 line-clamp-2">{query.description}</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Query Details & Response */}
          <div className="space-y-4">
            {selectedQueryData ? (
              <Card className="border-border shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-primary" />
                    Query Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-medium text-foreground mb-2">{selectedQueryData.subject}</h3>
                    <div className="flex gap-2 mb-3">
                      <Badge className={getPriorityColor(selectedQueryData.priority)}>
                        {selectedQueryData.priority}
                      </Badge>
                      <Badge className={getStatusColor(selectedQueryData.status)}>{selectedQueryData.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      From: {selectedQueryData.student} ({selectedQueryData.registration})
                    </p>
                    <p className="text-sm text-muted-foreground mb-3">
                      Date: {new Date(selectedQueryData.date).toLocaleDateString()}
                    </p>
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-foreground">{selectedQueryData.description}</p>
                    </div>
                  </div>

                  {selectedQueryData.response && (
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Previous Response:</h4>
                      <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                        <p className="text-sm text-foreground">{selectedQueryData.response}</p>
                      </div>
                    </div>
                  )}

                  <div>
                    <h4 className="font-medium text-foreground mb-2">
                      {selectedQueryData.status === "resolved" ? "Update Response:" : "Send Response:"}
                    </h4>
                    <Textarea
                      placeholder="Type your response here..."
                      value={response}
                      onChange={(e) => setResponse(e.target.value)}
                      rows={4}
                      className="bg-input border-border focus:ring-ring resize-none"
                    />
                    <Button
                      onClick={handleSendResponse}
                      disabled={!response.trim()}
                      className="w-full mt-3 bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send Response
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-border shadow-sm">
                <CardContent className="p-8 text-center">
                  <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Select a query from the list to view details and respond</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
