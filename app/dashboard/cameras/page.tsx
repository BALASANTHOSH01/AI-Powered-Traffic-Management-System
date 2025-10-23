"use client"

import { useState } from "react"
import DashboardLayout from "@/components/Dashboard/DashboardLayout"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Camera,
  Plus,
  Trash2,
  Edit,
  Save,
  RotateCw,
  CheckCircle2,
  XCircle,
  MapPin,
  Wifi,
  AlertCircle,
} from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

// Mock camera data
const initialCameras = [
  {
    id: "camera1",
    name: "Main Junction",
    location: "12.9716° N, 77.5946° E",
    type: "PTZ",
    status: "online",
    ip: "192.168.1.101",
    lastMaintenance: "2023-03-15",
    detectionModules: ["helmet", "direction", "redLight", "speed"],
  },
  {
    id: "camera2",
    name: "Highway Entrance",
    location: "12.9718° N, 77.5950° E",
    type: "Fixed",
    status: "online",
    ip: "192.168.1.102",
    lastMaintenance: "2023-02-20",
    detectionModules: ["helmet", "speed"],
  },
  {
    id: "camera3",
    name: "City Center",
    location: "12.9720° N, 77.5955° E",
    type: "PTZ",
    status: "online",
    ip: "192.168.1.103",
    lastMaintenance: "2023-04-05",
    detectionModules: ["helmet", "direction", "redLight"],
  },
  {
    id: "camera4",
    name: "School Zone",
    location: "12.9725° N, 77.5960° E",
    type: "Fixed",
    status: "online",
    ip: "192.168.1.104",
    lastMaintenance: "2023-01-10",
    detectionModules: ["helmet", "speed"],
  },
  {
    id: "camera5",
    name: "Market Area",
    location: "12.9730° N, 77.5965° E",
    type: "Fixed",
    status: "offline",
    ip: "192.168.1.105",
    lastMaintenance: "2023-03-01",
    detectionModules: ["helmet", "direction"],
  },
]

