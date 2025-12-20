"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { CustomCalendar } from "@/components/ui/custom-calendar"

type DateInputProps = {
  label: string
  name: string
  participantId?: string
  required?: boolean
  value?: string
  onChange?: (value: string) => void
}

export const DateInput = ({
  label,
  name,
  participantId = "participant1",
  required = false,
  value,
  onChange,
}: DateInputProps) => {
  const fieldName = `${participantId}.${name}`
  const [date, setDate] = useState<Date | undefined>(value ? new Date(value) : undefined)

  const handleSelect = (selected: Date | undefined) => {
    if (!selected) return
    setDate(selected)
    const formatted = format(selected, "yyyy-MM-dd") // keep same API format
    if (onChange) onChange(formatted)
  }

  return (
    <div>
      <label className="block mb-1 text-sm font-medium">{label}</label>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent hover:bg-transparent">
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date ? format(date, "PPP") : <span>Select Date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <CustomCalendar selected={date} onSelect={handleSelect} fromYear={1900} toYear={new Date().getFullYear()} />
        </PopoverContent>
      </Popover>

      {/* hidden input for API binding */}
      <input type="hidden" name={fieldName} value={date ? format(date, "dd-MM-yyyy") : ""} required={required} />
    </div>
  )
}
