"use client"

import React from "react"
import { Camera, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function CreatorSettingsPage() {
  return (
    <div className="max-w-3xl pb-20 space-y-8">
      <div>
         <h1 className="text-3xl font-bold tracking-tight">Creator Settings</h1>
         <p className="text-white/50">Manage your profile and creator preferences.</p>
      </div>

      <Card className="p-6 bg-white/5 border-white/10 space-y-6">
          <h2 className="text-xl font-bold">Public Profile</h2>
          
          <div className="flex items-center gap-6">
               <div className="relative group cursor-pointer">
                   <Avatar className="h-24 w-24 border-2 border-white/10">
                       <AvatarImage src="https://github.com/shadcn.png" />
                       <AvatarFallback>CN</AvatarFallback>
                   </Avatar>
                   <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <Camera className="w-6 h-6 text-white" />
                   </div>
               </div>
               <div>
                   <Button variant="outline" className="border-white/10">Change Avatar</Button>
               </div>
          </div>

          <div className="space-y-4">
              <div className="grid gap-2">
                  <Label>Channel Name</Label>
                  <Input defaultValue="Code with Alex" className="bg-black/20 border-white/10" />
              </div>
              <div className="grid gap-2">
                  <Label>Bio</Label>
                  <Textarea defaultValue="Teaching code and design." className="bg-black/20 border-white/10 min-h-[100px]" />
              </div>
              <div className="grid gap-2">
                  <Label>Categories</Label>
                  <Input defaultValue="Technology, Education" className="bg-black/20 border-white/10" />
              </div>
          </div>
          
          <div className="pt-4 flex justify-end">
              <Button className="bg-blue-600 hover:bg-blue-500 text-white gap-2">
                  <Save className="w-4 h-4" /> Save Changes
              </Button>
          </div>
      </Card>

      <Card className="p-6 bg-white/5 border-white/10 space-y-6">
          <h2 className="text-xl font-bold">Subscription Tiers</h2>
          <p className="text-sm text-white/50">Manage your pricing plans.</p>
          
          <div className="grid gap-4">
              {[
                  { name: "Supporter", price: "$5.00", active: true },
                  { name: "VIP", price: "$15.00", active: true },
              ].map((tier, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-black/20">
                      <div>
                          <div className="font-bold text-lg">{tier.name}</div>
                          <div className="text-sm text-white/50">{tier.price} / month</div>
                      </div>
                      <Button variant="ghost" className="text-blue-400 hover:text-blue-300">Edit</Button>
                  </div>
              ))}
              <Button variant="outline" className="border-dashed border-white/20 text-white/50 hover:text-white h-12">
                  + Add New Tier
              </Button>
          </div>
      </Card>

    </div>
  )
}
