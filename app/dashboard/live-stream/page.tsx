"use client"

import { useEffect, useRef, useState, useCallback, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import DashboardLayout from "@/components/Dashboard/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Input } from "@/components/ui/input"
import {
  AlertTriangle,
  Camera,
  Play,
  Grid,
  Layers,
  LayoutGrid,
  Fullscreen,
  ChevronRight,
  ChevronLeft,
  RefreshCw,
  Settings,
  Download,
  ZoomIn,
  ZoomOut,
  Eye,
  EyeOff,
  Clock,
  Filter,
  Share2,
  Cpu,
  Gauge,
  Wifi,
  WifiOff,
  Bookmark,
  BookmarkPlus,
  Car,
  Shield,
  ArrowUpRight,
  ShieldAlert,
  Zap,
  Maximize2,
  X,
} from "lucide-react"
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts"

// Interface for camera details
interface CameraDetails {
  id: string
  name: string
  status: "online" | "offline"
  type: string
  health: number
  fps: number
  resolution: string
  bandwidth: string
  uptime: string
  lastIncident: string
  coordinates: string
  detectionModules: string[]
  streamUrl: string
}

// Enhanced camera locations with more metadata
const initialCameraLocations: CameraDetails[] = [
  {
    id: "camera1",
    name: "Main Junction",
    status: "online",
    type: "PTZ",
    health: 98,
    fps: 30,
    resolution: "1080p",
    bandwidth: "5.2 Mbps",
    uptime: "99.8%",
    lastIncident: "2h ago",
    coordinates: "12.9716° N, 77.5946° E",
    detectionModules: ["helmet", "direction", "redLight", "speed", "license"],
    streamUrl: "http://172.20.10.2:8080/video",
    // streamUrl: "http://172.20.10.2:8080/video",
  },
  {
    id: "camera2",
    name: "Highway Entrance",
    status: "online",
    type: "Fixed",
    health: 95,
    fps: 30,
    resolution: "1080p",
    bandwidth: "4.8 Mbps",
    uptime: "99.5%",
    lastIncident: "4h ago",
    coordinates: "12.9718° N, 77.5950° E",
    detectionModules: ["helmet", "speed", "license"],
    streamUrl: "http://172.20.10.2:8080/video",
  },
  {
    id: "camera3",
    name: "City Center",
    status: "online",
    type: "PTZ",
    health: 97,
    fps: 30,
    resolution: "1080p",
    bandwidth: "5.0 Mbps",
    uptime: "99.7%",
    lastIncident: "1d ago",
    coordinates: "12.9720° N, 77.5955° E",
    detectionModules: ["helmet", "direction", "redLight", "license"],
    streamUrl: "rtsp://172.20.10.2:8080/h264_pcm.sdp",
  },
  {
    id: "camera4",
    name: "School Zone",
    status: "online",
    type: "Fixed",
    health: 99,
    fps: 30,
    resolution: "1080p",
    bandwidth: "4.5 Mbps",
    uptime: "100%",
    lastIncident: "3d ago",
    coordinates: "12.9725° N, 77.5960° E",
    detectionModules: ["helmet", "speed", "license"],
    streamUrl: "/placeholder.svg?height=720&width=1280",
  },
  {
    id: "camera5",
    name: "Market Area",
    status: "offline",
    type: "Fixed",
    health: 0,
    fps: 0,
    resolution: "1080p",
    bandwidth: "0 Mbps",
    uptime: "95.2%",
    lastIncident: "2h ago",
    coordinates: "12.9730° N, 77.5965° E",
    detectionModules: ["helmet", "direction", "license"],
    streamUrl: "/placeholder.svg?height=720&width=1280",
  },
  {
    id: "camera6",
    name: "Bus Terminal",
    status: "online",
    type: "PTZ",
    health: 96,
    fps: 30,
    resolution: "1080p",
    bandwidth: "5.1 Mbps",
    uptime: "99.6%",
    lastIncident: "6h ago",
    coordinates: "12.9735° N, 77.5970° E",
    detectionModules: ["helmet", "direction", "redLight", "speed", "license"],
    streamUrl: "/placeholder.svg?height=720&width=1280",
  },
  {
    id: "camera7",
    name: "Railway Crossing",
    status: "online",
    type: "Fixed",
    health: 94,
    fps: 30,
    resolution: "1080p",
    bandwidth: "4.7 Mbps",
    uptime: "99.3%",
    lastIncident: "12h ago",
    coordinates: "12.9740° N, 77.5975° E",
    detectionModules: ["helmet", "direction", "redLight", "license"],
    streamUrl: "/placeholder.svg?height=720&width=1280",
  },
  {
    id: "camera8",
    name: "Hospital Entrance",
    status: "online",
    type: "Fixed",
    health: 97,
    fps: 30,
    resolution: "1080p",
    bandwidth: "4.9 Mbps",
    uptime: "99.7%",
    lastIncident: "2d ago",
    coordinates: "12.9745° N, 77.5980° E",
    detectionModules: ["helmet", "speed", "license"],
    streamUrl: "/placeholder.svg?height=720&width=1280",
  },
]

// Enhanced violation types with more metadata
const violationTypes = [
  { id: 1, type: "No Helmet", severity: "high", color: "#ef4444", icon: <Shield className="h-4 w-4" /> },
  { id: 2, type: "Wrong Direction", severity: "medium", color: "#f97316", icon: <ArrowUpRight className="h-4 w-4" /> },
  { id: 3, type: "Red Light", severity: "high", color: "#ef4444", icon: <ShieldAlert className="h-4 w-4" /> },
  { id: 4, type: "Speeding", severity: "medium", color: "#f97316", icon: <Zap className="h-4 w-4" /> },
  { id: 5, type: "Illegal Parking", severity: "low", color: "#eab308", icon: <Car className="h-4 w-4" /> },
  { id: 6, type: "Triple Riding", severity: "medium", color: "#f97316", icon: <AlertTriangle className="h-4 w-4" /> },
]

// Initial logs with enhanced data
const initialLogs = [
  {
    id: 1,
    type: "No Helmet",
    time: new Date(Date.now() - 120000),
    vehicle: "KA-01-AB-1234",
    severity: "high",
    camera: "Main Junction",
    confidence: 98.5,
    processed: true,
    notified: true,
    bbox: { x: 120, y: 80, width: 100, height: 80 },
  },
  {
    id: 2,
    type: "Wrong Direction",
    time: new Date(Date.now() - 900000),
    vehicle: "KA-02-CD-5678",
    severity: "medium",
    camera: "Highway Entrance",
    confidence: 95.2,
    processed: true,
    notified: false,
    bbox: { x: 320, y: 180, width: 120, height: 90 },
  },
  {
    id: 3,
    type: "Red Light",
    time: new Date(Date.now() - 1920000),
    vehicle: "KA-03-EF-9012",
    severity: "high",
    camera: "City Center",
    confidence: 99.1,
    processed: false,
    notified: false,
    bbox: { x: 220, y: 150, width: 110, height: 85 },
  },
  {
    id: 4,
    type: "Speeding",
    time: new Date(Date.now() - 2700000),
    vehicle: "KA-04-GH-3456",
    severity: "medium",
    camera: "School Zone",
    confidence: 96.8,
    processed: true,
    notified: true,
    bbox: { x: 180, y: 120, width: 130, height: 95 },
  },
]

// Simple timer-based simulation for real-time data instead of WebSocket
const useSimulatedData = (
  autoRefresh: boolean,
  onDetection: (data: any) => void,
  onCameraStatus: (data: any) => void,
  onSystemStatus: (data: any) => void,
) => {
  const [connectionStatus, setConnectionStatus] = useState<"connecting" | "connected" | "disconnected">("disconnected")
  const [cameraLocations, setCameraLocations] = useState(initialCameraLocations)

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null

    if (autoRefresh) {
      setConnectionStatus("connecting")

      // Simulate connection delay
      const connectionTimer = setTimeout(() => {
        setConnectionStatus("connected")

        // Start sending simulated data
        timer = setInterval(() => {
          const rand = Math.random()

          if (rand < 0.6) {
            // Send a detection event
            const violationType = violationTypes[Math.floor(Math.random() * violationTypes.length)]
            const camera = cameraLocations[Math.floor(Math.random() * cameraLocations.length)]
            const vehicles = ["KA-01-AB-1234", "KA-02-CD-5678", "KA-03-EF-9012", "KA-04-GH-3456", "KA-05-IJ-7890"]

            onDetection({
              id: Date.now(),
              violationType: violationType.type,
              severity: violationType.severity,
              time: new Date(),
              vehicle: vehicles[Math.floor(Math.random() * vehicles.length)],
              camera: camera.name,
              confidence: 90 + Math.random() * 9.9,
              processed: Math.random() > 0.3,
              notified: Math.random() > 0.5,
              bbox: {
                x: Math.floor(Math.random() * 400),
                y: Math.floor(Math.random() * 300),
                width: 80 + Math.floor(Math.random() * 100),
                height: 60 + Math.floor(Math.random() * 80),
              },
              imageUrl: "/placeholder.svg?height=80&width=120",
            })
          } else if (rand < 0.8) {
            // Send a camera status update
            const camera = cameraLocations[Math.floor(Math.random() * cameraLocations.length)]
            const newStatus = Math.random() > 0.8 ? "offline" : "online"

            onCameraStatus({
              cameraId: camera.id,
              status: newStatus,
              timestamp: new Date(),
              message:
                newStatus === "online" ? `Camera ${camera.name} is now online` : `Camera ${camera.name} went offline`,
              health: newStatus === "online" ? 90 + Math.random() * 10 : 0,
              bandwidth: newStatus === "online" ? (4 + Math.random()).toFixed(1) + " Mbps" : "0 Mbps",
            })
          } else {
            // Send a system status update
            onSystemStatus({
              cpuUsage: Math.floor(20 + Math.random() * 60),
              memoryUsage: Math.floor(30 + Math.random() * 50),
              diskSpace: Math.floor(10 + Math.random() * 30),
              networkLatency: Math.floor(5 + Math.random() * 20),
              activeConnections: Math.floor(1 + Math.random() * 8),
              timestamp: new Date(),
            })
          }
        }, 3000)
      }, 1000)

      return () => {
        clearTimeout(connectionTimer)
        if (timer) clearInterval(timer)
        setConnectionStatus("disconnected")
      }
    } else {
      setConnectionStatus("disconnected")
    }

    return () => {
      if (timer) clearInterval(timer)
    }
  }, [autoRefresh, onDetection, onCameraStatus, onSystemStatus, cameraLocations])

  return connectionStatus // Add this explicit return statement
}

