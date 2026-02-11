"use client"

import React from "react"
import { 
  DollarSign, 
  Clock, 
  CheckCircle, 
  XCircle,
  MoreVertical,
  Download
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const payouts = [
  { id: 1, creator: "Alex Johnson", amount: "$1,240.00", method: "Stripe", date: "Oct 28, 2024", status: "Pending" },
  { id: 2, creator: "Tech Reviews", amount: "$4,500.00", method: "PayPal", date: "Oct 27, 2024", status: "Processing" },
  { id: 3, creator: "Sarah Williams", amount: "$850.50", method: "Stripe", date: "Oct 26, 2024", status: "Completed" },
  { id: 4, creator: "Crypto King", amount: "$12,000.00", method: "Bank Transfer", date: "Oct 25, 2024", status: "Failed" },
  { id: 5, creator: "Gaming Hub", amount: "$320.00", method: "Stripe", date: "Oct 25, 2024", status: "Completed" },
]

export default function PayoutManagementPage() {
  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Payout Management</h1>
          <p className="text-white/50">Manage creator withdrawal requests.</p>
        </div>
        <Button variant="outline" className="border-white/10 gap-2">
            <Download className="w-4 h-4" /> Export Report
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-white/5 border-white/10 flex items-center gap-4">
            <div className="p-3 rounded-full bg-orange-500/10 text-orange-500">
                <Clock className="w-6 h-6" />
            </div>
            <div>
                <div className="text-2xl font-bold text-white">$5,740.00</div>
                <div className="text-xs text-white/50 uppercase tracking-wide">Pending Payouts</div>
            </div>
        </Card>
        <Card className="p-6 bg-white/5 border-white/10 flex items-center gap-4">
            <div className="p-3 rounded-full bg-blue-500/10 text-blue-500">
                <DollarSign className="w-6 h-6" />
            </div>
            <div>
                <div className="text-2xl font-bold text-white">$45,210.00</div>
                <div className="text-xs text-white/50 uppercase tracking-wide">Processed This Month</div>
            </div>
        </Card>
        <Card className="p-6 bg-white/5 border-white/10 flex items-center gap-4">
            <div className="p-3 rounded-full bg-red-500/10 text-red-500">
                <XCircle className="w-6 h-6" />
            </div>
            <div>
                <div className="text-2xl font-bold text-white">2</div>
                <div className="text-xs text-white/50 uppercase tracking-wide">Failed Transactions</div>
            </div>
        </Card>
      </div>

      <Tabs defaultValue="pending" className="w-full">
        <TabsList className="bg-white/5 border border-white/10 w-full md:w-auto p-1 mb-6">
            <TabsTrigger value="pending" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">Pending</TabsTrigger>
            <TabsTrigger value="processing" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">Processing</TabsTrigger>
            <TabsTrigger value="completed" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">Completed</TabsTrigger>
            <TabsTrigger value="failed" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">Failed</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="mt-0">
            <div className="rounded-xl border border-white/10 overflow-hidden bg-black/20">
                <Table>
                <TableHeader className="bg-white/5">
                    <TableRow className="border-white/10 hover:bg-white/5">
                    <TableHead className="text-white/60">Creator</TableHead>
                    <TableHead className="text-white/60">Amount</TableHead>
                    <TableHead className="text-white/60">Method</TableHead>
                    <TableHead className="text-white/60">Date Requested</TableHead>
                    <TableHead className="text-white/60">Status</TableHead>
                    <TableHead className="text-white/60 text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {payouts.map((payout) => (
                    <TableRow key={payout.id} className="border-white/5 hover:bg-white/[0.02]">
                        <TableCell className="font-medium text-white">{payout.creator}</TableCell>
                        <TableCell className="font-mono text-white/80">{payout.amount}</TableCell>
                        <TableCell className="text-white/70">{payout.method}</TableCell>
                        <TableCell className="text-white/50">{payout.date}</TableCell>
                        <TableCell>
                            <Badge variant="outline" className={`border-none ${
                                payout.status === 'Completed' ? 'text-green-400 bg-green-500/10' : 
                                payout.status === 'Processing' ? 'text-blue-400 bg-blue-500/10' : 
                                payout.status === 'Failed' ? 'text-red-400 bg-red-500/10' : 
                                'text-orange-400 bg-orange-500/10'
                            }`}>
                                {payout.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-white/50 hover:text-white">
                                    <MoreVertical className="w-4 h-4" />
                                </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="bg-[#1A1A1A] border-white/10 text-white">
                                    <DropdownMenuItem className="hover:bg-white/10 cursor-pointer">View Details</DropdownMenuItem>
                                    <DropdownMenuItem className="hover:bg-white/10 cursor-pointer text-green-400 focus:text-green-400">Approve Payout</DropdownMenuItem>
                                    <DropdownMenuItem className="hover:bg-white/10 cursor-pointer text-red-400 focus:text-red-400">Reject Request</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </div>
        </TabsContent>
        {/* Simplified TabsContent placeholders for other tabs to avoid duplication in this example */}
        <TabsContent value="processing"><div className="p-8 text-center text-white/30 border border-white/10 rounded-xl">Processing Payouts View</div></TabsContent>
        <TabsContent value="completed"><div className="p-8 text-center text-white/30 border border-white/10 rounded-xl">Completed Payouts History View</div></TabsContent>
        <TabsContent value="failed"><div className="p-8 text-center text-white/30 border border-white/10 rounded-xl">Failed Payouts View</div></TabsContent>
      </Tabs>
      
    </div>
  )
}
