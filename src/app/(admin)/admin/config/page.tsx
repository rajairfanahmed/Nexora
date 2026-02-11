"use client"

import React from "react"
import { 
  Plus, 
  Trash2, 
  Edit2,
  Save,
  Shield,
  Layers
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
export default function PlatformConfigPage() {
  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Platform Configuration</h1>
          <p className="text-white/50">Manage default tiers, fees, and system settings.</p>
        </div>
        <Button className="bg-red-600 hover:bg-red-500 text-white gap-2">
            <Save className="w-4 h-4" /> Save Changes
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Settings Column */}
          <div className="lg:col-span-2 space-y-8">
              
              {/* Default Tiers Config */}
              <div className="space-y-4">
                  <div className="flex items-center justify-between">
                     <h2 className="text-xl font-bold text-white flex items-center gap-2"><Layers className="w-5 h-5"/> Default Creator Tiers</h2>
                     <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5"><Plus className="w-4 h-4 mr-2"/> Add Tier</Button>
                  </div>
                  
                  {[
                      { name: "Free Tier", price: 0, desc: "Basic access to free content" },
                      { name: "Supporter", price: 5, desc: "Early access + Supporter badge" },
                      { name: "Super Fan", price: 15, desc: "Exclusive content + Private discord" },
                  ].map((tier, i) => (
                    <Card key={i} className="p-6 bg-white/5 border-white/10">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-lg text-white">{tier.name}</h3>
                                <p className="text-sm text-white/50">{tier.desc}</p>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-white/50 hover:text-white"><Edit2 className="w-4 h-4"/></Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-white/50 hover:text-red-500"><Trash2 className="w-4 h-4"/></Button>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div>
                                <Label className="text-xs text-white/40 uppercase">Base Price</Label>
                                <Input className="bg-black/20 border-white/10 w-32 mt-1" defaultValue={tier.price} type="number" />
                            </div>
                             <div className="flex-1">
                                <Label className="text-xs text-white/40 uppercase">Features</Label>
                                <Input className="bg-black/20 border-white/10 w-full mt-1" placeholder="Comma separated features..." defaultValue="Ad-free, Badge" />
                            </div>
                        </div>
                    </Card>
                  ))}
              </div>

              {/* Content Settings */}
              <div className="space-y-4">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2"><Shield className="w-5 h-5"/> Content & Uploads</h2>
                  <Card className="p-6 bg-white/5 border-white/10 space-y-6">
                      <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                              <Label className="text-base text-white">Enable Video Uploads</Label>
                              <p className="text-sm text-white/50">Allow creators to upload video content</p>
                          </div>
                          <Switch checked={true} />
                      </div>
                      <Separator className="bg-white/5"/>
                      <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                              <Label className="text-base text-white">Enable Article Publishing</Label>
                              <p className="text-sm text-white/50">Allow creators to publish blog posts/articles</p>
                          </div>
                          <Switch checked={true} />
                      </div>
                      <Separator className="bg-white/5"/>
                      <div className="space-y-2">
                           <Label className="text-base text-white">Max File Size (MB)</Label>
                           <Input className="bg-black/20 border-white/10 max-w-xs" defaultValue="5000" />
                           <p className="text-xs text-white/40">Set the maximum upload size for any single file.</p>
                      </div>
                  </Card>
              </div>

          </div>

          {/* Side Settings Column */}
          <div className="space-y-8">
              
              {/* Platform Fees */}
              <Card className="p-6 bg-gradient-to-br from-red-900/10 to-transparent border-red-500/20 border">
                  <h3 className="font-bold text-lg text-white mb-4">Platform Economics</h3>
                  <div className="space-y-4">
                      <div className="space-y-2">
                           <Label className="text-white">Platform Fee (%)</Label>
                           <Input className="bg-black/20 border-red-500/30 text-white font-mono text-lg" defaultValue="5.0" />
                           <p className="text-xs text-white/50">Percentage taken from every transaction.</p>
                      </div>
                      <Separator className="bg-white/5"/>
                      <div className="space-y-2">
                           <Label className="text-white">Stripe Connect Fee (%)</Label>
                           <Input className="bg-black/20 border-white/10 text-white font-mono" defaultValue="2.9" disabled />
                           <p className="text-xs text-white/30">Standard processing fee (managed by Stripe).</p>
                      </div>
                  </div>
              </Card>

              {/* Maintenance Mode */}
              <Card className="p-6 bg-yellow-500/5 border border-yellow-500/20">
                  <h3 className="font-bold text-lg text-yellow-500 mb-2">Danger Zone</h3>
                  <div className="flex items-center justify-between mt-4">
                      <div className="space-y-0.5">
                          <Label className="text-white">Maintenance Mode</Label>
                          <p className="text-xs text-white/50">Disable platform access</p>
                      </div>
                      <Switch />
                  </div>
              </Card>

          </div>
      </div>
    </div>
  )
}