export default function LiveStreamPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [selectedCamera, setSelectedCamera] = useState("camera1")
  const [viewMode, setViewMode] = useState<"single" | "grid" | "picture-in-picture">("single")
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [logs, setLogs] = useState(initialLogs)
  const [showSidebar, setShowSidebar] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [zoomLevel, setZoomLevel] = useState(1)
  const [showDetections, setShowDetections] = useState(true)
  const [showAnalytics, setShowAnalytics] = useState(true)
  const [recordingActive, setRecordingActive] = useState(false)
  const [systemStatus, setSystemStatus] = useState({
    cpuUsage: 32,
    memoryUsage: 45,
    diskSpace: 18,
    networkLatency: 12,
    activeConnections: 5,
  })
  const [detectionThreshold, setDetectionThreshold] = useState(80)
  const [selectedViolationTypes, setSelectedViolationTypes] = useState<string[]>(violationTypes.map((v) => v.type))
  const [detectionBoxes, setDetectionBoxes] = useState<
    Array<{
      id: number
      x: number
      y: number
      width: number
      height: number
      label: string
      confidence: number
      color: string
    }>
  >([])
  const [cameraPresets, setCameraPresets] = useState([
    { id: 1, name: "Junction View", icon: <Maximize2 className="h-4 w-4" /> },
    { id: 2, name: "Traffic Light", icon: <Maximize2 className="h-4 w-4" /> },
    { id: 3, name: "Crosswalk", icon: <Maximize2 className="h-4 w-4" /> },
    { id: 4, name: "Wide Angle", icon: <Maximize2 className="h-4 w-4" /> },
  ])
  const [bookmarkedTimepoints, setBookmarkedTimepoints] = useState<
    Array<{
      id: number
      timestamp: Date
      label: string
      cameraId: string
    }>
  >([
    { id: 1, timestamp: new Date(Date.now() - 3600000), label: "Heavy traffic", cameraId: "camera1" },
    { id: 2, timestamp: new Date(Date.now() - 7200000), label: "Accident", cameraId: "camera1" },
  ])
  const [streamQuality, setStreamQuality] = useState<"low" | "medium" | "high" | "auto">("high")

  // Add a modal for viewing detailed logs
  const [showLogModal, setShowLogModal] = useState(false)
  const [selectedViolation, setSelectedViolation] = useState<(typeof logs)[0] | null>(null)
  const [cameraLocations] = useState(initialCameraLocations)

  // Add these state variables near the other state declarations:

  // Replace the streamUrl state with a single cameraUrl state
  const [cameraUrl, setCameraUrl] = useState<string>("http://172.20.10.2:8080/video")

  const [showUrlInput, setShowUrlInput] = useState<boolean>(false)
  const [streamError, setStreamError] = useState<boolean>(false)
  const imgRef = useRef<HTMLImageElement>(null)

  // Function to format time difference
  const formatTimeDiff = (date: Date) => {
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffSec = Math.floor(diffMs / 1000)

    if (diffSec < 60) return `${diffSec} sec ago`
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)} min ago`
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} hr ago`
    return `${Math.floor(diffSec / 86400)} day ago`
  }

  // Stable event handlers
  const handleDetectionEvent = useCallback(
    (data: any) => {
      // Add to logs
      setLogs((prevLogs) => [
        {
          id: data.id,
          type: data.violationType,
          time: new Date(data.time),
          vehicle: data.vehicle,
          severity: data.severity,
          camera: data.camera,
          confidence: data.confidence,
          processed: data.processed,
          notified: data.notified,
          bbox: data.bbox,
        },
        ...prevLogs.slice(0, 99),
      ])

      // Add detection box if it's for the current camera
      const cameraName = cameraLocations.find((c) => c.id === selectedCamera)?.name

      if (data.camera === cameraName && data.confidence >= detectionThreshold) {
        const violationType = violationTypes.find((v) => v.type === data.violationType)

        const newBox = {
          id: data.id,
          x: data.bbox.x,
          y: data.bbox.y,
          width: data.bbox.width,
          height: data.bbox.height,
          label: data.violationType,
          confidence: data.confidence,
          color: violationType?.color || "#ef4444",
        }

        setDetectionBoxes((prevBoxes) => [...prevBoxes, newBox])

        // Remove the detection box after 5 seconds
        setTimeout(() => {
          setDetectionBoxes((boxes) => boxes.filter((box) => box.id !== data.id))
        }, 5000)
      }
    },
    [selectedCamera, detectionThreshold, cameraLocations],
  )

  const handleCameraStatusUpdate = useCallback((data: any) => {
    // In a real app, you would update the camera status in the state
    console.log("Camera status update:", data)
  }, [])

  const handleSystemStatusUpdate = useCallback((data: any) => {
    setSystemStatus({
      cpuUsage: data.cpuUsage,
      memoryUsage: data.memoryUsage,
      diskSpace: data.diskSpace,
      networkLatency: data.networkLatency,
      activeConnections: data.activeConnections,
    })
  }, [])

  // Use the simulated data hook
  const connectionStatus = useSimulatedData(
    autoRefresh,
    handleDetectionEvent,
    handleCameraStatusUpdate,
    handleSystemStatusUpdate,
  )

  const currentCamera = useMemo(() => {
    return cameraLocations.find((camera) => camera.id === selectedCamera) || cameraLocations[0]
  }, [selectedCamera, cameraLocations])

  // Add a function to update the camera URL
  const updateCameraUrl = useCallback((url: string) => {
    setCameraUrl(url)
    setStreamError(false)
    setIsLoading(true)

    // Add a small delay before attempting to load the new URL
    setTimeout(() => {
      if (imgRef.current) {
        const timestamp = new Date().getTime()
        imgRef.current.src = `${url}?t=${timestamp}`
      }
    }, 100)
  }, [])

  // Add a function to handle reconnection
  const handleReconnect = useCallback(() => {
    setStreamError(false)
    setIsLoading(true)

    // Force a refresh of the image by changing the URL slightly
    const timestamp = new Date().getTime()
    if (imgRef.current) {
      imgRef.current.src = `${cameraUrl}?t=${timestamp}`
    }

    // Set a timeout to check if loading completes
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }, [cameraUrl])

  // Draw detection boxes on canvas
  useEffect(() => {
    if (!canvasRef.current || !imgRef.current || !showDetections) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw detection boxes
    detectionBoxes.forEach((box) => {
      ctx.strokeStyle = box.color
      ctx.lineWidth = 2
      ctx.strokeRect(box.x, box.y, box.width, box.height)

      // Draw label background
      ctx.fillStyle = box.color
      const labelText = `${box.label} (${box.confidence.toFixed(1)}%)`
      const textWidth = ctx.measureText(labelText).width
      ctx.fillRect(box.x, box.y - 20, textWidth + 10, 20)

      // Draw label text
      ctx.fillStyle = "#ffffff"
      ctx.font = "12px Arial"
      ctx.fillText(labelText, box.x + 5, box.y - 5)
    })

    // Draw analytics if enabled
    if (showAnalytics) {
      // Draw timestamp
      ctx.fillStyle = "rgba(0, 0, 0, 0.5)"
      ctx.fillRect(10, 10, 200, 30)
      ctx.fillStyle = "#ffffff"
      ctx.font = "14px Arial"
      ctx.fillText(new Date().toLocaleString(), 20, 30)

      // Draw camera info
      ctx.fillStyle = "rgba(0, 0, 0, 0.5)"
      ctx.fillRect(canvas.width - 210, 10, 200, 30)
      ctx.fillStyle = "#ffffff"
      ctx.font = "14px Arial"
      ctx.fillText(`${currentCamera.name} (${currentCamera.type})`, canvas.width - 200, 30)
    }
  }, [detectionBoxes, showDetections, showAnalytics, currentCamera.name, currentCamera.type, currentCamera])

  const togglePlay = useCallback(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play().catch((e) => console.error("Error playing video:", e))
      }
      setIsPlaying(!isPlaying)
    }
  }, [isPlaying])

  const toggleMute = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }, [isMuted])

  // Replace the camera selection dropdown with a grid of camera thumbnails
  // Update the right sidebar to make violations more eye-catching
  // Add functionality to view more logs

  // First, let's modify the camera selection area at the top
  const handleCameraChange = useCallback(
    (cameraId: string) => {
      setSelectedCamera(cameraId)
      // Get the URL from the selected camera
      const selectedCam = cameraLocations.find((c) => c.id === cameraId)
      if (selectedCam) {
        setCameraUrl(selectedCam.streamUrl)

        // Reset zoom level when changing cameras
        setZoomLevel(1)
        // Clear detection boxes
        setDetectionBoxes([])

        // If it's an RTSP stream, show a notification
        if (selectedCam.streamUrl.startsWith("rtsp://")) {
          setTimeout(() => {
            alert(
              "RTSP streams require a compatible player or browser extension. The stream URL has been set but can't be displayed directly in the browser.",
            )
          }, 500)
        }
      }
    },
    [cameraLocations],
  )

  // Now, let's fix the addNewCamera function with proper typing
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`)
      })
      setIsFullscreen(true)
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen()
        setIsFullscreen(false)
      }
    }
  }, [])

  const refreshFeed = useCallback(() => {
    setIsLoading(true)

    // Simulate refreshing the feed
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
  }, [])

  const handleZoomIn = useCallback(() => {
    setZoomLevel((prev) => Math.min(prev + 0.1, 3))
  }, [])

  const handleZoomOut = useCallback(() => {
    setZoomLevel((prev) => Math.max(prev - 0.1, 1))
  }, [])

  const toggleRecording = useCallback(() => {
    setRecordingActive((prev) => !prev)
    // In a real app, this would start/stop recording
  }, [])

  const applyPreset = useCallback((presetId: number) => {
    console.log(`Applying preset ${presetId}`)
    // In a real app, this would send a command to the camera
  }, [])

  const bookmarkCurrentTime = useCallback(() => {
    const newBookmark = {
      id: Date.now(),
      timestamp: new Date(),
      label: `Bookmark ${bookmarkedTimepoints.length + 1}`,
      cameraId: selectedCamera,
    }

    setBookmarkedTimepoints((prev) => [...prev, newBookmark])
  }, [bookmarkedTimepoints.length, selectedCamera])

  const toggleViolationType = useCallback((type: string) => {
    setSelectedViolationTypes((prev) => {
      if (prev.includes(type)) {
        return prev.filter((t) => t !== type)
      } else {
        return [...prev, type]
      }
    })
  }, [])

  // Filter logs based on selected violation types
  const filteredLogs = useMemo(() => {
    return logs.filter((log) => selectedViolationTypes.includes(log.type))
  }, [logs, selectedViolationTypes])

  // Add this function to handle clicking on a violation
  const handleViolationClick = (violation: (typeof logs)[0]) => {
    setSelectedViolation(violation)
    setShowLogModal(true)
  }

  // Connect to camera feed
  const loadCamera = async () => {
    setIsLoading(true)
    setStreamError(false)

    try {
      console.log("Connecting to camera:", cameraUrl)

      // Set a timeout to detect if the stream fails to load
      const timeoutId = setTimeout(() => {
        console.error("Camera connection timeout")
        setStreamError(true)
        setIsLoading(false)
      }, 10000)

      // Handle different URL types
      if (cameraUrl.startsWith("rtsp://")) {
        // For RTSP streams, we'll show a message that they need a player
        if (imgRef.current) {
          // Use a placeholder for RTSP streams since they can't be directly displayed in img tags
          imgRef.current.src = "/placeholder.svg?height=720&width=1280"
          imgRef.current.onload = () => {
            clearTimeout(timeoutId)
            setIsLoading(false)
            // We'll still show a message about RTSP streams
            alert(
              "RTSP streams require a compatible player or browser extension. The stream URL has been set but can't be displayed directly in the browser.",
            )
          }
        }
      } else {
        // For HTTP streams (MJPEG), we can use the img tag directly
        if (imgRef.current) {
          // Clear the timeout when the image loads successfully
          imgRef.current.onload = () => {
            clearTimeout(timeoutId)
            console.log("Camera feed connected successfully")
            setIsLoading(false)
            setStreamError(false)
          }

          imgRef.current.onerror = () => {
            clearTimeout(timeoutId)
            console.error("Failed to load camera feed")
            setStreamError(true)
            setIsLoading(false)
          }

          // Force refresh the image with a timestamp to avoid caching
          const timestamp = new Date().getTime()
          imgRef.current.src = `${cameraUrl}?t=${timestamp}`
        }
      }
    } catch (error) {
      console.error("Failed to load camera feed:", error)
      setStreamError(true)
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadCamera()
  }, [cameraUrl])

  // Add a helper function to determine if a URL is displayable in the browser
  const isDisplayableStream = (url: string) => {
    return url.includes("/video") || url.includes("/videofeed") || url.includes(".mjpeg") || url.includes(".jpg")
  }

  return (
    <DashboardLayout>
      <div className="grid gap-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between"
        >
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
            Live Stream
          </h2>
          <div className="flex items-center space-x-2">
            <div className="flex border rounded-md bg-white shadow-sm">
              <Button
                variant="ghost"
                size="icon"
                className={`transition-all duration-200 ${viewMode === "single" ? "bg-purple-100 text-purple-700" : "hover:bg-purple-50"}`}
                onClick={() => setViewMode("single")}
              >
                <Layers className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className={`transition-all duration-200 ${viewMode === "grid" ? "bg-purple-100 text-purple-700" : "hover:bg-purple-50"}`}
                onClick={() => setViewMode("grid")}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className={`transition-all duration-200 ${viewMode === "picture-in-picture" ? "bg-purple-100 text-purple-700" : "hover:bg-purple-50"}`}
                onClick={() => setViewMode("picture-in-picture")}
              >
                <Grid className="h-4 w-4" />
              </Button>
            </div>

            <Select
              value={streamQuality}
              onValueChange={(value: "low" | "medium" | "high" | "auto") => setStreamQuality(value)}
            >
              <SelectTrigger className="w-[120px] bg-white shadow-sm">
                <SelectValue placeholder="Quality" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low (480p)</SelectItem>
                <SelectItem value="medium">Medium (720p)</SelectItem>
                <SelectItem value="high">High (1080p)</SelectItem>
                <SelectItem value="auto">Auto</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="ghost"
              size="icon"
              className="bg-white shadow-sm hover:bg-purple-50 transition-all duration-200"
              onClick={() => setShowSidebar(!showSidebar)}
            >
              {showSidebar ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 mb-4"
        >
          {cameraLocations.map((camera, index) => (
            <motion.div
              key={camera.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 * index }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              className={`relative cursor-pointer rounded-lg overflow-hidden transition-all shadow-md ${
                camera.id === selectedCamera ? "ring-2 ring-purple-500" : "hover:ring-1 hover:ring-purple-300"
              }`}
              onClick={() => handleCameraChange(camera.id)}
            >
              <div className="aspect-video bg-gray-900">
                {/* Use placeholder for thumbnails to avoid loading multiple streams */}
                <img
                  src="/placeholder.svg?height=90&width=160"
                  alt={camera.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-2 py-1.5 text-xs text-white font-medium truncate">
                {camera.name}
              </div>
              <div
                className={`absolute top-1 right-1 h-2 w-2 rounded-full ${
                  camera.status === "online" ? "bg-green-500" : "bg-red-500"
                } ${camera.status === "online" ? "animate-pulse" : ""}`}
              ></div>
            </motion.div>
          ))}
        </motion.div>

        <div
          className="grid gap-6 w-full"
          style={{
            display: "grid",
            gridTemplateColumns: showSidebar ? "3fr 1fr" : "1fr 0fr",
            width: "100%",
          }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-6"
          >
            <Card className="overflow-hidden border-none shadow-lg">
              <CardHeader className="p-4 ">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Camera className="mr-2 h-5 w-5 text-purple-600" />
                    <span className="font-bold text-gray-800">{currentCamera.name}</span>
                    <span className="ml-2 text-sm text-gray-500">({currentCamera.type})</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowUrlInput(true)}
                      className="hover:bg-purple-50 transition-colors"
                    >
                      Change URL
                    </Button>
                    <Badge
                      variant="outline"
                      className={
                        connectionStatus === "connected"
                          ? "bg-green-100 text-green-800 border-green-200"
                          : connectionStatus === "connecting"
                            ? "bg-red-100 text-red-800 border-red-200"
                            : "bg-red-100 text-red-800 border-red-200"
                      }
                    >
                      {connectionStatus === "connected" ? (
                        <div className="flex items-center">
                          <Wifi className="mr-1 h-3 w-3" />
                          <span className="animate-pulse">Live</span>
                        </div>
                      ) : connectionStatus === "connecting" ? (
                        <div className="flex items-center">
                          <AlertTriangle className="mr-1 h-3 w-3" />
                          <span>Connection Error</span>
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <WifiOff className="mr-1 h-3 w-3" />
                          <span>Disconnected</span>
                        </div>
                      )}
                    </Badge>
                    <Badge variant="outline" className="bg-blue-100 text-blue-800 border-blue-200">
                      {streamQuality === "auto" ? "Auto" : streamQuality}
                    </Badge>
                    {recordingActive && (
                      <Badge variant="outline" className="bg-red-100 text-red-800 border-red-200 animate-pulse">
                        REC
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={refreshFeed}
                      disabled={isLoading}
                      className="hover:bg-gray-100"
                    >
                      <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setAutoRefresh(!autoRefresh)}
                      className="hover:bg-gray-100"
                    >
                      {autoRefresh ? (
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                      ) : (
                        <span className="relative flex h-3 w-3">
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-gray-300"></span>
                        </span>
                      )}
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              {/* <div className="px-4 py-2 bg-gray-50 border-b text-xs font-mono overflow-hidden text-ellipsis whitespace-nowrap">
                Stream URL: {cameraUrl}
              </div> */}
              <CardContent className="p-0 relative">
                <div className="relative aspect-video bg-black">
                  {isLoading && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-70 z-10"
                    >
                      <div className="flex flex-col items-center">
                        <RefreshCw className="h-10 w-10 text-white animate-spin mb-2" />
                        <span className="text-white font-medium">Loading feed...</span>
                      </div>
                    </motion.div>
                  )}

                  {
                    <div className="relative h-full w-full" style={{ overflow: "hidden" }}>
                      <motion.div
                        animate={{ scale: zoomLevel }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        style={{
                          transformOrigin: "center center",
                          height: "100%",
                          width: "100%",
                        }}
                      >
                        {streamError ? (
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-70 z-10">
                            <AlertTriangle className="h-16 w-16 text-red-500 mb-4" />
                            <p className="text-white text-lg font-medium mb-4">Failed to connect to camera stream</p>
                            <div className="flex space-x-4">
                              <Button
                                onClick={handleReconnect}
                                className="bg-purple-600 hover:bg-purple-700 transition-colors"
                              >
                                <RefreshCw className="h-4 w-4 mr-2" />
                                Reconnect
                              </Button>
                              <Button
                                onClick={() => setShowUrlInput(true)}
                                variant="outline"
                                className="bg-white hover:bg-gray-100 transition-colors"
                              >
                                Change URL
                              </Button>
                            </div>
                          </div>
                        ) : cameraUrl.startsWith("rtsp://") ? (
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 z-10">
                            <div className="bg-white p-6 rounded-lg max-w-md text-center">
                              <Camera className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                              <h3 className="text-lg font-bold mb-2">RTSP Stream Selected</h3>
                              <p className="text-sm text-gray-600 mb-4">
                                RTSP streams cannot be displayed directly in the browser. You need a compatible player
                                or browser extension.
                              </p>
                              <p className="text-xs bg-gray-100 p-2 rounded mb-4 font-mono overflow-auto">
                                {cameraUrl}
                              </p>
                              <Button
                                onClick={() => setShowUrlInput(true)}
                                className="bg-purple-600 hover:bg-purple-700 transition-colors"
                              >
                                Switch to MJPEG Stream
                              </Button>
                            </div>
                          </div>
                        ) : null}

                        {/* MJPEG Stream */}
                        <div className="relative h-full w-full">
                          <img
                            ref={imgRef}
                            src={isDisplayableStream(cameraUrl) ? cameraUrl : "/placeholder.svg?height=720&width=1280"}
                            alt="Camera feed"
                            className="h-full w-full object-contain"
                            onError={() => {
                              console.error("Error loading stream")
                              setStreamError(true)
                            }}
                          />
                          <canvas
                            ref={canvasRef}
                            className="absolute top-0 left-0 h-full w-full pointer-events-none"
                            width={1280}
                            height={720}
                          />
                        </div>
                      </motion.div>
                    </div>
                  }

                  {viewMode === "grid" && (
                    <div className="grid grid-cols-2 grid-rows-2 h-full">
                      <div className="border border-gray-800 relative">
                        <img
                          ref={imgRef}
                          src={cameraUrl || "/placeholder.svg"}
                          alt="Camera feed"
                          className="h-full w-full object-cover"
                        />
                        <canvas
                          ref={canvasRef}
                          className="absolute top-0 left-0 h-full w-full pointer-events-none"
                          width={640}
                          height={360}
                        />
                        <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                          {currentCamera.name}
                        </div>
                      </div>
                      <div className="border border-gray-800 relative">
                        <img
                          src="/placeholder.svg?height=360&width=640"
                          alt="Camera feed"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                          Highway Entrance
                        </div>
                      </div>
                      <div className="border border-gray-800 relative">
                        <img
                          src="/placeholder.svg?height=360&width=640"
                          alt="Camera feed"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                          City Center
                        </div>
                      </div>
                      <div className="border border-gray-800 relative">
                        <img
                          src="/placeholder.svg?height=360&width=640"
                          alt="Camera feed"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                          School Zone
                        </div>
                      </div>
                    </div>
                  )}

                  {viewMode === "picture-in-picture" && (
                    <div className="relative h-full w-full">
                      <img
                        ref={imgRef}
                        src={cameraUrl || "/placeholder.svg"}
                        alt="Camera feed"
                        className="h-full w-full object-contain"
                      />
                      <canvas
                        ref={canvasRef}
                        className="absolute top-0 left-0 h-full w-full pointer-events-none"
                        width={1280}
                        height={720}
                      />
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className="absolute bottom-16 right-4 w-1/4 h-1/4 border-2 border-white shadow-lg"
                      >
                        <img
                          src="/placeholder.svg?height=180&width=320"
                          alt="Secondary camera feed"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                          Highway Entrance
                        </div>
                      </motion.div>
                    </div>
                  )}

                  {/* Video controls overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex items-center justify-between text-white">
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className={`text-white hover:bg-white/20 transition-colors ${recordingActive ? "text-red-500" : ""}`}
                        onClick={toggleRecording}
                      >
                        <span
                          className={`relative flex h-5 w-5 items-center justify-center ${recordingActive ? "animate-pulse" : ""}`}
                        >
                          {recordingActive ? (
                            <span className="absolute inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                          ) : null}
                          <Download className="h-5 w-5" />
                        </span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/20 transition-colors"
                        onClick={bookmarkCurrentTime}
                      >
                        <BookmarkPlus className="h-5 w-5" />
                      </Button>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/20 transition-colors"
                        onClick={handleZoomOut}
                        disabled={zoomLevel <= 1}
                      >
                        <ZoomOut className="h-5 w-5" />
                      </Button>
                      <div className="text-xs w-8 text-center font-medium">{Math.round(zoomLevel * 100)}%</div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/20 transition-colors"
                        onClick={handleZoomIn}
                        disabled={zoomLevel >= 3}
                      >
                        <ZoomIn className="h-5 w-5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/20 transition-colors"
                        onClick={() => setShowDetections(!showDetections)}
                      >
                        {showDetections ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/20 transition-colors"
                        onClick={toggleFullscreen}
                      >
                        <Fullscreen className="h-5 w-5" />
                      </Button>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-white hover:bg-white/20 transition-colors"
                          >
                            <Settings className="h-5 w-5" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-80">
                          <div className="space-y-4">
                            <h4 className="font-medium">Stream Settings</h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <Label htmlFor="show-analytics">Show Analytics</Label>
                                <Switch
                                  id="show-analytics"
                                  checked={showAnalytics}
                                  onCheckedChange={setShowAnalytics}
                                />
                              </div>
                              <div className="flex items-center justify-between">
                                <Label htmlFor="detection-threshold">Detection Threshold ({detectionThreshold}%)</Label>
                                <Slider
                                  id="detection-threshold"
                                  min={50}
                                  max={99}
                                  step={1}
                                  value={[detectionThreshold]}
                                  onValueChange={(value) => setDetectionThreshold(value[0])}
                                  className="w-1/2"
                                />
                              </div>
                            </div>
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>

                  {/* Camera presets overlay */}
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm rounded-md p-1">
                    <div className="flex space-x-1">
                      {cameraPresets.map((preset) => (
                        <Button
                          key={preset.id}
                          variant="ghost"
                          size="sm"
                          className="text-white hover:bg-white/20 h-8 px-2 transition-colors"
                          onClick={() => applyPreset(preset.id)}
                        >
                          {preset.icon}
                          <span className="ml-1 text-xs">{preset.name}</span>
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-4 bg-gradient-to-r from-purple-600/5 to-blue-500/5">
                <div className="w-full">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-sm font-medium text-gray-700">Live Detection Log</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 px-2 text-xs hover:bg-purple-100 hover:text-purple-700 transition-colors"
                      onClick={() => {
                        // This could open a modal with all logs
                        console.log("Show all logs")
                      }}
                    >
                      View Full Log
                    </Button>
                  </div>
                  <div className="bg-black rounded-md p-2 h-28 overflow-y-auto text-xs font-mono text-green-400 border border-gray-800">
                    {filteredLogs.slice(0, 15).map((log, index) => (
                      <motion.div
                        key={log.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index === 0 ? 0 : 0 }}
                        className={index === 0 ? "animate-pulse" : ""}
                      >
                        [{new Date(log.time).toLocaleTimeString()}] {log.type} detected - Vehicle: {log.vehicle} -
                        Camera: {log.camera} - Confidence: {log.confidence.toFixed(1)}%
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardFooter>
            </Card>

            <Tabs defaultValue="details" className="w-full">
              <TabsList className="w-full bg-white shadow-sm rounded-lg mb-2">
                <TabsTrigger
                  value="details"
                  className="flex-1 data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700 transition-all"
                >
                  Camera Details
                </TabsTrigger>
                <TabsTrigger
                  value="analytics"
                  className="flex-1 data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700 transition-all"
                >
                  Analytics
                </TabsTrigger>
                <TabsTrigger
                  value="controls"
                  className="flex-1 data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700 transition-all"
                >
                  Camera Controls
                </TabsTrigger>
                <TabsTrigger
                  value="bookmarks"
                  className="flex-1 data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700 transition-all"
                >
                  Bookmarks
                </TabsTrigger>
                <TabsTrigger
                  value="system"
                  className="flex-1 data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700 transition-all"
                >
                  System Status
                </TabsTrigger>
              </TabsList>
              <TabsContent value="details" className="space-y-4">
                <Card className="border-none shadow-md">
                  <CardHeader className="bg-gradient-to-r from-purple-600/5 to-blue-500/5">
                    <CardTitle>Camera Information</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="font-medium text-gray-700">Location</h3>
                        <p className="text-sm text-muted-foreground mt-1">{currentCamera.name}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="font-medium text-gray-700">Status</h3>
                        <p
                          className={`text-sm mt-1 ${currentCamera.status === "online" ? "text-green-600" : "text-red-600"}`}
                        >
                          {currentCamera.status === "online" ? "Operational" : "Offline"}
                        </p>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="font-medium text-gray-700">Camera Type</h3>
                        <p className="text-sm text-muted-foreground mt-1">{currentCamera.type}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="font-medium text-gray-700">Resolution</h3>
                        <p className="text-sm text-muted-foreground mt-1">{currentCamera.resolution}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="font-medium text-gray-700">Health</h3>
                        <div className="flex items-center mt-1">
                          <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${currentCamera.health}%` }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className={`h-2.5 rounded-full ${
                                currentCamera.health > 90
                                  ? "bg-green-600"
                                  : currentCamera.health > 70
                                    ? "bg-yellow-400"
                                    : "bg-red-600"
                              }`}
                            ></motion.div>
                          </div>
                          <span className="text-sm text-muted-foreground">{currentCamera.health}%</span>
                        </div>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="font-medium text-gray-700">Bandwidth</h3>
                        <p className="text-sm text-muted-foreground mt-1">{currentCamera.bandwidth}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="font-medium text-gray-700">GPS Coordinates</h3>
                        <p className="text-sm text-muted-foreground mt-1">{currentCamera.coordinates}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="font-medium text-gray-700">Detection Capabilities</h3>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {currentCamera.detectionModules.map((module) => (
                            <Badge
                              key={module}
                              variant="secondary"
                              className="text-xs bg-purple-100 text-purple-700 hover:bg-purple-200 transition-colors"
                            >
                              {module.charAt(0).toUpperCase() + module.slice(1)}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="font-medium text-gray-700">Uptime</h3>
                        <p className="text-sm text-muted-foreground mt-1">{currentCamera.uptime}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="analytics">
                <Card className="border-none shadow-md">
                  <CardHeader className="bg-gradient-to-r from-purple-600/5 to-blue-500/5">
                    <CardTitle>Camera Analytics</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="text-sm font-medium mb-2 text-gray-700">Traffic Flow (24h)</h3>
                        <div className="h-40 bg-gray-50 rounded-md flex items-center justify-center">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart
                              data={[
                                { time: "00:00", value: 20 },
                                { time: "03:00", value: 5 },
                                { time: "06:00", value: 15 },
                                { time: "09:00", value: 45 },
                                { time: "12:00", value: 50 },
                                { time: "15:00", value: 65 },
                                { time: "18:00", value: 70 },
                                { time: "21:00", value: 40 },
                                { time: "23:59", value: 25 },
                              ]}
                            >
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey="time" />
                              <YAxis />
                              <RechartsTooltip />
                              <Line type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={2} />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="text-sm font-medium mb-2 text-gray-700">Violation Distribution</h3>
                        <div className="h-40 bg-gray-50 rounded-md flex items-center justify-center">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={violationTypes.map((type) => ({
                                  name: type.type,
                                  value: Math.floor(Math.random() * 50) + 10,
                                }))}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                outerRadius={60}
                                fill="#8884d8"
                                dataKey="value"
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                              >
                                {violationTypes.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                              </Pie>
                              <RechartsTooltip />
                            </PieChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm sm:col-span-2">
                        <h3 className="text-sm font-medium mb-2 text-gray-700">Detection Accuracy</h3>
                        <div className="grid grid-cols-4 gap-2">
                          <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.3, delay: 0.1 }}
                            className="bg-gray-50 p-2 rounded-md text-center"
                          >
                            <div className="text-lg font-bold text-purple-700">98%</div>
                            <div className="text-xs text-muted-foreground">Helmet</div>
                          </motion.div>
                          <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.3, delay: 0.2 }}
                            className="bg-gray-50 p-2 rounded-md text-center"
                          >
                            <div className="text-lg font-bold text-purple-700">96%</div>
                            <div className="text-xs text-muted-foreground">Direction</div>
                          </motion.div>
                          <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.3, delay: 0.3 }}
                            className="bg-gray-50 p-2 rounded-md text-center"
                          >
                            <div className="text-lg font-bold text-purple-700">99%</div>
                            <div className="text-xs text-muted-foreground">Red Light</div>
                          </motion.div>
                          <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.3, delay: 0.4 }}
                            className="bg-gray-50 p-2 rounded-md text-center"
                          >
                            <div className="text-lg font-bold text-purple-700">97%</div>
                            <div className="text-xs text-muted-foreground">License Plate</div>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="controls">
                <Card className="border-none shadow-md">
                  <CardHeader className="bg-gradient-to-r from-purple-600/5 to-blue-500/5">
                    <CardTitle>Camera Controls</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="text-sm font-medium mb-4 text-gray-700">PTZ Controls</h3>
                        <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
                          <div></div>
                          <Button variant="outline" size="sm" className="hover:bg-purple-50 transition-colors">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="lucide lucide-arrow-up"
                            >
                              <path d="m5 12 7-7 7 7" />
                              <path d="M12 19V5" />
                            </svg>
                          </Button>
                          <div></div>
                          <Button variant="outline" size="sm" className="hover:bg-purple-50 transition-colors">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="lucide lucide-arrow-left"
                            >
                              <path d="m12 19-7-7 7-7" />
                              <path d="M19 12H5" />
                            </svg>
                          </Button>
                          <Button variant="outline" size="sm" className="hover:bg-purple-50 transition-colors">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="lucide lucide-home"
                            >
                              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                              <polyline points="9 22 9 12 15 12 15 22" />
                            </svg>
                          </Button>
                          <Button variant="outline" size="sm" className="hover:bg-purple-50 transition-colors">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="lucide lucide-arrow-right"
                            >
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </Button>
                          <div></div>
                          <Button variant="outline" size="sm" className="hover:bg-purple-50 transition-colors">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="lucide lucide-arrow-down"
                            >
                              <path d="M12 5v14" />
                              <path d="m19 12-7 7-7-7" />
                            </svg>
                          </Button>
                          <div></div>
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="text-sm font-medium mb-4 text-gray-700">Zoom Controls</h3>
                        <div className="flex items-center justify-center space-x-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleZoomOut}
                            disabled={zoomLevel <= 1}
                            className="hover:bg-purple-50 transition-colors"
                          >
                            <ZoomOut className="h-4 w-4" />
                          </Button>
                          <div className="w-48 h-2 bg-gray-200 rounded-full relative">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${((zoomLevel - 1) / 2) * 100}%` }}
                              transition={{ duration: 0.3 }}
                              className="h-full bg-purple-600 rounded-full"
                            ></motion.div>
                            <motion.div
                              className="absolute top-1/2 -translate-y-1/2 h-4 w-4 bg-white border-2 border-purple-600 rounded-full"
                              style={{ left: `calc(${((zoomLevel - 1) / 2) * 100}% - 8px)` }}
                              animate={{ x: 0 }}
                              transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            />
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleZoomIn}
                            disabled={zoomLevel >= 3}
                            className="hover:bg-purple-50 transition-colors"
                          >
                            <ZoomIn className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="text-sm font-medium mb-4 text-gray-700">Presets</h3>
                        <div className="flex flex-wrap gap-2">
                          {cameraPresets.map((preset, index) => (
                            <motion.div
                              key={preset.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3, delay: index * 0.1 }}
                            >
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => applyPreset(preset.id)}
                                className="hover:bg-purple-50 transition-colors"
                              >
                                {preset.icon}
                                <span className="ml-2">{preset.name}</span>
                              </Button>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="bookmarks">
                <Card className="border-none shadow-md">
                  <CardHeader className="bg-gradient-to-r from-purple-600/5 to-blue-500/5">
                    <CardTitle className="flex justify-between items-center">
                      <span>Bookmarked Timepoints</span>
                      <Button
                        size="sm"
                        onClick={bookmarkCurrentTime}
                        className="bg-purple-600 hover:bg-purple-700 transition-colors"
                      >
                        <BookmarkPlus className="h-4 w-4 mr-2" />
                        Add Bookmark
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-2">
                      {bookmarkedTimepoints.length > 0 ? (
                        bookmarkedTimepoints.map((bookmark, index) => (
                          <motion.div
                            key={bookmark.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            className="flex items-center justify-between p-3 border rounded-lg bg-white shadow-sm hover:shadow-md transition-all"
                          >
                            <div className="flex items-center">
                              <Bookmark className="h-4 w-4 mr-2 text-purple-600" />
                              <div>
                                <p className="font-medium">{bookmark.label}</p>
                                <div className="flex items-center text-xs text-muted-foreground">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {bookmark.timestamp.toLocaleString()}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm" className="hover:bg-purple-50 transition-colors">
                                <Play className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="hover:bg-purple-50 transition-colors">
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </motion.div>
                        ))
                      ) : (
                        <div className="text-center py-8 text-muted-foreground bg-white p-6 rounded-lg shadow-sm">
                          No bookmarks yet. Add a bookmark to save important moments.
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="system">
                <Card className="border-none shadow-md">
                  <CardHeader className="bg-gradient-to-r from-purple-600/5 to-blue-500/5">
                    <CardTitle>System Status</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                        className="bg-white p-4 rounded-lg shadow-sm"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-sm font-medium text-gray-700">CPU Usage</h3>
                          <Cpu className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="flex items-center">
                          <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${systemStatus.cpuUsage}%` }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className={`h-2.5 rounded-full ${
                                systemStatus.cpuUsage > 80
                                  ? "bg-red-600"
                                  : systemStatus.cpuUsage > 60
                                    ? "bg-yellow-400"
                                    : "bg-green-600"
                              }`}
                            ></motion.div>
                          </div>
                          <span className="text-sm font-medium">{systemStatus.cpuUsage}%</span>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.2 }}
                        className="bg-white p-4 rounded-lg shadow-sm"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-sm font-medium text-gray-700">Memory Usage</h3>
                          <Cpu className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="flex items-center">
                          <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${systemStatus.memoryUsage}%` }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className={`h-2.5 rounded-full ${
                                systemStatus.memoryUsage > 80
                                  ? "bg-red-600"
                                  : systemStatus.memoryUsage > 60
                                    ? "bg-yellow-400"
                                    : "bg-green-600"
                              }`}
                            ></motion.div>
                          </div>
                          <span className="text-sm font-medium">{systemStatus.memoryUsage}%</span>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.3 }}
                        className="bg-white p-4 rounded-lg shadow-sm"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-sm font-medium text-gray-700">Disk Space</h3>
                          <Cpu className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="flex items-center">
                          <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${systemStatus.diskSpace}%` }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className={`h-2.5 rounded-full ${
                                systemStatus.diskSpace > 80
                                  ? "bg-red-600"
                                  : systemStatus.diskSpace > 60
                                    ? "bg-yellow-400"
                                    : "bg-green-600"
                              }`}
                            ></motion.div>
                          </div>
                          <span className="text-sm font-medium">{systemStatus.diskSpace}%</span>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.4 }}
                        className="bg-white p-4 rounded-lg shadow-sm"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-sm font-medium text-gray-700">Network Latency</h3>
                          <Wifi className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="flex items-center">
                          <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${systemStatus.networkLatency * 2}%` }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className={`h-2.5 rounded-full ${
                                systemStatus.networkLatency > 50
                                  ? "bg-red-600"
                                  : systemStatus.networkLatency > 20
                                    ? "bg-yellow-400"
                                    : "bg-green-600"
                              }`}
                            ></motion.div>
                          </div>
                          <span className="text-sm font-medium">{systemStatus.networkLatency} ms</span>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.5 }}
                        className="bg-white p-4 rounded-lg shadow-sm"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-sm font-medium text-gray-700">Active Connections</h3>
                          <Gauge className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="text-2xl font-bold text-purple-700">{systemStatus.activeConnections}</div>
                        <div className="text-xs text-muted-foreground">Connected cameras</div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.6 }}
                        className="bg-white p-4 rounded-lg shadow-sm"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-sm font-medium text-gray-700">System Uptime</h3>
                          <Clock className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="text-2xl font-bold text-purple-700">7d 12h</div>
                        <div className="text-xs text-muted-foreground">Since last restart</div>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>

          {showSidebar && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="space-y-6"
            >
              <Card className="border-none shadow-lg overflow-hidden">
                <CardHeader className="pb-2 ">
                  <CardTitle className="flex justify-between items-center">
                    <span className="text-gray-800">Recent Violations</span>
                    <div className="flex items-center space-x-2">
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" size="sm" className="h-8 px-2 hover:bg-purple-50 transition-colors">
                            <Filter className="h-3.5 w-3.5 mr-1" />
                            Filter
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-80">
                          <div className="space-y-4">
                            <h4 className="font-medium">Filter Violations</h4>
                            <div className="space-y-2">
                              {violationTypes.map((violation) => (
                                <div key={violation.id} className="flex items-center space-x-2">
                                  <input
                                    type="checkbox"
                                    id={`filter-${violation.id}`}
                                    checked={selectedViolationTypes.includes(violation.type)}
                                    onChange={() => toggleViolationType(violation.type)}
                                    className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                                  />
                                  <Label htmlFor={`filter-${violation.id}`} className="flex items-center text-sm">
                                    <span className="mr-1" style={{ color: violation.color }}>
                                      {violation.icon}
                                    </span>
                                    {violation.type}
                                  </Label>
                                </div>
                              ))}
                            </div>
                            <div className="flex justify-end">
                              <Button size="sm" className="bg-purple-600 hover:bg-purple-700 transition-colors">
                                Apply Filters
                              </Button>
                            </div>
                          </div>
                        </PopoverContent>
                      </Popover>
                      <Button variant="outline" size="sm" className="h-8 px-2 hover:bg-purple-50 transition-colors">
                        <Share2 className="h-3.5 w-3.5 mr-1" />
                        Export
                      </Button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <ScrollArea className="h-[400px]">
                    <div className="p-4 space-y-4">
                      <AnimatePresence>
                        {filteredLogs.slice(0, 15).map((violation, index) => (
                          <motion.div
                            key={violation.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                            className={`flex items-start space-x-3 border-b pb-3 last:border-0 ${
                              violation.severity === "high" ? "bg-red-50" : ""
                            } p-3 rounded-lg transition-all hover:shadow-md cursor-pointer`}
                            onClick={() => handleViolationClick(violation)}
                          >
                            <div
                              className={`rounded-full p-2 ${
                                violation.severity === "high" ? "bg-red-100" : "bg-yellow-100"
                              }`}
                            >
                              <AlertTriangle
                                className={`h-5 w-5 ${
                                  violation.severity === "high" ? "text-red-600" : "text-yellow-600"
                                }`}
                              />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <p className="font-medium text-base text-gray-800">{violation.type}</p>
                                <span className="text-xs text-muted-foreground">{formatTimeDiff(violation.time)}</span>
                              </div>
                              <p className="text-sm font-medium text-gray-700">Vehicle: {violation.vehicle}</p>
                              <p className="text-sm text-muted-foreground">Camera: {violation.camera}</p>
                              <div className="flex items-center mt-2">
                                <div className="text-xs bg-gray-100 px-1.5 py-0.5 rounded font-medium">
                                  Confidence: {violation.confidence.toFixed(1)}%
                                </div>
                                {violation.processed && (
                                  <div className="text-xs bg-green-100 text-green-800 px-1.5 py-0.5 rounded ml-1 font-medium">
                                    Processed
                                  </div>
                                )}
                                {violation.notified && (
                                  <div className="text-xs bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded ml-1 font-medium">
                                    Notified
                                  </div>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </ScrollArea>
                </CardContent>
                <CardFooter className="flex justify-center p-2 border-t bg-gradient-to-r from-purple-600/5 to-blue-500/5">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full hover:bg-purple-50 transition-colors"
                    onClick={() => {
                      // This could open a modal with all logs
                      console.log("Show all logs")
                    }}
                  >
                    View All Logs
                  </Button>
                </CardFooter>
              </Card>

              <Card className="border-none shadow-lg">
                <CardHeader className="">
                  <CardTitle>Camera Status</CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <AnimatePresence>
                      {cameraLocations.map((camera, index) => (
                        <motion.div
                          key={camera.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                          className={`flex items-center justify-between p-3 rounded-lg ${
                            camera.id === selectedCamera
                              ? "bg-purple-100 border border-purple-200"
                              : "bg-white hover:bg-gray-50"
                          } shadow-sm transition-all cursor-pointer`}
                          onClick={() => handleCameraChange(camera.id)}
                        >
                          <div className="flex items-center">
                            <div
                              className={`h-2 w-2 rounded-full mr-2 ${
                                camera.status === "online" ? "bg-green-500" : "bg-red-500"
                              } ${camera.status === "online" ? "animate-pulse" : ""}`}
                            ></div>
                            <span className="text-sm font-medium">{camera.name}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="text-xs bg-gray-50">
                              {camera.type}
                            </Badge>
                            {camera.status === "online" && (
                              <div className="text-xs text-muted-foreground">{camera.bandwidth}</div>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>

      {/* Violation details modal */}
      <AnimatePresence>
        {showLogModal && selectedViolation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-white rounded-lg w-full max-w-2xl p-6 shadow-xl"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
                  Violation Details
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowLogModal(false)}
                  className="hover:bg-red-50 hover:text-red-500 transition-colors"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium mb-3 text-gray-700">Violation Information</h3>
                  <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                    <div>
                      <span className="text-sm text-muted-foreground">Type:</span>
                      <p className="font-medium text-gray-800">{selectedViolation.type}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Vehicle:</span>
                      <p className="font-medium text-gray-800">{selectedViolation.vehicle}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Camera:</span>
                      <p className="font-medium text-gray-800">{selectedViolation.camera}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Time:</span>
                      <p className="font-medium text-gray-800">{new Date(selectedViolation.time).toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Confidence:</span>
                      <p className="font-medium text-gray-800">{selectedViolation.confidence.toFixed(1)}%</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Status:</span>
                      <div className="flex space-x-2 mt-1">
                        {selectedViolation.processed && (
                          <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">
                            Processed
                          </Badge>
                        )}
                        {selectedViolation.notified && (
                          <Badge variant="outline" className="bg-blue-100 text-blue-800 border-blue-200">
                            Notified
                          </Badge>
                        )}
                        {!selectedViolation.processed && !selectedViolation.notified && (
                          <Badge variant="outline" className="bg-yellow-100 text-yellow-800 border-yellow-200">
                            Pending
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-medium mb-3 text-gray-700">Violation Image</h3>
                  <div className="bg-gray-100 rounded-lg aspect-video flex items-center justify-center overflow-hidden shadow-md">
                    <img src="/placeholder.svg?height=180&width=320" alt="Violation" className="rounded-md" />
                  </div>
                  <div className="mt-4">
                    <h3 className="font-medium mb-2 text-gray-700">Actions</h3>
                    <div className="flex space-x-2">
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700 transition-colors">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                      <Button size="sm" variant="outline" className="hover:bg-purple-50 transition-colors">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t">
                <Button
                  onClick={() => setShowLogModal(false)}
                  className="bg-purple-600 hover:bg-purple-700 transition-colors"
                >
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Camera URL Input Modal */}
      <AnimatePresence>
        {showUrlInput && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-white rounded-lg w-full max-w-md p-6 shadow-xl"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
                  Update Camera URL
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowUrlInput(false)}
                  className="hover:bg-red-50 hover:text-red-500 transition-colors"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              // Update the Camera URL Input Modal to include the correct URL formats from the IP Webcam app
              <div className="space-y-4">
                <div>
                  <Label htmlFor="camera-url">Camera Stream URL</Label>
                  <Input
                    id="camera-url"
                    value={cameraUrl}
                    onChange={(e) => setCameraUrl(e.target.value)}
                    placeholder="e.g., http://172.20.10.2:8080/video"
                    className="mt-1"
                  />
                  <div className="text-xs text-muted-foreground mt-2 space-y-1">
                    <p>For IP Webcam app, you can use:</p>
                    <ul className="list-disc pl-4">
                      <li>
                        MJPEG Stream: <code className="bg-gray-100 px-1">http://172.20.10.2:8080/video</code>
                      </li>
                      <li>
                        RTSP Stream: <code className="bg-gray-100 px-1">rtsp://172.20.10.2:8080/h264_ulaw.sdp</code>
                      </li>
                      <li>
                        RTSP HQ Stream: <code className="bg-gray-100 px-1">rtsp://172.20.10.2:8080/h264_pcm.sdp</code>
                      </li>
                      <li>
                        ONVIF Service:{" "}
                        <code className="bg-gray-100 px-1">http://172.20.10.2:8080/onvif/device_service</code>
                      </li>
                    </ul>
                    <p className="mt-1">Note: RTSP streams require a compatible player or browser extension.</p>
                  </div>
                </div>

                <div className="pt-4 border-t flex justify-end space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => setShowUrlInput(false)}
                    className="hover:bg-gray-100 transition-colors"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      if (cameraUrl) {
                        updateCameraUrl(cameraUrl)
                        setShowUrlInput(false)
                      }
                    }}
                    className="bg-purple-600 hover:bg-purple-700 transition-colors"
                  >
                    Update URL
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  )
}

