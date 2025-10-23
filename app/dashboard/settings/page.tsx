"use client"

import { useState } from "react"
import DashboardLayout from "@/components/Dashboard/DashboardLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Bell, Camera, Check, Lock, Save, Shield, User, Webhook } from "lucide-react"

export default function SettingsPage() {
  const [notifyEmail, setNotifyEmail] = useState(true)
  const [notifySMS, setNotifySMS] = useState(true)
  const [notifyWhatsApp, setNotifyWhatsApp] = useState(true)

  return (
    <DashboardLayout>
      <div className="grid gap-6 w-full">
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>

        <Tabs defaultValue="notifications">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="notifications">
              <Bell className="mr-2 h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="account">
              <User className="mr-2 h-4 w-4" />
              Account
            </TabsTrigger>
            <TabsTrigger value="security">
              <Shield className="mr-2 h-4 w-4" />
              Security
            </TabsTrigger>
            <TabsTrigger value="camera">
              <Camera className="mr-2 h-4 w-4" />
              Camera Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="notifications" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Configure how you want to receive notifications about violations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between space-x-2">
                    <Label htmlFor="notify-email" className="flex flex-col space-y-1">
                      <span>Email Notifications</span>
                      <span className="font-normal text-sm text-muted-foreground">
                        Receive violation alerts via email
                      </span>
                    </Label>
                    <Switch id="notify-email" checked={notifyEmail} onCheckedChange={setNotifyEmail} />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between space-x-2">
                    <Label htmlFor="notify-sms" className="flex flex-col space-y-1">
                      <span>SMS Notifications</span>
                      <span className="font-normal text-sm text-muted-foreground">
                        Receive violation alerts via SMS
                      </span>
                    </Label>
                    <Switch id="notify-sms" checked={notifySMS} onCheckedChange={setNotifySMS} />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between space-x-2">
                    <Label htmlFor="notify-whatsapp" className="flex flex-col space-y-1">
                      <span>WhatsApp Notifications</span>
                      <span className="font-normal text-sm text-muted-foreground">
                        Receive violation alerts via WhatsApp
                      </span>
                    </Label>
                    <Switch id="notify-whatsapp" checked={notifyWhatsApp} onCheckedChange={setNotifyWhatsApp} />
                  </div>
                </div>

                <div className="pt-4">
                  <Button>
                    <Save className="mr-2 h-4 w-4" />
                    Save Preferences
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Notification Templates</CardTitle>
                <CardDescription>Customize the message templates for different notification types</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="violation-template">Violation Alert Template</Label>
                    <div className="mt-1">
                      <textarea
                        id="violation-template"
                        rows={4}
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        defaultValue={`Dear {owner_name}, 
Your vehicle {vehicle_number} was detected violating {violation_type} at {location} on {date} at {time}. 
A fine of Rs. {fine_amount} has been issued. 
Please visit the traffic portal for more details.`}
                      />
                    </div>
                  </div>

                  <Button>
                    <Save className="mr-2 h-4 w-4" />
                    Save Template
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="account" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
                <CardDescription>Update your account details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue="Admin User" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="admin@trafficmonitor.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" defaultValue="+91 9876543210" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role">Role</Label>
                    <Input id="role" defaultValue="Administrator" disabled />
                  </div>
                </div>

                <Button>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Change Password</CardTitle>
                <CardDescription>Update your password to keep your account secure</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input id="current-password" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input id="new-password" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input id="confirm-password" type="password" />
                </div>

                <Button>
                  <Lock className="mr-2 h-4 w-4" />
                  Update Password
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>API Access</CardTitle>
                <CardDescription>Manage API keys for external integrations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="api-key">API Key</Label>
                  <div className="flex space-x-2">
                    <Input
                      id="api-key"
                      value="NEXT_APP_STRIPE_KEY"
                      disabled
                    />
                    <Button variant="outline">Regenerate</Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="webhook-url">Webhook URL</Label>
                  <div className="flex space-x-2">
                    <Input id="webhook-url" placeholder="https://your-server.com/webhook" />
                    <Button>
                      <Webhook className="mr-2 h-4 w-4" />
                      Save
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="camera" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Camera Configuration</CardTitle>
                <CardDescription>Configure detection settings for all cameras</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between space-x-2">
                    <Label htmlFor="helmet-detection" className="flex flex-col space-y-1">
                      <span>Helmet Detection</span>
                      <span className="font-normal text-sm text-muted-foreground">Detect riders without helmets</span>
                    </Label>
                    <Switch id="helmet-detection" defaultChecked />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between space-x-2">
                    <Label htmlFor="direction-detection" className="flex flex-col space-y-1">
                      <span>Wrong Direction Detection</span>
                      <span className="font-normal text-sm text-muted-foreground">
                        Detect vehicles moving in wrong direction
                      </span>
                    </Label>
                    <Switch id="direction-detection" defaultChecked />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between space-x-2">
                    <Label htmlFor="red-light-detection" className="flex flex-col space-y-1">
                      <span>Red Light Detection</span>
                      <span className="font-normal text-sm text-muted-foreground">
                        Detect vehicles jumping red lights
                      </span>
                    </Label>
                    <Switch id="red-light-detection" defaultChecked />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between space-x-2">
                    <Label htmlFor="speed-detection" className="flex flex-col space-y-1">
                      <span>Speed Detection</span>
                      <span className="font-normal text-sm text-muted-foreground">
                        Detect vehicles exceeding speed limits
                      </span>
                    </Label>
                    <Switch id="speed-detection" defaultChecked />
                  </div>
                </div>

                <div className="pt-4">
                  <Button>
                    <Check className="mr-2 h-4 w-4" />
                    Apply to All Cameras
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

