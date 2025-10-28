"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, User, GraduationCap } from "lucide-react"

export default function LoginPage() {
  const [adminCredentials, setAdminCredentials] = useState({
    email: "",
    password: "",
  })

  const [studentCredentials, setStudentCredentials] = useState({
    registrationNumber: "",
    password: "",
  })

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Admin login attempt:", adminCredentials)
    // TODO: Implement admin authentication logic
    window.location.href = "/admin/dashboard"
  }

  const handleStudentLogin = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Student login attempt:", studentCredentials)
    // TODO: Implement student authentication logic
    window.location.href = "/student/dashboard"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-muted flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <Shield className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-3xl font-serif font-bold text-foreground">AIT Laundry System</h1>
          <p className="text-muted-foreground">Army Institute of Technology</p>
        </div>

        {/* Login Tabs */}
        <Card className="border-border shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-center font-serif">Login to Your Account</CardTitle>
            <CardDescription className="text-center">Choose your login type below</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="student" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="student" className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  Student
                </TabsTrigger>
                <TabsTrigger value="admin" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Admin
                </TabsTrigger>
              </TabsList>

              {/* Student Login */}
              <TabsContent value="student" className="space-y-4">
                <form onSubmit={handleStudentLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="registration">Registration Number</Label>
                    <Input
                      id="registration"
                      type="text"
                      placeholder="Enter your registration number"
                      value={studentCredentials.registrationNumber}
                      onChange={(e) =>
                        setStudentCredentials({
                          ...studentCredentials,
                          registrationNumber: e.target.value,
                        })
                      }
                      required
                      className="bg-input border-border focus:ring-ring"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="student-password">Password</Label>
                    <Input
                      id="student-password"
                      type="password"
                      placeholder="Enter your password"
                      value={studentCredentials.password}
                      onChange={(e) =>
                        setStudentCredentials({
                          ...studentCredentials,
                          password: e.target.value,
                        })
                      }
                      required
                      className="bg-input border-border focus:ring-ring"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Login as Student
                  </Button>
                </form>
              </TabsContent>

              {/* Admin Login */}
              <TabsContent value="admin" className="space-y-4">
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={adminCredentials.email}
                      onChange={(e) =>
                        setAdminCredentials({
                          ...adminCredentials,
                          email: e.target.value,
                        })
                      }
                      required
                      className="bg-input border-border focus:ring-ring"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-password">Password</Label>
                    <Input
                      id="admin-password"
                      type="password"
                      placeholder="Enter your password"
                      value={adminCredentials.password}
                      onChange={(e) =>
                        setAdminCredentials({
                          ...adminCredentials,
                          password: e.target.value,
                        })
                      }
                      required
                      className="bg-input border-border focus:ring-ring"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                    Login as Admin
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-sm text-muted-foreground">
          <p>© 2024 Army Institute of Technology</p>
          <p>Laundry Management System</p>
        </div>
      </div>
    </div>
  )
}
