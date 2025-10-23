"use client"

import { useState } from "react"
import DashboardLayout from "@/components/Dashboard/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Download, Filter, Search } from "lucide-react"

// Mock violation data
const violationsData = [
  {
    id: "V001",
    vehicleNumber: "KA-01-AB-1234",
    type: "No Helmet",
    location: "Main Junction",
    timestamp: "2023-04-06T08:30:00",
    status: "Pending",
    severity: "high",
    image: "/placeholder.svg?height=80&width=120",
  },
  {
    id: "V002",
    vehicleNumber: "KA-02-CD-5678",
    type: "Wrong Direction",
    location: "Highway Entrance",
    timestamp: "2023-04-06T09:15:00",
    status: "Notified",
    severity: "medium",
    image: "/placeholder.svg?height=80&width=120",
  },
  {
    id: "V003",
    vehicleNumber: "KA-03-EF-9012",
    type: "Red Light",
    location: "City Center",
    timestamp: "2023-04-06T10:45:00",
    status: "Processed",
    severity: "high",
    image: "/placeholder.svg?height=80&width=120",
  },
  {
    id: "V004",
    vehicleNumber: "KA-04-GH-3456",
    type: "Speeding",
    location: "School Zone",
    timestamp: "2023-04-06T11:30:00",
    status: "Pending",
    severity: "medium",
    image: "/placeholder.svg?height=80&width=120",
  },
  {
    id: "V005",
    vehicleNumber: "KA-05-IJ-7890",
    type: "No Helmet",
    location: "Market Area",
    timestamp: "2023-04-06T12:15:00",
    status: "Notified",
    severity: "high",
    image: "/placeholder.svg?height=80&width=120",
  },
  {
    id: "V006",
    vehicleNumber: "KA-06-KL-1234",
    type: "Wrong Direction",
    location: "Main Junction",
    timestamp: "2023-04-06T13:00:00",
    status: "Processed",
    severity: "medium",
    image: "/placeholder.svg?height=80&width=120",
  },
  {
    id: "V007",
    vehicleNumber: "KA-07-MN-5678",
    type: "Red Light",
    location: "Highway Entrance",
    timestamp: "2023-04-06T14:30:00",
    status: "Pending",
    severity: "high",
    image: "/placeholder.svg?height=80&width=120",
  },
  {
    id: "V008",
    vehicleNumber: "KA-08-OP-9012",
    type: "Speeding",
    location: "City Center",
    timestamp: "2023-04-06T15:45:00",
    status: "Notified",
    severity: "medium",
    image: "/placeholder.svg?height=80&width=120",
  },
]

export default function ViolationsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  // Filter violations based on search and filters
  const filteredViolations = violationsData.filter((violation) => {
    const matchesSearch =
      violation.vehicleNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      violation.id.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesType = typeFilter === "all" || violation.type === typeFilter
    const matchesStatus = statusFilter === "all" || violation.status === statusFilter

    return matchesSearch && matchesType && matchesStatus
  })

  // Paginate the filtered results
  const paginatedViolations = filteredViolations.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const totalPages = Math.ceil(filteredViolations.length / itemsPerPage)

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date)
  }

  return (
    <DashboardLayout>
      <div className="grid gap-6 w-full">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight">Traffic Violations</h2>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Violation Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col space-y-4">
              {/* Search and filters */}
              <div className="flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-2">
                <div className="relative flex-1">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search by vehicle number or ID..."
                    className="pl-8"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <div className="flex space-x-2">
                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="w-[180px]">
                      <div className="flex items-center">
                        <Filter className="mr-2 h-4 w-4" />
                        <SelectValue placeholder="Violation Type" />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="No Helmet">No Helmet</SelectItem>
                      <SelectItem value="Wrong Direction">Wrong Direction</SelectItem>
                      <SelectItem value="Red Light">Red Light</SelectItem>
                      <SelectItem value="Speeding">Speeding</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[180px]">
                      <div className="flex items-center">
                        <Filter className="mr-2 h-4 w-4" />
                        <SelectValue placeholder="Status" />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Notified">Notified</SelectItem>
                      <SelectItem value="Processed">Processed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Violations table */}
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Image</TableHead>
                      <TableHead>Vehicle Number</TableHead>
                      <TableHead>Violation</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedViolations.length > 0 ? (
                      paginatedViolations.map((violation) => (
                        <TableRow key={violation.id}>
                          <TableCell className="font-medium">{violation.id}</TableCell>
                          <TableCell>
                            <div className="relative h-12 w-20 overflow-hidden rounded-md">
                              <img
                                src={violation.image || "/placeholder.svg"}
                                alt={`Violation ${violation.id}`}
                                className="h-full w-full object-cover"
                              />
                              {violation.severity === "high" && (
                                <div className="absolute top-0 right-0 p-0.5 bg-red-500 rounded-bl-md">
                                  <AlertTriangle className="h-3 w-3 text-white" />
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{violation.vehicleNumber}</TableCell>
                          <TableCell>
                            <Badge variant={violation.severity === "high" ? "destructive" : "outline"}>
                              {violation.type}
                            </Badge>
                          </TableCell>
                          <TableCell>{violation.location}</TableCell>
                          <TableCell>{formatDate(violation.timestamp)}</TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className={
                                violation.status === "Pending"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : violation.status === "Notified"
                                    ? "bg-blue-100 text-blue-800"
                                    : "bg-green-100 text-green-800"
                              }
                            >
                              {violation.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={7} className="h-24 text-center">
                          No violations found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {filteredViolations.length > 0 && (
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        // disabled={currentPage === 1}
                      />
                    </PaginationItem>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <PaginationItem key={page}>
                        <PaginationLink onClick={() => setCurrentPage(page)} isActive={currentPage === page}>
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ))}

                    <PaginationItem>
                      <PaginationNext
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                        // disabled={currentPage === totalPages}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

