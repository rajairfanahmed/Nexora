"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import { DayPicker } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export type DatePickerProps = {
  date?: Date
  setDate: (date?: Date) => void
}

export function DatePicker({ date, setDate }: DatePickerProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          className={cn(
            "w-full justify-start text-left font-normal border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-xl h-11",
            !date && "text-white/40"
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {date ? format(date, "PPP") : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-2 bg-[#0A0A0A] border-white/10 shadow-2xl rounded-xl" align="start">
        <DayPicker
          mode="single"
          selected={date}
          onSelect={setDate}
          showOutsideDays
          captionLayout="dropdown"
          fromYear={2010}
          toYear={2030}
          className="p-1"
          classNames={{
             months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
             month: "space-y-4",
             caption: "flex justify-between pt-1 relative items-center px-1",
             caption_label: "hidden", // Hide default label to show dropdowns
             caption_dropdowns: "flex gap-2", 
             dropdown: "bg-[#0A0A0A] text-white border border-white/10 rounded-md p-1 text-sm focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer hover:bg-white/5 transition-colors",
             dropdown_month: "flex-1",
             dropdown_year: "",
             nav: "space-x-1 flex items-center",
             nav_button: cn(
               "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 hover:bg-white/10 rounded-md transition-all text-white border border-white/10"
             ),
             // Position nav arrows correctly
             nav_button_previous: "absolute left-1 border-0",
             nav_button_next: "absolute right-1 border-0",
             
             table: "w-full border-collapse space-y-1 mt-4",
             head_row: "flex",
             head_cell: "text-white/30 rounded-md w-9 font-normal text-[0.8rem] uppercase tracking-wider",
             row: "flex w-full mt-2",
             cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-white/5 [&:has([aria-selected])]:bg-white/10 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
             day: cn(
               "h-9 w-9 p-0 font-normal aria-selected:opacity-100 text-white/80 hover:bg-white/10 rounded-lg transition-all focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
             ),
             day_range_end: "day-range-end",
             day_selected:
               "bg-white text-black hover:bg-white/90 hover:text-black focus:bg-white focus:text-black rounded-lg shadow-lg font-bold",
             day_today: "bg-white/5 text-white border border-white/10 rounded-lg",
             day_outside:
               "day-outside text-white/20 opacity-50 aria-selected:bg-white/5 aria-selected:text-white/30 aria-selected:opacity-30",
             day_disabled: "text-white/10 opacity-50",
             day_range_middle:
               "aria-selected:bg-white/5 aria-selected:text-white",
             day_hidden: "invisible",
           }}
        />
      </PopoverContent>
    </Popover>
  )
}
