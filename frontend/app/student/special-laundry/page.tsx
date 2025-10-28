"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Package, CreditCard, Plus, Minus, Shirt, CheckCircle } from "lucide-react"

export default function SpecialLaundryPage() {
  const [items, setItems] = useState([
    { id: 1, name: "Blanket", price: 50, quantity: 0 },
    { id: 2, name: "Jacket", price: 40, quantity: 0 },
    { id: 3, name: "Sweater", price: 30, quantity: 0 },
    { id: 4, name: "Comforter", price: 60, quantity: 0 },
    { id: 5, name: "Thick Bedsheet", price: 25, quantity: 0 },
  ])

  const [specialInstructions, setSpecialInstructions] = useState("")
  const [showPayment, setShowPayment] = useState(false)
  const [paymentComplete, setPaymentComplete] = useState(false)

  const updateQuantity = (id: number, change: number) => {
    setItems(items.map((item) => (item.id === id ? { ...item, quantity: Math.max(0, item.quantity + change) } : item)))
  }

  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const selectedItems = items.filter((item) => item.quantity > 0)

  const handleProceedToPayment = () => {
    if (selectedItems.length > 0) {
      setShowPayment(true)
    }
  }

  const handlePayment = () => {
    // Simulate UPI payment
    setTimeout(() => {
      setPaymentComplete(true)
    }, 2000)
  }

  const handleBackToDashboard = () => {
    window.location.href = "/student/dashboard"
  }

  if (paymentComplete) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 text-center space-y-4">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
            <h2 className="text-2xl font-serif font-bold text-foreground">Payment Successful!</h2>
            <p className="text-muted-foreground">
              Your special laundry request has been submitted. You will receive a confirmation shortly.
            </p>
            <Button onClick={handleBackToDashboard} className="w-full">
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={handleBackToDashboard} className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Package className="w-4 h-4 text-primary-foreground" />
                </div>
                <h1 className="text-xl font-serif font-bold text-foreground">Special Laundry Service</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!showPayment ? (
          <div className="space-y-6">
            {/* Service Info */}
            <Card className="border-border shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-primary" />
                  Special Laundry Items
                </CardTitle>
                <CardDescription>
                  Select thick/woolen items that require special care. All prices are in ₹.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Items Selection */}
            <div className="grid gap-4">
              {items.map((item) => (
                <Card key={item.id} className="border-border shadow-sm">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Shirt className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <h3 className="font-medium text-foreground">{item.name}</h3>
                          <p className="text-sm text-muted-foreground">₹{item.price} per item</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, -1)}
                          disabled={item.quantity === 0}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <Button variant="outline" size="sm" onClick={() => updateQuantity(item.id, 1)}>
                          <Plus className="w-3 h-3" />
                        </Button>
                        {item.quantity > 0 && (
                          <Badge variant="secondary" className="ml-2">
                            ₹{item.price * item.quantity}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Special Instructions */}
            <Card className="border-border shadow-sm">
              <CardHeader>
                <CardTitle>Special Instructions</CardTitle>
                <CardDescription>Any specific care instructions for your items</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="e.g., Handle with extra care, specific stains to focus on..."
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  className="min-h-[100px]"
                />
              </CardContent>
            </Card>

            {/* Order Summary */}
            {selectedItems.length > 0 && (
              <Card className="border-border shadow-sm">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {selectedItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-center">
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-medium">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                  <Separator />
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total Amount</span>
                    <span className="text-primary">₹{totalAmount}</span>
                  </div>
                  <Button onClick={handleProceedToPayment} className="w-full bg-primary hover:bg-primary/90">
                    <CreditCard className="w-4 h-4 mr-2" />
                    Proceed to Payment
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        ) : (
          /* Payment Section */
          <div className="space-y-6">
            <Card className="border-border shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-primary" />
                  UPI Payment
                </CardTitle>
                <CardDescription>Complete your payment to submit the special laundry request</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Order Summary */}
                <div className="bg-muted rounded-lg p-4 space-y-2">
                  <h3 className="font-medium mb-2">Order Details:</h3>
                  {selectedItems.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span>₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                  <Separator className="my-2" />
                  <div className="flex justify-between font-bold">
                    <span>Total: ₹{totalAmount}</span>
                  </div>
                </div>

                {/* UPI Payment Form */}
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="upi">UPI ID</Label>
                    <Input id="upi" placeholder="yourname@paytm / yourname@gpay" className="mt-1" />
                  </div>
                  <Button onClick={handlePayment} className="w-full bg-green-600 hover:bg-green-700 text-white">
                    Pay ₹{totalAmount} via UPI
                  </Button>
                </div>

                <div className="text-center text-sm text-muted-foreground">
                  <p>Secure payment powered by UPI</p>
                  <p>Your items will be collected within 24 hours after payment confirmation</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
