"use client"

import { CreditCard, Download, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function BillingPage() {
  return (
    <div className="space-y-12 pb-20">
      <header>
          <h1 className="text-3xl font-bold mb-2">Billing & Subscriptions</h1>
          <p className="text-white/50">Manage your payments and active plans.</p>
      </header>

      {/* Active Subscriptions */}
      <section className="space-y-6">
          <h2 className="text-xl font-bold">Active Subscriptions</h2>
          <div className="grid gap-4">
              {[
                  { name: "Aria Vance", tier: "VIP", price: "$15.00", cycle: "Monthly", next: "Feb 14, 2024" },
                  { name: "Code Weaver", tier: "Mentorship", price: "$50.00", cycle: "Monthly", next: "Feb 05, 2024" }
              ].map((sub, i) => (
                  <Card key={i} className="p-6 bg-white/5 border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                      <div>
                          <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-bold text-lg">{sub.name}</h3>
                              <Badge variant="secondary" className="bg-blue-500/20 text-blue-400 border-none">{sub.tier}</Badge>
                          </div>
                          <p className="text-sm text-white/50">
                              {sub.price}/{sub.cycle} • Next billing on {sub.next}
                          </p>
                      </div>
                      <div className="flex gap-3 w-full md:w-auto">
                          <Button variant="outline" className="flex-1 md:flex-none border-white/10 hover:bg-white/5">Change Tier</Button>
                          <Button variant="destructive" className="flex-1 md:flex-none bg-red-500/10 text-red-400 hover:bg-red-500/20 border-none">Cancel</Button>
                      </div>
                  </Card>
              ))}
          </div>
      </section>

      {/* Payment Method */}
      <section className="space-y-6">
          <h2 className="text-xl font-bold">Payment Method</h2>
          <Card className="p-6 bg-white/5 border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center">
                      <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                      <div className="font-medium">Visa ending in 4242</div>
                      <div className="text-sm text-white/50">Expires 12/28</div>
                  </div>
              </div>
              <Button variant="ghost" className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/10">Update</Button>
          </Card>
      </section>

      {/* Billing History */}
      <section className="space-y-6">
          <h2 className="text-xl font-bold">Billing History</h2>
          <Card className="bg-white/5 border-white/10 overflow-hidden">
              <Table>
                  <TableHeader className="bg-white/5">
                      <TableRow className="border-white/5 hover:bg-transparent">
                          <TableHead>Date</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Receipt</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {[1, 2, 3].map((i) => (
                          <TableRow key={i} className="border-white/5 hover:bg-white/5">
                              <TableCell className="text-white/70">Jan 14, 2024</TableCell>
                              <TableCell className="font-medium">Aria Vance - VIP Tier</TableCell>
                              <TableCell>$15.00</TableCell>
                              <TableCell>
                                  <Badge variant="outline" className="bg-green-500/10 text-green-400 border-green-500/20">Paid</Badge>
                              </TableCell>
                              <TableCell className="text-right">
                                  <Button size="icon" variant="ghost" className="h-8 w-8 text-white/40 hover:text-white">
                                      <Download className="w-4 h-4" />
                                  </Button>
                              </TableCell>
                          </TableRow>
                      ))}
                  </TableBody>
              </Table>
          </Card>
      </section>
    </div>
  )
}
