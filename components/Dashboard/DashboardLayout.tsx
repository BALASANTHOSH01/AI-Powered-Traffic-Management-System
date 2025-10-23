"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Camera, Car, AlertTriangle, BarChart3, Settings, LogOut, Bell, User, PlusCircle, Menu } from "lucide-react"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const [notifications, setNotifications] = useState(3) // Mock notification count
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Check if user is logged in
    const token = localStorage.getItem("token")
    if (!token && mounted) {
      router.push("/login")
    }
  }, [router, mounted])

  const handleLogout = () => {
    localStorage.removeItem("token")
    router.push("/login")
  }

  if (!mounted) return null

  const menuItems = [
    { path: "/dashboard", label: "Dashboard", icon: <BarChart3 className="h-5 w-5" /> },
    { path: "/dashboard/live-stream", label: "Live Stream", icon: <Camera className="h-5 w-5" /> },
    { path: "/dashboard/violations", label: "Violations", icon: <AlertTriangle className="h-5 w-5" /> },
    { path: "/dashboard/vehicles", label: "Vehicles", icon: <Car className="h-5 w-5" /> },
    { path: "/dashboard/cameras", label: "Camera Management", icon: <PlusCircle className="h-5 w-5" /> },
    { path: "/dashboard/settings", label: "Settings", icon: <Settings className="h-5 w-5" /> },
  ]

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Sidebar for desktop */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } ${sidebarOpen ? "md:w-64" : "md:w-20"}`}
      >
        {/* Sidebar header */}
        <div className="flex items-center justify-center py-6 px-4 border-b border-gray-200">
          <div className={`flex items-center space-x-3 ${!sidebarOpen && "md:justify-center"}`}>
            <div className="h-8 w-8 bg-purple-600 rounded-full flex items-center justify-center">
              <Camera className="h-4 w-4 text-white" />
            </div>
            {(sidebarOpen || mobileMenuOpen) && <span className="text-lg font-bold">Vision Accord AI</span>}
          </div>
        </div>

        {/* Sidebar content */}
        <div className="py-4 flex flex-col h-[calc(100%-8rem)]">
          <nav className="flex-1 px-2 space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  pathname === item.path
                    ? "bg-purple-100 text-purple-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                } ${!sidebarOpen && "md:justify-center"}`}
              >
                <span className="mr-3 flex-shrink-0">{item.icon}</span>
                {(sidebarOpen || mobileMenuOpen) && <span>{item.label}</span>}
              </Link>
            ))}
          </nav>

          {/* Logout button */}
          <div className="px-2 mt-auto">
            <button
              onClick={handleLogout}
              className={`flex items-center w-full px-3 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-100 hover:text-gray-900 ${
                !sidebarOpen && "md:justify-center"
              }`}
            >
              <LogOut className="mr-3 h-5 w-5 flex-shrink-0" />
              {(sidebarOpen || mobileMenuOpen) && <span>Logout</span>}
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col w-full overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm z-20">
          <div className="flex items-center justify-between px-4 py-3 md:px-6">
            <div className="flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-600 hover:bg-gray-100 md:hidden"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open sidebar</span>
              </button>
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="hidden md:inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-600 hover:bg-gray-100"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle sidebar</span>
              </button>
              <h1 className="ml-2 text-xl font-semibold text-gray-800">
                {pathname === "/dashboard" && "Dashboard"}
                {pathname === "/dashboard/live-stream" && "Live Stream"}
                {pathname === "/dashboard/violations" && "Violations"}
                {pathname === "/dashboard/vehicles" && "Vehicles"}
                {pathname === "/dashboard/cameras" && "Camera Management"}
                {pathname === "/dashboard/settings" && "Settings"}
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Button variant="ghost" size="icon">
                  <Bell className="h-5 w-5" />
                  {notifications > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-medium text-white">
                      {notifications}
                    </span>
                  )}
                </Button>
              </div>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* Main content area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 w-full">{children}</main>
      </div>
    </div>
  )
}

