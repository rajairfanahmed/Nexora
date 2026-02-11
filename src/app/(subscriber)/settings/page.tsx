"use client"

import { Camera, Moon, Globe, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function SettingsPage() {
  return (
    <div className="max-w-3xl space-y-12 pb-20">
      <header>
          <h1 className="text-3xl font-bold mb-2">Settings</h1>
          <p className="text-white/50">Manage your profile and preferences.</p>
      </header>

      {/* Profile */}
      <section className="space-y-6">
          <h2 className="text-xl font-bold">Public Profile</h2>
          <Card className="p-6 bg-white/5 border-white/10 space-y-6">
              <div className="flex items-center gap-6">
                  <div className="relative group">
                      <Avatar className="h-24 w-24">
                          <AvatarImage src="https://github.com/shadcn.png" />
                          <AvatarFallback>JD</AvatarFallback>
                      </Avatar>
                      <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                          <Camera className="w-6 h-6" />
                      </div>
                  </div>
                  <div>
                      <Button variant="outline" className="border-white/10">Change Avatar</Button>
                      <p className="text-xs text-white/30 mt-2">JPG, GIF or PNG. 1MB max.</p>
                  </div>
              </div>

              <div className="grid gap-4">
                  <div className="grid gap-2">
                      <Label htmlFor="name">Display Name</Label>
                      <Input id="name" defaultValue="John Doe" className="bg-black border-white/10" />
                  </div>
                   <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" defaultValue="john@example.com" disabled className="bg-black/50 border-white/5 text-white/50" />
                  </div>
              </div>
          </Card>
      </section>

      {/* Preferences */}
      <section className="space-y-6">
          <h2 className="text-xl font-bold">Preferences</h2>
          <Card className="p-6 bg-white/5 border-white/10 space-y-6">
              
              <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                      <Label className="text-base">Email Notifications</Label>
                      <p className="text-sm text-white/50">Receive emails about new content.</p>
                  </div>
                  <Switch defaultChecked />
              </div>

               <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                      <Label className="text-base">Billing Alerts</Label>
                      <p className="text-sm text-white/50">Receive receipts and billing issues.</p>
                  </div>
                  <Switch defaultChecked />
              </div>

              <div className="pt-4 border-t border-white/5 grid gap-4">
                  <div className="grid gap-2">
                       <Label>Language</Label>
                       <Select defaultValue="en">
                           <SelectTrigger className="bg-black border-white/10">
                               <SelectValue placeholder="Select language" />
                           </SelectTrigger>
                           <SelectContent>
                               <SelectItem value="en">English</SelectItem>
                               <SelectItem value="es">Spanish</SelectItem>
                               <SelectItem value="fr">French</SelectItem>
                           </SelectContent>
                       </Select>
                  </div>
                   <div className="grid gap-2">
                       <Label>Theme</Label>
                       <Select defaultValue="dark">
                           <SelectTrigger className="bg-black border-white/10">
                               <SelectValue placeholder="Select theme" />
                           </SelectTrigger>
                           <SelectContent>
                               <SelectItem value="dark">Dark</SelectItem>
                               <SelectItem value="light">Light</SelectItem>
                               <SelectItem value="system">System</SelectItem>
                           </SelectContent>
                       </Select>
                  </div>
              </div>

          </Card>
      </section>

       {/* Danger */ }
      <section className="space-y-6">
          <h2 className="text-xl font-bold text-red-500">Danger Zone</h2>
          <Card className="p-6 bg-red-500/5 border-red-500/10 flex items-center justify-between">
              <div>
                  <h3 className="font-semibold text-white">Delete Account</h3>
                  <p className="text-sm text-white/50">Permanently delete your account and all data.</p>
              </div>
              <Button variant="destructive">Delete Account</Button>
          </Card>
      </section>

    </div>
  )
}
