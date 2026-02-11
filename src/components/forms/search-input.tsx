"use client"

import * as React from "react"
import { Search, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"

interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
    onSearch?: (value: string) => void
    debounceTime?: number
}

const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, onSearch, debounceTime = 300, ...props }, ref) => {
    const [value, setValue] = React.useState("")
    const [isOpen, setIsOpen] = React.useState(false)

    React.useEffect(() => {
        const handler = setTimeout(() => {
            if (onSearch) onSearch(value)
        }, debounceTime)

        return () => clearTimeout(handler)
    }, [value, debounceTime, onSearch])

    const handleClear = () => {
        setValue("")
        if (onSearch) onSearch("")
    }

    return (
      <div className={cn("relative group", className)}>
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30 group-focus-within:text-white transition-colors" />
        <Input
            ref={ref}
            value={value}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
            className="pl-10 pr-10 rounded-xl bg-white/[0.03] border-white/5 focus-visible:border-white/20 focus-visible:ring-1 focus-visible:ring-white/10 hover:bg-white/5 transition-all text-white placeholder:text-white/30 h-11"
            {...props}
        />
        {value && (
            <button
                onClick={handleClear}
                className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 rounded-full flex items-center justify-center text-text-muted hover:text-white hover:bg-white/10 transition-all"
            >
                <X className="h-3 w-3" />
            </button>
        )}
      </div>
    )
  }
)
SearchInput.displayName = "SearchInput"

export { SearchInput }
