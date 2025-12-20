"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CustomCalendarProps {
  selected?: Date
  onSelect?: (date: Date) => void
  fromYear?: number
  toYear?: number
}

export function CustomCalendar({
  selected,
  onSelect,
  fromYear = 1900,
  toYear = new Date().getFullYear(),
}: CustomCalendarProps) {
  const [currentDate, setCurrentDate] = useState(selected || new Date())

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ]

  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]

  const currentMonth = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1)
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0)
  const firstDayWeekday = firstDayOfMonth.getDay()
  const daysInMonth = lastDayOfMonth.getDate()

  const previousMonth = () => setCurrentDate(new Date(currentYear, currentMonth - 1, 1))
  const nextMonth = () => setCurrentDate(new Date(currentYear, currentMonth + 1, 1))

  const selectDate = (day: number) => {
    const selectedDate = new Date(currentYear, currentMonth, day)
    onSelect?.(selectedDate)
  }

  const isSelected = (day: number) =>
    selected &&
    selected.getDate() === day &&
    selected.getMonth() === currentMonth &&
    selected.getFullYear() === currentYear

  const isToday = (day: number) => {
    const today = new Date()
    return (
      today.getDate() === day &&
      today.getMonth() === currentMonth &&
      today.getFullYear() === currentYear
    )
  }

  // Generate calendar days
  const calendarDays = []
  const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate()
  for (let i = firstDayWeekday - 1; i >= 0; i--) {
    calendarDays.push({ day: prevMonthDays - i, isCurrentMonth: false })
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push({ day, isCurrentMonth: true })
  }
  const remainingCells = 42 - calendarDays.length
  for (let day = 1; day <= remainingCells; day++) {
    calendarDays.push({ day, isCurrentMonth: false })
  }

  return (
    <div className="theme-pickleball">
      <div className="bg-primary-foreground border border-primary/20 rounded-lg p-4 shadow-sm w-80">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={previousMonth}
            className="h-8 w-8 p-0 hover:bg-primary/20"
          >
            <ChevronLeft className="h-4 w-4 text-primary" />
          </Button>

          <div className="flex items-center gap-2">
            {/* Month dropdown */}
            <select
              value={months[currentMonth]}
              onChange={(e) => {
                const monthIndex = months.indexOf(e.target.value)
                setCurrentDate(new Date(currentYear, monthIndex, 1))
              }}
              className="text-sm font-medium bg-primary-foreground border border-primary/30 
              rounded px-2 py-0.5 h-7 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {months.map((month) => (
                <option key={month} value={month}>
                  {month}
                </option>
              ))}
            </select>

            {/* Year dropdown */}
            <select
              value={currentYear}
              onChange={(e) =>
                setCurrentDate(new Date(Number(e.target.value), currentMonth, 1))
              }
              className="text-sm font-medium bg-primary-foreground border border-primary/30 rounded px-2 py-0.5 h-7 focus:outline-none focus:ring-2 focus:ring-primary"
            
            >
                <div style={{ height: '28px', overflowY: 'scroll' }}>
              {Array.from({ length: toYear - fromYear + 1 }, (_, i) => fromYear + i).map(
                (year) => (
                  <option key={year} value={year} className="">
                    {year}
                  </option>
                )
              )}
              </div>
            </select>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={nextMonth}
            className="h-8 w-8 p-0 hover:bg-primary/20"
          >
            <ChevronRight className="h-4 w-4 text-primary" />
          </Button>
        </div>

        {/* Weekdays */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map((day) => (
            <div
              key={day}
              className="text-center text-xs font-medium text-gray-500 py-1"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map(({ day, isCurrentMonth }, index) => (
            <button
              key={index}
              onClick={() => isCurrentMonth && selectDate(day)}
              disabled={!isCurrentMonth}
              className={`h-8 w-8 text-sm rounded-md transition-colors
                ${
                  isCurrentMonth
                    ? "text-white/90 hover:bg-primary hover:text-primary-foreground cursor-pointer"
                    : "text-primary-foreground cursor-not-allowed"
                }
                ${isCurrentMonth && isSelected(day) ? "bg-primary text-white" : ""}
                ${
                  isCurrentMonth && isToday(day) && !isSelected(day)
                    ? "border bg-primary  border-primary/30 font-semibold"
                    : ""
                }
              `}
            >
              {day}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
