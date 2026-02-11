"use client"

import React from "react"
import { DollarSign, ArrowUpRight, Clock, CheckCircle } from "lucide-react"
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

export default function EarningsPage() {
  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Earnings</h1>
          <p className="text-white/50">Track your revenue and manage payouts.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-500 text-white gap-2">
            Request Payout
        </Button>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="p-8 bg-gradient-to-br from-blue-600/20 to-blue-900/10 border-blue-500/20 relative overflow-hidden">
               <div className="relative z-10">
                   <div className="text-blue-200 mb-2 font-medium flex items-center gap-2">
                       <DollarSign className="w-4 h-4" /> Available Balance
                   </div>
                   <div className="text-4xl font-bold text-white mb-4">$1,240.50</div>
                   <div className="text-sm text-blue-200/60">Minimum payout $50.00</div>
               </div>
               <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-[50px] -mr-10 -mt-10" />
          </Card>

           <Card className="p-8 bg-white/5 border-white/10">
               <div className="text-white/50 mb-2 font-medium flex items-center gap-2">
                   <Clock className="w-4 h-4" /> Pending Balance
               </div>
               <div className="text-4xl font-bold text-white mb-4">$345.00</div>
               <div className="text-sm text-white/30">Available in 2-3 rolling days</div>
          </Card>
      </div>

      {/* Transaction History */}
      <div className="space-y-4">
          <h2 className="text-xl font-bold">Transaction History</h2>
          <div className="rounded-xl border border-white/10 overflow-hidden">
             <Table>
                <TableHeader className="bg-white/5">
                    <TableRow className="border-white/10 hover:bg-white/5">
                        <TableHead className="text-white/60">Date</TableHead>
                        <TableHead className="text-white/60">Description</TableHead>
                        <TableHead className="text-white/60">Status</TableHead>
                        <TableHead className="text-white/60 text-right">Amount</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {[
                        { date: "Oct 28, 2024", desc: "Payout to Stripe Bank ****4242", status: "Processed", amount: "-$2,450.00", type: "out" },
                        { date: "Oct 27, 2024", desc: "Subscription - Tier 2 (Alex J.)", status: "Settled", amount: "+$15.00", type: "in" },
                        { date: "Oct 27, 2024", desc: "Subscription - Tier 1 (Mike T.)", status: "Settled", amount: "+$5.00", type: "in" },
                         { date: "Oct 26, 2024", desc: "One-time Tip", status: "Settled", amount: "+$50.00", type: "in" },
                    ].map((tx, i) => (
                        <TableRow key={i} className="border-white/5 hover:bg-white/[0.02]">
                            <TableCell className="text-white/50">{tx.date}</TableCell>
                            <TableCell className="font-medium text-white">{tx.desc}</TableCell>
                            <TableCell>
                                <Badge variant="outline" className={`border-none ${tx.status === 'Processed' ? 'text-blue-400 bg-blue-500/10' : 'text-green-400 bg-green-500/10'}`}>
                                    {tx.status}
                                </Badge>
                            </TableCell>
                            <TableCell className={`text-right font-mono ${tx.type === 'out' ? 'text-white/50' : 'text-green-400'}`}>
                                {tx.amount}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </div>
      </div>

    </div>
  )
}