export default function CamerasPage() {
  const [cameras, setCameras] = useState(initialCameras)
  const [isAddingCamera, setIsAddingCamera] = useState(false)
  const [newCamera, setNewCamera] = useState({
    name: "",
    location: "",
    type: "Fixed",
    ip: "",
    detectionModules: ["helmet", "direction", "redLight", "speed"],
  })
  const [isTestingConnection, setIsTestingConnection] = useState(false)
  const [testResult, setTestResult] = useState<null | "success" | "error">(null)

  const handleAddCamera = () => {
    // Validate form
    if (!newCamera.name || !newCamera.location || !newCamera.ip) {
      return
    }

    // Add new camera
    const newCameraObj = {
      id: `camera${cameras.length + 1}`,
      name: newCamera.name,
      location: newCamera.location,
      type: newCamera.type,
      status: "online",
      ip: newCamera.ip,
      lastMaintenance: new Date().toISOString().split("T")[0],
      detectionModules: newCamera.detectionModules,
    }

    setCameras([...cameras, newCameraObj])

    // Reset form
    setNewCamera({
      name: "",
      location: "",
      type: "Fixed",
      ip: "",
      detectionModules: ["helmet", "direction", "redLight", "speed"],
    })

    setIsAddingCamera(false)
  }

  const handleDeleteCamera = (id: string) => {
    setCameras(cameras.filter((camera) => camera.id !== id))
  }

  const handleTestConnection = () => {
    setIsTestingConnection(true)

    // Simulate testing connection
    setTimeout(() => {
      setIsTestingConnection(false)
      setTestResult(Math.random() > 0.2 ? "success" : "error")

      // Clear test result after 3 seconds
      setTimeout(() => {
        setTestResult(null)
      }, 3000)
    }, 2000)
  }

  const toggleDetectionModule = (module: string) => {
    if (newCamera.detectionModules.includes(module)) {
      setNewCamera({
        ...newCamera,
        detectionModules: newCamera.detectionModules.filter((m) => m !== module),
      })
    } else {
      setNewCamera({
        ...newCamera,
        detectionModules: [...newCamera.detectionModules, module],
      })
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(date)
  }

  return (
    <DashboardLayout>
      <div className="grid gap-6 w-full">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight">Camera Management</h2>
          <Dialog>
            <DialogTrigger asChild>
              <Button onClick={() => setIsAddingCamera(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Camera
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Add New Camera</DialogTitle>
                <DialogDescription>
                  Enter the details of the new camera to add it to the monitoring system.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="camera-name">Camera Name</Label>
                    <Input
                      id="camera-name"
                      placeholder="e.g., Main Junction"
                      value={newCamera.name}
                      onChange={(e) => setNewCamera({ ...newCamera, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="camera-type">Camera Type</Label>
                    <Select
                      value={newCamera.type}
                      onValueChange={(value) => setNewCamera({ ...newCamera, type: value })}
                    >
                      <SelectTrigger id="camera-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Fixed">Fixed</SelectItem>
                        <SelectItem value="PTZ">PTZ (Pan-Tilt-Zoom)</SelectItem>
                        <SelectItem value="Dome">Dome</SelectItem>
                        <SelectItem value="Bullet">Bullet</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="camera-location">GPS Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="camera-location"
                        className="pl-8"
                        placeholder="e.g., 12.9716° N, 77.5946° E"
                        value={newCamera.location}
                        onChange={(e) => setNewCamera({ ...newCamera, location: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="camera-ip">IP Address</Label>
                    <div className="relative">
                      <Wifi className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="camera-ip"
                        className="pl-8"
                        placeholder="e.g., 192.168.1.100"
                        value={newCamera.ip}
                        onChange={(e) => setNewCamera({ ...newCamera, ip: e.target.value })}
                      />
                    </div>
                    <div className="flex items-center mt-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleTestConnection}
                        disabled={!newCamera.ip || isTestingConnection}
                      >
                        {isTestingConnection ? (
                          <>
                            <RotateCw className="mr-2 h-3 w-3 animate-spin" />
                            Testing...
                          </>
                        ) : (
                          <>Test Connection</>
                        )}
                      </Button>
                      {testResult === "success" && (
                        <div className="flex items-center ml-2 text-green-600 text-xs">
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          Connected successfully
                        </div>
                      )}
                      {testResult === "error" && (
                        <div className="flex items-center ml-2 text-red-600 text-xs">
                          <XCircle className="h-3 w-3 mr-1" />
                          Connection failed
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label>Detection Modules</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Switch
                        id="helmet-detection"
                        checked={newCamera.detectionModules.includes("helmet")}
                        onCheckedChange={() => toggleDetectionModule("helmet")}
                      />
                      <Label htmlFor="helmet-detection">Helmet Detection</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        id="direction-detection"
                        checked={newCamera.detectionModules.includes("direction")}
                        onCheckedChange={() => toggleDetectionModule("direction")}
                      />
                      <Label htmlFor="direction-detection">Wrong Direction</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        id="redlight-detection"
                        checked={newCamera.detectionModules.includes("redLight")}
                        onCheckedChange={() => toggleDetectionModule("redLight")}
                      />
                      <Label htmlFor="redlight-detection">Red Light Violation</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        id="speed-detection"
                        checked={newCamera.detectionModules.includes("speed")}
                        onCheckedChange={() => toggleDetectionModule("speed")}
                      />
                      <Label htmlFor="speed-detection">Speed Detection</Label>
                    </div>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddingCamera(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddCamera}>
                  <Save className="mr-2 h-4 w-4" />
                  Add Camera
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All Cameras</TabsTrigger>
            <TabsTrigger value="online">Online</TabsTrigger>
            <TabsTrigger value="offline">Offline</TabsTrigger>
            <TabsTrigger value="ptz">PTZ Cameras</TabsTrigger>
            <TabsTrigger value="fixed">Fixed Cameras</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <Card>
              <CardHeader>
                <CardTitle>Camera Inventory</CardTitle>
                <CardDescription>Manage all cameras in the traffic monitoring system</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>IP Address</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Maintenance</TableHead>
                      <TableHead>Detection Modules</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cameras.map((camera) => (
                      <TableRow key={camera.id}>
                        <TableCell className="font-medium">
                          <div className="flex items-center">
                            <Camera className="mr-2 h-4 w-4 text-muted-foreground" />
                            {camera.name}
                          </div>
                        </TableCell>
                        <TableCell>{camera.type}</TableCell>
                        <TableCell className="max-w-[150px] truncate" title={camera.location}>
                          {camera.location}
                        </TableCell>
                        <TableCell>{camera.ip}</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={
                              camera.status === "online" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                            }
                          >
                            {camera.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{formatDate(camera.lastMaintenance)}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {camera.detectionModules.includes("helmet") && (
                              <Badge variant="secondary" className="text-xs">
                                Helmet
                              </Badge>
                            )}
                            {camera.detectionModules.includes("direction") && (
                              <Badge variant="secondary" className="text-xs">
                                Direction
                              </Badge>
                            )}
                            {camera.detectionModules.includes("redLight") && (
                              <Badge variant="secondary" className="text-xs">
                                Red Light
                              </Badge>
                            )}
                            {camera.detectionModules.includes("speed") && (
                              <Badge variant="secondary" className="text-xs">
                                Speed
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-red-500"
                              onClick={() => handleDeleteCamera(camera.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div className="text-sm text-muted-foreground">Total: {cameras.length} cameras</div>
                <div className="text-sm text-muted-foreground">
                  Online: {cameras.filter((c) => c.status === "online").length} | Offline:{" "}
                  {cameras.filter((c) => c.status === "offline").length}
                </div>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="online">
            <Card>
              <CardContent className="p-6">
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  Online cameras will be filtered here
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="offline">
            <Card>
              <CardContent className="p-6">
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  Offline cameras will be filtered here
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ptz">
            <Card>
              <CardContent className="p-6">
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  PTZ cameras will be filtered here
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fixed">
            <Card>
              <CardContent className="p-6">
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  Fixed cameras will be filtered here
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card>
          <CardHeader>
            <CardTitle>Camera Health Overview</CardTitle>
            <CardDescription>Monitor the status and health of all cameras in the system</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Cameras</p>
                    <p className="text-3xl font-bold">{cameras.length}</p>
                  </div>
                  <div className="rounded-full bg-purple-100 p-3">
                    <Camera className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
              </div>

              <div className="rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Online</p>
                    <p className="text-3xl font-bold">{cameras.filter((c) => c.status === "online").length}</p>
                  </div>
                  <div className="rounded-full bg-green-100 p-3">
                    <CheckCircle2 className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Offline</p>
                    <p className="text-3xl font-bold">{cameras.filter((c) => c.status === "offline").length}</p>
                  </div>
                  <div className="rounded-full bg-red-100 p-3">
                    <AlertCircle className="h-6 w-6 text-red-600" />
                  </div>
                </div>
              </div>

              <div className="rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Uptime</p>
                    <p className="text-3xl font-bold">98.7%</p>
                  </div>
                  <div className="rounded-full bg-blue-100 p-3">
                    <Wifi className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

