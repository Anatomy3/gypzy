"use client"

import { useMemo, useState } from "react"
import { Check, ChevronDown } from "lucide-react"

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command, CommandGroup, CommandItem, CommandList } from "@/components/ui/command"
import { cn } from "@/lib/utils"

type FilterOption = {
  id: string
  label: string
  description?: string
}

type ProductFilterControlProps = {
  value: string
  options: FilterOption[]
  onChange: (value: string) => void
  placeholder: string
  className?: string
}

export function ProductFilterControl({
  value,
  options,
  onChange,
  placeholder,
  className,
}: ProductFilterControlProps) {
  const [open, setOpen] = useState(false)

  const activeOption = useMemo(() => options.find((option) => option.id === value), [options, value])
  const activeLabel = activeOption?.label ?? placeholder

  const handleSelect = (nextValue: string) => {
    onChange(nextValue)
    setOpen(false)
  }

  return (
    <div className={cn("flex w-full flex-col gap-2 lg:w-auto", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className={cn(
              "flex h-11 min-w-[180px] items-center justify-between rounded-md border px-4 text-sm font-medium transition",
              "border-neutral-800 bg-white text-neutral-900 hover:border-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-800/30",
            )}
          >
            <span className="text-sm font-semibold text-neutral-900">{activeLabel}</span>
            <ChevronDown
              className={cn("h-4 w-4 text-neutral-600 transition-transform", open ? "rotate-180" : "rotate-0")}
              aria-hidden="true"
            />
          </button>
        </PopoverTrigger>
        <PopoverContent
          align="end"
          sideOffset={8}
          className="w-[220px] rounded-lg border border-neutral-800/80 bg-white p-0 shadow-lg"
        >
          <Command>
            <CommandList className="max-h-60 overflow-y-auto px-2 py-2">
              <CommandGroup className="space-y-1">
                {options.map((option) => (
                  <CommandItem
                    key={option.id}
                    value={option.id}
                    onSelect={handleSelect}
                    className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-neutral-700 transition-[transform,box-shadow] hover:bg-transparent focus:bg-transparent data-[selected=true]:bg-transparent"
                  >
                    <Check
                      className={cn(
                        "h-4 w-4 rounded-sm border border-neutral-400 text-transparent transition-all duration-150",
                        option.id === value ? "border-neutral-900 bg-neutral-900 text-white" : "bg-white",
                      )}
                    />
                    <span className={cn("text-sm", option.id === value ? "font-semibold text-neutral-900" : "text-neutral-700")}>
                      {option.label}
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  )
}
