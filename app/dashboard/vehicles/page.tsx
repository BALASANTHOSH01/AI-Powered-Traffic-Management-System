"use client"

import { useState } from "react"
import DashboardLayout from "@/components/Dashboard/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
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
import { Car, Download, ExternalLink, Phone, Search, User } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock vehicle data
const vehiclesData = [
  {
    id: "VEH001",
    vehicleNumber: "KA-01-AB-1234",
    ownerName: "John Doe",
    contactNumber: "+91 9876543210",
    vehicleType: "Two Wheeler",
    registrationDate: "2021-05-15",
    violationCount: 3,
    status: "Active",
  },
  {
    id: "VEH002",
    vehicleNumber: "KA-02-CD-5678",
    ownerName: "Jane Smith",
    contactNumber: "+91 9876543211",
    vehicleType: "Four Wheeler",
    registrationDate: "2020-08-22",
    violationCount: 1,
    status: "Active",
  },
  {
    id: "VEH003",
    vehicleNumber: "KA-03-EF-9012",
    ownerName: "Robert Johnson",
    contactNumber: "+91 9876543212",
    vehicleType: "Two Wheeler",
    registrationDate: "2022-01-10",
    violationCount: 5,
    status: "Active",
  },
  {
    id: "VEH004",
    vehicleNumber: "KA-04-GH-3456",
    ownerName: "Emily Davis",
    contactNumber: "+91 9876543213",
    vehicleType: "Four Wheeler",
    registrationDate: "2019-11-05",
    violationCount: 0,
    status: "Active",
  },
  {
    id: "VEH005",
    vehicleNumber: "KA-05-IJ-7890",
    ownerName: "Michael Wilson",
    contactNumber: "+91 9876543214",
    vehicleType: "Two Wheeler",
    registrationDate: "2021-07-18",
    violationCount: 2,
    status: "Active",
  },
  {
    id: "VEH006",
    vehicleNumber: "KA-06-KL-1234",
    ownerName: "Sarah Brown",
    contactNumber: "+91 9876543215",
    vehicleType: "Four Wheeler",
    registrationDate: "2020-03-30",
    violationCount: 1,
    status: "Inactive",
  },
  {
    id: "VEH007",
    vehicleNumber: "KA-07-MN-5678",
    ownerName: "David Miller",
    contactNumber: "+91 9876543216",
    vehicleType: "Two Wheeler",
    registrationDate: "2022-02-14",
    violationCount: 4,
    status: "Active",
  },
  {
    id: "VEH008",
    vehicleNumber: "KA-08-OP-9012",
    ownerName: "Jennifer Taylor",
    contactNumber: "+91 9876543217",
    vehicleType: "Four Wheeler",
    registrationDate: "2019-09-25",
    violationCount: 2,
    status: "Active",
  },
]

export default function VehiclesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  // Filter vehicles based on search
  const filteredVehicles = vehiclesData.filter((vehicle) => {
    const searchLower = searchQuery.toLowerCase()
    return (
      vehicle.vehicleNumber.toLowerCase().includes(searchLower) ||
      vehicle.ownerName.toLowerCase().includes(searchLower) ||
      vehicle.contactNumber.includes(searchQuery)
    )
  })

  // Paginate the filtered results
  const paginatedVehicles = filteredVehicles.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const totalPages = Math.ceil(filteredVehicles.length / itemsPerPage)

  // Format date for display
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
          <h2 className="text-3xl font-bold tracking-tight">Registered Vehicles</h2>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>

        <Tabs defaultValue="all">
          <div className="flex items-center justify-between mb-4">
            <TabsList>
              <TabsTrigger value="all">All Vehicles</TabsTrigger>
              <TabsTrigger value="two-wheeler">Two Wheelers</TabsTrigger>
              <TabsTrigger value="four-wheeler">Four Wheelers</TabsTrigger>
              <TabsTrigger value="violations">With Violations</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="all">
            <Card>
              <CardHeader>
                <CardTitle>Vehicle Records</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col space-y-4">
                  {/* Search */}
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Search by vehicle number, owner, or contact..."
                      className="pl-8"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  {/* Vehicles table */}
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Vehicle Number</TableHead>
                          <TableHead>Owner</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Registration Date</TableHead>
                          <TableHead>Violations</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {paginatedVehicles.length > 0 ? (
                          paginatedVehicles.map((vehicle) => (
                            <TableRow key={vehicle.id}>
                              <TableCell className="font-medium">{vehicle.vehicleNumber}</TableCell>
                              <TableCell>
                                <div className="flex items-center">
                                  <User className="mr-2 h-4 w-4 text-muted-foreground" />
                                  {vehicle.ownerName}
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center">
                                  <Phone className="mr-2 h-4 w-4 text-muted-foreground" />
                                  {vehicle.contactNumber}
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center">
                                  <Car className="mr-2 h-4 w-4 text-muted-foreground" />
                                  {vehicle.vehicleType}
                                </div>
                              </TableCell>
                              <TableCell>{formatDate(vehicle.registrationDate)}</TableCell>
                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className={
                                    vehicle.violationCount > 3
                                      ? "bg-red-100 text-red-800"
                                      : vehicle.violationCount > 0
                                        ? "bg-yellow-100 text-yellow-800"
                                        : "bg-green-100 text-green-800"
                                  }
                                >
                                  {vehicle.violationCount}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className={
                                    vehicle.status === "Active"
                                      ? "bg-green-100 text-green-800"
                                      : "bg-gray-100 text-gray-800"
                                  }
                                >
                                  {vehicle.status}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Button variant="ghost" size="icon" asChild>
                                  <a href={`/dashboard/vehicles/${vehicle.id}`}>
                                    <ExternalLink className="h-4 w-4" />
                                    <span className="sr-only">View details</span>
                                  </a>
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={8} className="h-24 text-center">
                              No vehicles found.
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Pagination */}
                  {filteredVehicles.length > 0 && (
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
          </TabsContent>

          <TabsContent value="two-wheeler">
            <Card>
              <CardContent className="p-6">
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  Two wheeler data will be filtered here
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="four-wheeler">
            <Card>
              <CardContent className="p-6">
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  Four wheeler data will be filtered here
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="violations">
            <Card>
              <CardContent className="p-6">
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  Vehicles with violations will be filtered here
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

