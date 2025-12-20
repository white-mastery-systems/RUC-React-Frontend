"use client"
import React, { useState, useEffect, useRef } from "react"
import Footer from "../footer/page"
import Header from "../header/page"
import { Button } from "@/components/ui/button"
import axios from "axios"
import toast, { Toaster } from "react-hot-toast"
import SignatureCanvas from "react-signature-canvas"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ChevronDown, Search } from "lucide-react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react"
import { format } from "date-fns"

const CATEGORIES = ["Men's Singles", "Women's Singles", "Men's Doubles", "Women's Doubles", "Mixed Doubles"]

const DOUBLES_CATEGORIES = ["Men's Doubles", "Women's Doubles", "Mixed Doubles"]

// Category mapping for API
const CATEGORY_MAPPING = {
  "Men's Singles": "mensingles",
  "Women's Singles": "womensingles",
  "Men's Doubles": "mendoubles",
  "Women's Doubles": "womendoubles",
  "Mixed Doubles": "mixeddoubles",
}

// Add this helper function above your RegisterLayout
function getParticipantConfig(selectedCategories: string[]) {
  // Default: Men's Singles
  if (selectedCategories.length === 1) {
    switch (selectedCategories[0]) {
      case "Men's Singles":
        return [{ label: "Participant 1", game: "(Men's Singles - Male)", gender: "Male" }]
      case "Women's Singles":
        return [{label: "Participant 1", game:"(Women's Singles - Female)", gender: "Female"}]
      case "Men's Doubles":
        return [
          { label: "Participant 1", game: "(Men's Doubles - Male)", gender: "Male" },
          { label: "Participant 2", game: "(Men's Doubles - Male)", gender: "Male" },
        ]
      case "Women's Doubles":
        return [
          {label: "Participant 1", game: "(Women's Doubles - Female)", gender: "Female"},
          {label: "Participant 2", game: "(Women's Doubles - Female)", gender: "Female"},
        ]
      case "Mixed Doubles":
        return [
          { label: "Participant 1", game: "(Mixed Doubles - Male)", gender: "Male" },
          { label: "Participant 2", game: "(Mixed Doubles - Female)", gender: "Female" },
        ]
    }
  }

  // Two categories
  if (selectedCategories.length === 2) {
    if (selectedCategories.includes("Men's Singles") && selectedCategories.includes("Men's Doubles")) {
      return [
        { label: "Participant 1", game: "(Men's Singles & Men's Doubles - Male)", gender: "Male" },
        { label: "Participant 2", game: "(Men's Doubles - Male)", gender: "Male" },
      ]
    }
    if (selectedCategories.includes("Men's Singles") && selectedCategories.includes("Mixed Doubles")) {
      return [
        { label: "Participant 1", game:"(Men's Singles & Mixed Doubles - Male)", gender: "Male" },
        { label: "Participant 2", game:"(Mixed Doubles - Female)", gender: "Female" },
      ]
    }
    if (selectedCategories.includes("Women's Singles") && selectedCategories.includes("Women's Doubles")) {
      return [
        { label: "Participant 1", game:"(Women's Singles & Women's Doubles - Female)", gender: "Female" },
        { label: "Participant 2", game:"(Women's Doubles - Female)", gender: "Female" },
      ]
    }
    if (selectedCategories.includes("Women's Singles") && selectedCategories.includes("Mixed Doubles")) {
      return [
        { label: "Participant 1", game: "(Women's Singles & Mixed Doubles - Female)", gender: "Female" },
        { label: "Participant 2", game: "(Mixed Doubles - Male)", gender: "Male" },
      ]
    }
    if (selectedCategories.includes("Men's Doubles") && selectedCategories.includes("Mixed Doubles")) {
      return [
        {label: "Participant 1", game:"(Men's Doubles & Mixed Doubles - Male)",  gender: "Male"},
        { label: "Participant 2", game:"(Men's Doubles - Male)", gender: "Male" },
        { label: "Participant 3", game:"(Mixed Doubles - Female)", gender: "Female" },
      ]
    }
    if (selectedCategories.includes("Women's Doubles") && selectedCategories.includes("Mixed Doubles")) {
      return [
        {label: "Participant 1", game: "(Women's Doubles & Mixed Doubles - Female)", gender: "Female"},
        { label: "Participant 2", game: "(Women's Doubles - Female)", gender: "Female" },
        { label: "Participant 3", game: "(Mixed Doubles - Male)", gender: "Male" },
      ]
    }
  }

  // Three categories
if (selectedCategories.length === 3) {
  if (
    selectedCategories.includes("Men's Singles") &&
    selectedCategories.includes("Men's Doubles") &&
    selectedCategories.includes("Mixed Doubles")
  ) {
    return [
      {label: "Participant 1", game:"(Men's Singles, Men's Doubles & Mixed Doubles - Male)", gender: "Male"},
      { label: "Participant 2", game: "(Men's Doubles - Male)", gender: "Male" },
      { label: "Participant 3", game:"(Mixed Doubles - Female)", gender: "Female" },
    ]
  }

  if (
    selectedCategories.includes("Women's Singles") &&
    selectedCategories.includes("Women's Doubles") &&
    selectedCategories.includes("Mixed Doubles")
  ) {
    return [
      {label: "Participant 1", game: "(Women's Singles, Women's Doubles & Mixed Doubles - Female)", gender: "Female"},
      { label: "Participant 2", game:"(Women's Doubles - Female)", gender: "Female" },
      { label: "Participant 3", game: "(Mixed Doubles - Male)", gender: "Male" },
    ]
  }
}


  // Default fallback
  return [{ label: "Participant 1", gender: "", game: "" }]
}

const CustomCalendar = ({
  selected,
  onSelect,
  fromYear = 1900,
  toYear = new Date().getFullYear(),
}: {
  selected?: Date
  onSelect?: (date: Date) => void
  fromYear?: number
  toYear?: number
}) => {
  const [currentDate, setCurrentDate] = useState(selected || new Date())
  const [showMonthDropdown, setShowMonthDropdown] = useState(false)
  const [showYearDropdown, setShowYearDropdown] = useState(false)

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]

  const currentMonth = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1)
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0)
  const firstDayWeekday = firstDayOfMonth.getDay()
  const daysInMonth = lastDayOfMonth.getDate()

  const previousMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1))
  }

  const selectDate = (day: number) => {
    const selectedDate = new Date(currentYear, currentMonth, day)
    onSelect?.(selectedDate)
  }

  const isSelected = (day: number) => {
    if (!selected) return false
    return selected.getDate() === day && selected.getMonth() === currentMonth && selected.getFullYear() === currentYear
  }

  const isToday = (day: number) => {
    const today = new Date()
    return today.getDate() === day && today.getMonth() === currentMonth && today.getFullYear() === currentYear
  }

  // Generate calendar days
  const calendarDays = []

  // Previous month's trailing days
  const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate()
  for (let i = firstDayWeekday - 1; i >= 0; i--) {
    calendarDays.push({
      day: prevMonthDays - i,
      isCurrentMonth: false,
      isPrevMonth: true,
    })
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push({
      day,
      isCurrentMonth: true,
      isPrevMonth: false,
    })
  }

  // Next month's leading days
  const remainingCells = 42 - calendarDays.length
  for (let day = 1; day <= remainingCells; day++) {
    calendarDays.push({
      day,
      isCurrentMonth: false,
      isPrevMonth: false,
    })
  }

  return (
    <div className="theme-pickleball">
    <div className="bg-primary-foreground  rounded-lg p-4 shadow-lg w-80">
      {/* Header with navigation */}
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={previousMonth}
          className="h-8 w-8 p-0 hover:bg-gray-100 text-gray-600 hover:text-primary-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              onClick={() => {
                setShowMonthDropdown(!showMonthDropdown)
                setShowYearDropdown(false)
              }}
              className="text-sm font-medium bg-white text-gray-900 border border-gray-200 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary flex items-center gap-1"
            >
              {months[currentMonth]}
              <ChevronDown className="h-3 w-3" />
            </button>
            {showMonthDropdown && (
              <div className="absolute top-full left-0 mt-1 bg-primary border border-primary rounded shadow-lg z-50 w-full max-h-32 overflow-y-auto">
                {months.map((month, index) => (
                  <button
                    key={month}
                    onClick={() => {
                      setCurrentDate(new Date(currentYear, index, 1))
                      setShowMonthDropdown(false)
                    }}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-primary-foreground text-black hover:text-white transition-colors"
                  >
                    {month}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => {
                setShowYearDropdown(!showYearDropdown)
                setShowMonthDropdown(false)
              }}
              className="text-sm font-medium bg-white text-gray-900 border border-gray-200 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary flex items-center gap-1"
            >
              {currentYear}
              <ChevronDown className="h-3 w-3" />
            </button>
            {showYearDropdown && (
              <div className="absolute top-full left-0 mt-1 bg-primary border border-primary rounded shadow-lg z-50 w-full max-h-32 overflow-y-auto">
                {Array.from({ length: toYear - fromYear + 1 }, (_, i) => fromYear + i)
                  .reverse()
                  .map((year) => (
                    <button
                      key={year}
                      onClick={() => {
                        setCurrentDate(new Date(year, currentMonth, 1))
                        setShowYearDropdown(false)
                      }}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-primary-foreground text-black hover:text-white transition-colors"
                    >
                      {year}
                    </button>
                  ))}
              </div>
            )}
          </div>
        </div>

        <Button variant="ghost" size="sm" onClick={nextMonth} className="h-8 w-8 p-0 hover:bg-gray-100 text-gray-600 hover:text-primary-foreground">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Week days header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((calendarDay, index) => {
          const { day, isCurrentMonth } = calendarDay

          return (
            <button
              key={index}
              onClick={() => isCurrentMonth && selectDate(day)}
              disabled={!isCurrentMonth}
              className={`
                h-9 w-9 text-sm rounded-md transition-colors font-normal
                ${
                  isCurrentMonth ? "text-white hover:text-primary-foreground hover:bg-primary cursor-pointer" : "text-gray-300 cursor-not-allowed"
                }
                ${isCurrentMonth && isSelected(day) ? "bg-black text-white hover:bg-black font-medium" : ""}
                ${isCurrentMonth && isToday(day) && !isSelected(day) ? "border border-primary font-medium text-primary-foreground" : ""}
              `}
            >
              {day}
            </button>
          )
        })}
      </div>
    </div>
    </div>
  )
}

export default function RegisterLayout() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [duprRating, setDuprRating] = useState("")
  const router = useRouter()

  // State to persist form data across category changes
  const [persistedFormData, setPersistedFormData] = useState<{
    [key: string]: any
  }>({})

  const [countryOptions, setCountryOptions] = useState<{ value: string; label: string; flag: string }[]>([])
  const [countryCodeOptions, setCountryCodeOptions] = useState<
    {
      value: string
      label: string
      code: string
      uniqueKey: string
      flag: string
      name: string
    }[]
  >([])
  const [isLoadingCountries, setIsLoadingCountries] = useState(true)

  // Add state for signature modal and signature data
  const [signatureData, setSignatureData] = useState<{
    data: string
    date: string
  } | null>(null)

  useEffect(() => {
    const fetchCountries = async () => {
      // Don't fetch if already loaded
      if (countryOptions.length > 0) return

      try {
        setIsLoadingCountries(true)
        const res = await axios.get("https://restcountries.com/v2/all?fields=name,alpha2Code,callingCodes,flag")

        // For nationality dropdown
        const countries = res.data
          .map((c: any) => ({
            value: c.name,
            label: c.name,
            flag: c.flag,
          }))
          .sort((a: any, b: any) => a.value.localeCompare(b.value))

        // For country code dropdown - Remove duplicates and create unique keys
        const countryCodeMap = new Map()
        res.data
          .filter((c: any) => c.callingCodes && c.callingCodes.length > 0)
          .forEach((c: any) => {
            const code = c.callingCodes[0]
            if (!countryCodeMap.has(code)) {
              countryCodeMap.set(code, {
                value: `+${code}`,
                label: `${c.name} (+${code})`,
                code: code,
                flag: c.flag,
                name: c.name,
                uniqueKey: `${c.alpha2Code}-${code}`, // Unique key using country code + calling code
              })
            }
          })

        const countryCodes = Array.from(countryCodeMap.values()).sort((a: any, b: any) => a.name.localeCompare(b.name))

        setCountryOptions(countries)
        setCountryCodeOptions(countryCodes)
      } catch (err) {
        console.error("Error fetching countries", err)
      } finally {
        setIsLoadingCountries(false)
      }
    }

    fetchCountries()
  }, []) // Empty dependency array - runs only once on mount

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value

    // Allow empty string
    if (value === "") {
      setDuprRating("")
      return
    }

    // Allow only digits and optional one decimal point
    const regex = /^\d*\.?\d*$/

    if (!regex.test(value)) return

    // Convert to number to validate range
    const num = Number.parseFloat(value)

    // Only allow 0 to 8.0 (inclusive)
    if (!isNaN(num) && num <= 8.0) {
      setDuprRating(value)
    }
  }

  const INVALID_COMBINATIONS = [
    ["Men's Singles", "Women's Singles"],
    ["Men's Singles", "Women's Doubles"],
    ["Women's Singles", "Men's Doubles"],
    ["Women's Doubles", "Men's Doubles"],
  ]

  // Function to persist current form data
  const persistCurrentFormData = () => {
    const form = document.querySelector("form") as HTMLFormElement
    if (!form) return

    const formData = new FormData(form)
    const data: { [key: string]: any } = {}

    for (const [key, value] of formData.entries()) {
      if (value instanceof File) {
        // For files, we'll store the file reference
        data[key] = value
      } else {
        data[key] = value
      }
    }

    setPersistedFormData(data)
  }

  const toggleCategory = (category: string) => {
    // Persist current form data before changing categories
    persistCurrentFormData()

    setSelectedCategories((prev) => {
      if (prev.includes(category)) {
        // Remove category
        return prev.filter((c) => c !== category)
      } else {
        // Check if adding would exceed maximum of 2
        if (prev.length >= 3) {
          toast.error("Maximum 2 categories can be selected!", {
            duration: 3000,
            position: "top-center",
            className: "toast-error",
          })
          return prev // Don't add the category
        }

        // Add category - check for invalid combinations
        const newSelection = [...prev, category]

        // Check if this combination is invalid
        const isInvalidCombination = INVALID_COMBINATIONS.some((invalidCombo) =>
          invalidCombo.every((cat) => newSelection.includes(cat)),
        )

        if (isInvalidCombination) {
          // Show error message
          toast.error("This category combination is not allowed!", {
            duration: 3000,
            position: "top-center",
            className: "toast-error",
          })
          return prev // Don't add the category
        }

        return newSelection
      }
    })
  }

  // Function to restore form data
  const restoreFormData = () => {
    if (Object.keys(persistedFormData).length === 0) return

    setTimeout(() => {
      const form = document.querySelector("form") as HTMLFormElement
      if (!form) return

      Object.entries(persistedFormData).forEach(([key, value]) => {
        const element = form.querySelector(`[name="${key}"]`) as
          | HTMLInputElement
          | HTMLSelectElement
          | HTMLTextAreaElement
        if (element && !(value instanceof File)) {
          if (element.type === "checkbox") {
            ;(element as HTMLInputElement).checked = value === "on"
          } else if (element.type === "file") {
            // Files can't be restored programmatically for security reasons
            // We'll keep the file reference in state but can't set it back to input
          } else {
            element.value = value as string

            // For disabled select elements (like gender), trigger change event
            if (element.tagName === "SELECT" && element.hasAttribute("disabled")) {
              const changeEvent = new Event("change", { bubbles: true })
              element.dispatchEvent(changeEvent)
            }
          }
        }
      })

      // Set gender values immediately based on participant config
      participantConfig.forEach((p, idx) => {
        if (p.gender) {
          const genderField = form.querySelector(`[name="participant${idx + 1}.gender"]`) as HTMLSelectElement
          if (genderField) {
            genderField.value = p.gender
          }
        }
      })
    }, 100) // Small delay to ensure DOM is updated
  }

  // Restore form data when categories change
  useEffect(() => {
    restoreFormData()
  }, [selectedCategories])

  const showParticipant2 = selectedCategories.some((c) => DOUBLES_CATEGORIES.includes(c))
  const showParticipant3 = selectedCategories.includes("Mixed Doubles")

  const inputClass =
    "w-full px-3 py-2 border border-white/30 hover:border-white/50 rounded-md bg-transparent text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/40"

  const LabeledInput = ({
    label,
    placeholder,
    type = "text",
    required = false,
    maxLength,
    name,
    participantId = "participant1",
    value,
    onChange,
  }: {
    label: string
    placeholder: string
    type?: string
    required?: boolean
    maxLength?: number
    name: string
    participantId?: string
    value?: string
    onChange?: (e: any) => void
  }) => {
    const fieldName = `${participantId}.${name}`
    const persistedValue = persistedFormData[fieldName]

    // Handle input validation and changes
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const inputValue = e.target.value

      // Name field validation - only allow alphabets and spaces
      if (["firstName", "middleName", "lastName"].includes(name)) {
        const nameRegex = /^[A-Za-z\s]*$/
        if (!nameRegex.test(inputValue)) {
          return
        }
      }

      // DUPR Rating validation
      if (name === "duprRating") {
        // Allow empty string
        if (inputValue === "") {
          return // Let it pass through
        }

        // DUPR rating should be 0.1 to 8.0
        // Regex: 0.1-0.9, 1-7 with optional decimal, 8.0 only
        const duprRegex = /^(?:0\.[1-9]|[1-7](?:\.[0-9])?|8(?:\.0)?)$/

        if (!duprRegex.test(inputValue)) {
          return // Block invalid format
        }

        // Additional validation: ensure range 0.1 to 8.0
        const num = Number.parseFloat(inputValue)
        if (isNaN(num) || num < 0.1 || num > 8.0) {
          return // Block out of range
        }

        // Don't allow 0.0 or just 0
        if (num === 0.0) {
          return
        }
      }

      // Call custom onChange if provided
      if (onChange) {
        onChange(e)
      }
    }

    // Handle input blur to validate date format
    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      if (name === "dateOfBirth" && type === "date" && e.target.value) {
        const inputValue = e.target.value
        const yearString = inputValue.split("-")[0]

        if (yearString && yearString.length > 4) {
          // Reset to valid format
          const validYear = yearString.substring(0, 4)
          const restOfDate = inputValue.substring(4)
          e.target.value = validYear + restOfDate
        }
      }
    }

    return (
      <div>
        <label className="block mb-1 text-sm font-medium">{label}</label>
        <input
          type={type}
          name={fieldName}
          placeholder={placeholder}
          className={inputClass}
          required={required}
          maxLength={maxLength}
          defaultValue={persistedValue || value}
          onChange={handleInputChange}
          onBlur={handleBlur}
          // For date inputs, add constraints
          {...(type === "date" && {
            min: "1900-01-01",
            max: new Date().toISOString().split("T")[0], // Today's date
          })}
          // For DUPR rating, add additional attributes
          {...(name === "duprRating" && {
            inputMode: "decimal" as const,
            pattern: "^(?:0.[1-9]|[1-7](?:.[0-9])?|8(?:\\.0)?)$",
            step: "0.1",
            min: "0.1",
            max: "8.0",
          })}
        />
      </div>
    )
  }

type DateInputProps = {
  label: string
  name: string
  participantId?: string
  required?: boolean
  value?: string
  onChange?: (value: string) => void
}

const DateInput = ({
  label,
  name,
  participantId = "participant1",
  required = false,
  value,
  onChange,
}: DateInputProps) => {
  const fieldName = `${participantId}.${name}`
  const [date, setDate] = useState<Date | undefined>(value ? new Date(value) : undefined)
  const [isOpen, setIsOpen] = useState(false) // Add state to control popover

  const handleSelect = (selected: Date | undefined) => {
    if (!selected) return
    setDate(selected)
    // Format date consistently
    const formatted = format(selected, "yyyy-MM-dd")
    if (onChange) onChange(formatted)
    
    // Close the popover after selection
    setIsOpen(false)
  }

  return (
    <div>
      <label className="block mb-1 text-sm font-medium">{label}</label>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="
            w-full px-3 py-2 border border-white/30 hover:border-white/50 rounded-md bg-transparent text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/40
            justify-start text-left bg-transparent hover:bg-transparent"
            onClick={() => setIsOpen(true)}
          >
            <CalendarIcon className="mr-2 h-4 w-4 text-white/70" />
            {date ? (
              <span className="text-white/70">{format(date, "PPP")}</span>
            ) : (
              <span className="text-white/70">Select Date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 border-gray-200 shadow-lg" align="start">
          <CustomCalendar 
            selected={date} 
            onSelect={handleSelect} 
            fromYear={1900} 
            toYear={new Date().getFullYear()} 
          />
        </PopoverContent>
      </Popover>

      {/* Hidden input with yyyy-MM-dd format */}
      <input type="hidden" name={fieldName} value={date ? format(date, "yyyy-MM-dd") : ""} />
    </div>
  )
}

  // Enhanced Phone Input Component with Search Functionality
  const PhoneInput = ({
    label,
    placeholder,
    required = false,
    name,
    participantId = "participant1",
  }: {
    label: string
    placeholder: string
    required?: boolean
    name: string
    participantId?: string
  }) => {
    const countryCodeFieldName = `${participantId}.${name}CountryCode`
    const phoneFieldName = `${participantId}.${name}`

    const [selectedCountryCode, setSelectedCountryCode] = useState(persistedFormData[countryCodeFieldName] || "")
    const [phoneNumber, setPhoneNumber] = useState(persistedFormData[phoneFieldName] || "")
    const [isOpen, setIsOpen] = useState(false)
    const [searchTerm, setSearchTerm] = useState("")

    // Filter country codes based on search term
    const filteredCountryCodes = countryCodeOptions.filter(
      (country) =>
        country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        country.value.includes(searchTerm) ||
        country.code.includes(searchTerm),
    )

    // Handle phone number input - only allow digits
    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      let value = e.target.value.replace(/[^\d]/g, "")
      if (value.length > 15) value = value.slice(0, 15)
      setPhoneNumber(value)
    }

    const handleCountrySelect = (country: any) => {
      setSelectedCountryCode(country.value)
      setIsOpen(false)
      setSearchTerm("")
    }

    const selectedCountry = countryCodeOptions.find((c) => c.value === selectedCountryCode)

    return (
      <div>
        <label className="block mb-1 text-sm font-medium">{label}</label>
        <div className="flex gap-2">
          <div className="w-1/3 relative">
            {/* Hidden input for country code */}
            <input type="hidden" name={countryCodeFieldName} value={selectedCountryCode} />

            {/* Custom dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full rounded-md bg-transparent text-white border border-white/30 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white/40 flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-2 min-w-0">
                  {selectedCountry ? (
                    <>
                      <img
                        src={selectedCountry.flag || "/placeholder.svg?height=12&width=16" || "/placeholder.svg"}
                        alt={selectedCountry.name}
                        width={16}
                        height={12}
                        className="flex-shrink-0"
                      />
                      <span className="truncate text-sm">{selectedCountry.value}</span>
                    </>
                  ) : (
                    <span className="text-white/70">Code</span>
                  )}
                </div>
                <ChevronDown className="h-4 w-4 flex-shrink-0" />
              </button>

              {isOpen && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-hidden">
                  {/* Search input */}
                  <div className="p-2 border-b">
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search countries..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-primary text-primary-foreground placeholder-primary-foreground w-full pl-8 pr-3 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  {/* Options list */}
                  <div className="max-h-48 overflow-y-auto">
                    {filteredCountryCodes.length > 0 ? (
                      filteredCountryCodes.map((country) => (
                        <button
                          key={country.uniqueKey}
                          type="button"
                          onClick={() => handleCountrySelect(country)}
                          className="w-full px-3 py-2 text-left hover:bg-gray-100 flex items-center gap-2 text-black text-sm"
                        >
                          <img
                            src={country.flag || "/placeholder.svg?height=12&width=16" || "/placeholder.svg"}
                            alt={country.name}
                            width={16}
                            height={12}
                          />
                          <span className="truncate">{country.label}</span>
                        </button>
                      ))
                    ) : (
                      <div className="px-3 py-2 text-gray-500 text-sm">No countries found</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="w-2/3">
            <input
              type="tel"
              name={phoneFieldName}
              placeholder={placeholder}
              className={inputClass}
              required={required}
              value={phoneNumber}
              onChange={handlePhoneChange}
              inputMode="numeric"
              pattern="[0-9]{10,15}"
              minLength={10}
              maxLength={15}
            />
          </div>
        </div>

        {/* Click outside to close */}
        {isOpen && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => {
              setIsOpen(false)
              setSearchTerm("")
            }}
          />
        )}
      </div>
    )
  }

const FileInput = ({
  label,
  name,
  required = false,
  accept = ".png,.jpg,.jpeg,.pdf",
  participantId = "participant1",
}: {
  label: string
  name: string
  required?: boolean
  accept?: string
  participantId?: string
}) => {
  const fieldName = `${participantId}.${name}`
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [fileName, setFileName] = useState<string>("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    
    if (file) {
      // File was selected
      setSelectedFile(file)
      setFileName(file.name)
    } else {
      // No file selected (user cancelled) - restore previous file if it exists
      if (selectedFile && fileInputRef.current) {
        // Create a new FileList with the previously selected file
        const dataTransfer = new DataTransfer()
        dataTransfer.items.add(selectedFile)
        fileInputRef.current.files = dataTransfer.files
        // Keep the existing filename display
      }
    }
  }

  const clearFile = () => {
    setSelectedFile(null)
    setFileName("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div>
      <label className="block mb-1 text-sm font-medium">{label}</label>
      <div className="relative">
        <input
          ref={fileInputRef}
          type="file"
          name={fieldName}
          accept={accept}
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          required={required}
        />
        <div className={`${inputClass} cursor-pointer flex items-center justify-between pr-2`}>
          <span className={fileName ? "text-white" : "text-white/70"}>
            {fileName || `Choose file or image...`}
          </span>
          <div className="flex gap-2">
            <span className="text-white/50 text-sm">Browse</span>
          </div>
        </div>
      </div>
    </div>
  )
}
  const TextareaInput = ({
    label,
    placeholder,
    required = false,
    name,
    participantId = "participant1",
  }: {
    label: string
    placeholder: string
    required?: boolean
    name: string
    participantId?: string
  }) => {
    const fieldName = `${participantId}.${name}`
    const persistedValue = persistedFormData[fieldName]

    return (
      <div>
        <label className="block mb-1 text-sm font-medium">{label}</label>
        <textarea
          name={fieldName}
          placeholder={placeholder}
          className={inputClass + " h-24 resize-none"}
          required={required}
          defaultValue={persistedValue || ""}
        />
      </div>
    )
  }

  const SelectInput = ({
    label,
    name,
    options,
    required = false,
    participantId = "participant1",
    value,
    disabled = false,
  }: {
    label: string
    name: string
    options: { value: string; label: string }[]
    required?: boolean
    participantId?: string
    value?: string
    disabled?: boolean
  }) => {
    const fieldName = `${participantId}.${name}`
    const persistedValue = persistedFormData[fieldName]

    return (
      <div className="w-full">
        <label className="block mb-2 text-white">{label}</label>
        <select
          name={fieldName}
          className="w-full px-3 py-2 border border-white/30 hover:border-white/50 rounded-md bg-transparent text-white/70 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/40"
          required={required}
          defaultValue={persistedValue || value}
          disabled={disabled}
        >
          <option className="bg-white text-black" value="">
            Select {label}
          </option>
          {options.map((option) => (
            <option key={option.value} className="bg-white text-black" value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    )
  }

  // Enhanced Country Select with Search
  const CountrySelect = ({
    label,
    name,
    placeholder,
    options,
    required = false,
    participantId = "participant1",
  }: {
    label: string
    name: string
    placeholder?: string
    options: { value: string; label: string; flag: string }[]
    required?: boolean
    participantId?: string
  }) => {
    const fieldName = `${participantId}.${name}`
    const persistedValue = persistedFormData[fieldName]
    const [selectedValue, setSelectedValue] = useState(persistedValue || "")
    const [isOpen, setIsOpen] = useState(false)
    const [searchTerm, setSearchTerm] = useState("")

    // Filter countries based on search term
    const filteredCountries = options.filter((country) =>
      country.value.toLowerCase().includes(searchTerm.toLowerCase()),
    )

    const handleCountrySelect = (country: any) => {
      setSelectedValue(country.value)
      setIsOpen(false)
      setSearchTerm("")
    }

    const selectedCountry = options.find((c) => c.value === selectedValue)

    return (
      <div className="w-full">
        <label htmlFor={fieldName} className="block mb-2 text-white">
          {label}
        </label>

        {/* Hidden input to capture the value for form submission */}
        <input type="hidden" name={fieldName} value={selectedValue} />

        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`w-full rounded-md bg-transparent text-white border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white/40 flex items-center justify-between text-left ${
              !selectedCountry && required ? "border-red-500 ring-2 ring-red-500/40" : "border-white/30"
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              {selectedCountry ? (
                <>
                  <img
                    src={selectedCountry.flag || "/placeholder.svg?height=12&width=16"}
                    alt={selectedCountry.name}
                    width={16}
                    height={12}
                    className="flex-shrink-0"
                  />
                  <span className="truncate text-sm">{selectedCountry.value}</span>
                </>
              ) : (
                <span className={`${!selectedCountry && required ? "text-red-300" : "text-white/70"}`}>
                  {required ? "Code*" : "Select Country"}
                </span>
              )}
            </div>
            <ChevronDown className="h-4 w-4 flex-shrink-0" />
          </button>

          {isOpen && (
            <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-hidden">
              {/* Search input */}
              <div className="p-2 border-b">
                <div className="relative">
                  <Search className=" absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search countries..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-primary text-primary-foreground placeholder-primary-foreground w-full pl-8 pr-3 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Options list */}
              <div className="max-h-48 overflow-y-auto">
                {filteredCountries.length > 0 ? (
                  filteredCountries.map((country) => (
                    <button
                      key={country.value}
                      type="button"
                      onClick={() => handleCountrySelect(country)}
                      className="w-full px-3 py-2 text-left hover:bg-gray-100 flex items-center gap-2 text-black text-sm"
                    >
                      <img
                        src={country.flag || "/placeholder.svg?height=12&width=16"}
                        alt={country.value}
                        width={16}
                        height={12}
                      />
                      <span className="truncate">{country.value}</span>
                    </button>
                  ))
                ) : (
                  <div className="px-3 py-2 text-gray-500 text-sm">No countries found</div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Click outside to close */}
        {isOpen && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => {
              setIsOpen(false)
              setSearchTerm("")
            }}
          />
        )}
      </div>
    )
  }

  const ParticipantSection = ({ labelPrefix = "Participant 1", participantId = "participant1", gender = "", game="" }) => {
    // Signature state for this participant
    const sigCanvas = useRef(null)
    const [sigMode, setSigMode] = useState<"draw" | "upload">("draw")
    const [sigError, setSigError] = useState("")
    const [sigUploadFile, setSigUploadFile] = useState<File | null>(null)
    const [sigPreviewUrl, setSigPreviewUrl] = useState<string | null>(null)
    const [signatureData, setSignatureData] = useState<{
      data: string
      date: string
    } | null>(null)

    // Handle file preview
    React.useEffect(() => {
      if (sigUploadFile) {
        const objectUrl = URL.createObjectURL(sigUploadFile)
        setSigPreviewUrl(objectUrl)
        return () => {
          URL.revokeObjectURL(objectUrl)
          setSigPreviewUrl(null)
        }
      }
    }, [sigUploadFile])

    const handleSignatureSave = () => {
      const today = new Date().toLocaleDateString("en-GB")
      if (sigMode === "draw") {
        if (sigCanvas.current?.isEmpty()) {
          setSigError("Please provide a signature.")
          return
        }
        const signatureDataUrl = sigCanvas.current?.toDataURL("image/png") || ""
        setSignatureData({ data: signatureDataUrl, date: today })
      } else {
        if (!sigUploadFile) {
          setSigError("Please upload a signature file.")
          return
        }
        const reader = new FileReader()
        reader.onload = () => {
          setSignatureData({ data: reader.result as string, date: today })
        }
        reader.readAsDataURL(sigUploadFile)
      }
      setSigError("")
    }

    const handleSignatureClear = () => {
      if (sigMode === "draw") sigCanvas.current?.clear()
      if (sigMode === "upload") {
        setSigUploadFile(null)
        setSigPreviewUrl(null)
      }
      setSignatureData(null)
      setSigError("")
    }

    return (
      <div className="mb-10">
        <h3 className="font-montserrat text-2xl block mb-2 font-semibold">{labelPrefix}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <LabeledInput
            label="First Name"
            placeholder="Enter First Name"
            name="firstName"
            participantId={participantId}
            required
          />
          <LabeledInput
            label="Middle Name"
            placeholder="Enter Middle Name"
            name="middleName"
            participantId={participantId}
          />
          <LabeledInput
            label="Last Name"
            placeholder="Enter Last Name"
            name="lastName"
            participantId={participantId}
            required
          />

          <DateInput label="Date of Birth" name="dateOfBirth" participantId={participantId} required />

          <SelectInput
            label="Gender"
            name="gender"
            participantId={participantId}
            options={[
              { value: "Male", label: "Male" },
              { value: "Female", label: "Female" },
            ]}
            required
            value={gender}
            disabled={!!gender}
          />
          {gender && <input type="hidden" name={`${participantId}.gender`} value={gender} />}

          <CountrySelect
            label="Nationality"
            name="country"
            placeholder="Select Nationality"
            participantId={participantId}
            options={countryOptions}
          />

          <LabeledInput
            label="Passport Number / Aadhar Card"
            placeholder="Enter ID Number"
            name="passportNumber"
            participantId={participantId}
            required
          />
          <FileInput
            label="Upload Passport Copy / Aadhar Card"
            name="passportCopy"
            participantId={participantId}
            required
          />
          <FileInput label="Upload Passport Size Photo" name="passportPhoto" participantId={participantId} required />

          <SelectInput
            label="T-shirt Size"
            name="tshirtSize"
            participantId={participantId}
            options={[
              { value: "XS", label: "XS" },
              { value: "S", label: "S" },
              { value: "M", label: "M" },
              { value: "L", label: "L" },
              { value: "XL", label: "XL" },
              { value: "XXL", label: "XXXL" },
            ]}
            required
          />

          <LabeledInput
            label="Email Address"
            placeholder="Enter Email"
            type="email"
            name="email"
            participantId={participantId}
            required
          />

          <PhoneInput
            label="Mobile Number"
            placeholder="Enter mobile number"
            name="mobile"
            participantId={participantId}
            required
          />

          <PhoneInput
            label="WhatsApp Number"
            placeholder="Enter WhatsApp number"
            name="whatsapp"
            participantId={participantId}
            required
          />

          <TextareaInput
            label="Residential Address"
            placeholder="Enter Address"
            name="address"
            participantId={participantId}
            required
          />

          <LabeledInput
            label="Emergency Contact Name"
            placeholder="Enter Name"
            name="emergencyContactName"
            participantId={participantId}
            required
          />

          <PhoneInput
            label="Emergency Contact Number"
            placeholder="Enter emergency contact number"
            name="emergencyContactNumber"
            participantId={participantId}
            required
          />
          <LabeledInput
            label="DUPR Rating"
            placeholder="Enter DUPR Rating"
            maxLength={3}
            name="duprRating"
            participantId={participantId}
            required
          />
          <LabeledInput
            label="PWR Ranking (Optional)"
            placeholder="Enter PWR Ranking"
            name="pwrRanking"
            participantId={participantId}
          />

          <SelectInput
            label="Experience Level"
            name="experienceLevel"
            participantId={participantId}
            options={[
              { value: "Amateur", label: "Amateur" },
              { value: "Intermediate", label: "Intermediate" },
              { value: "Advanced", label: "Advanced" },
            ]}
            required
          />
          <SelectInput
            label="Years of Experience"
            name="yearsOfExperience"
            participantId={participantId}
            options={[
              { value: "1-5", label: "1-5" },
              { value: "6-10", label: "6-10" },
              { value: "11-15", label: "11-15" },
            ]}
            required
          />
          <LabeledInput
            label="Recent Tournament Participated (last 12 months)"
            placeholder="Tournament Name"
            name="lastTournamentName"
            participantId={participantId}
            required
          />
          <CountrySelect
            label="Tournament Country"
            name="tournamentCountry"
            participantId={participantId}
            options={countryOptions}
          />

          <LabeledInput
            label="Tournament City"
            placeholder="Enter City"
            name="tournamentCity"
            participantId={participantId}
            required
          />
          <LabeledInput
            label="Tournament Results"
            placeholder="Enter Results"
            name="tournamentResults"
            participantId={participantId}
            required
          />
        </div>
        <div className="mt-6 space-y-3">
          <label className="block">
            <input
              type="checkbox"
              name={`${participantId}.agreeToRules`}
              className="mr-2 accent-white"
              defaultChecked={persistedFormData[`${participantId}.agreeToRules`] === "on"}
              required
            />
            Agree to{" "}
            <a
              href="/images/RUC-Tournament-Handbook-3.0.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blue-500 hover:text-blue-700"
            >
              RUC tournament handbook
            </a>
          </label>

          <label className="block mt-2">
            <input
              type="checkbox"
              name={`${participantId}.waiverConsent`}
              className="mr-2 accent-white"
              defaultChecked={persistedFormData[`${participantId}.waiverConsent`] === "on"}
              required
            />
            Consent to{" "}
            <a
              href="/images/RUC-Waiver-Form.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blue-500 hover:text-blue-700"
            >
              waiver form
            </a>
          </label>

          <label className="block">
            <input
              type="checkbox"
              name={`${participantId}.declareAccurate`}
              className="mr-2 accent-white"
              defaultChecked={persistedFormData[`${participantId}.declareAccurate`] === "on"}
              required
            />
            Declare all information provided is accurate
          </label>
          <div>
            <label className="block mb-5 text-sm font-medium">Signature</label>
            <div className="bg-[#1d1c0f] p-4 rounded-lg mt-4 max-w-md w-full">
              <Tabs
                defaultValue="draw"
                value={sigMode}
                onValueChange={(value) => {
                  setSigMode(value as "draw" | "upload")
                  setSigError("")
                }}
              >
                <TabsList className="w-full mb-4 bg-transparent border-2 border-primary py-6 px-2">
                  <TabsTrigger
                    value="draw"
                    className="w-1/2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    Draw
                  </TabsTrigger>
                  <TabsTrigger
                    value="upload"
                    className="w-1/2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    Upload
                  </TabsTrigger>
                </TabsList>
                <div className="min-h-[220px]">
                  <TabsContent value="draw">
                    <div className="border rounded-md p-2">
                      <SignatureCanvas
                        ref={sigCanvas}
                        penColor="black"
                        canvasProps={{
                          width: 220,
                          height: 200,
                          className: "bg-white mx-auto",
                        }}
                      />
                    </div>
                  </TabsContent>
                  <TabsContent value="upload">
                    <div className="space-y-2">
                      <input
                        type="file"
                        accept=".png,.jpg,.jpeg"
                        name={`${participantId}.signatureFile`}
                        onChange={(e) => setSigUploadFile(e.target.files?.[0] || null)}
                        className="block w-full text-white"
                      />
                      {sigUploadFile && sigPreviewUrl && (
                        <img
                          src={sigPreviewUrl || "/placeholder.svg?height=200&width=400" || "/placeholder.svg"}
                          alt="Uploaded signature preview"
                          className="max-h-[200px] rounded border border-white/20"
                        />
                      )}
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
              {sigError && <p className="text-red-500 text-sm mt-2">{sigError}</p>}
              <div className="mt-4 flex justify-between w-full">
                <Button
                  variant="outline"
                  className="border-primary hover:bg-primary hover:text-primary-foreground text-primary font-semibold bg-transparent"
                  onClick={handleSignatureClear}
                  type="button"
                >
                  Clear
                </Button>
                <Button
                  className="bg-primary hover:bg-primary text-primary-foreground font-semibold"
                  onClick={handleSignatureSave}
                  type="button"
                >
                  Save
                </Button>
              </div>
              {signatureData && (
                <div className="mt-2">
                  <img
                    src={signatureData.data || "/placeholder.svg?height=200&width=400" || "/placeholder.svg"}
                    alt="Signature"
                    style={{
                      width: 200,
                      border: "1px solid #ccc",
                      backgroundColor: "#fff",
                    }}
                  />
                  <div className="text-xs text-white mt-1">Date: {signatureData.date}</div>
                  {/* Hidden inputs for form submission */}
                  <input type="hidden" name={`${participantId}.signatureData`} value={signatureData.data} />
                  <input type="hidden" name={`${participantId}.signatureDate`} value={signatureData.date} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

// Replace the handleSubmit function in your component with this fixed version:

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault()
  setIsSubmitting(true)

  // 1. At least one category must be selected
  if (selectedCategories.length === 0) {
    toast.error("Please select at least one category.", {
      duration: 4000,
      position: "top-center",
      className: "toast-error",
    })
    setIsSubmitting(false)
    return
  }

  try {
    const formData = new FormData(e.currentTarget)

    // ADD THIS NEW VALIDATION - Country code validation
    const validatePhoneFields = () => {
      const participants = ["participant1", "participant2", "participant3"]
      const phoneFields = ["mobile", "whatsapp", "emergencyContactNumber"]

      for (const participant of participants) {
        // Skip if participant doesn't exist (check if firstName exists)
        if (!formData.get(`${participant}.firstName`)) continue

        for (const field of phoneFields) {
          const countryCode = formData.get(`${participant}.${field}CountryCode`)
          const phoneNumber = formData.get(`${participant}.${field}`)

          // If phone number exists but country code is missing
          if (phoneNumber && !countryCode) {
            const participantNum = participant.replace("participant", "")
            const fieldLabel = field === "mobile" ? "Mobile" : field === "whatsapp" ? "WhatsApp" : "Emergency Contact"

            toast.error(`Country code is required for Participant ${participantNum} - ${fieldLabel}`, {
              duration: 4000,
              position: "top-center",
              className: "toast-error",
            })
            return false
          }
        }
      }
      return true
    }

    // Validate phone fields
    if (!validatePhoneFields()) {
      setIsSubmitting(false)
      return
    }

    // Email validation for all participants before submit
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    const emails = []
    for (let i = 1; i <= participantConfig.length; i++) {
      const email = formData.get(`participant${i}.email`) as string
      if (email && !emailPattern.test(email)) {
        toast.error(`Invalid email format for Participant ${i}`, {
          duration: 4000,
          position: "top-center",
          className: "toast-error",
        })
        setIsSubmitting(false)
        return // Stop submission
      }
      if (email) emails.push(email)
    }

    // Process categories
    const categories = selectedCategories.map((cat) => CATEGORY_MAPPING[cat as keyof typeof CATEGORY_MAPPING])

    // Process participants
    const participants = []
    const fileNames: string[] = []
    const files: File[] = []

    // Helper function to process participant data
    const processParticipant = (participantId: string,config: { label: string; game: string; gender: string }) => {
      const participant: any = {
        category: `${config.label} - ${config.game}` as string,
        firstName: formData.get(`${participantId}.firstName`) as string,
        middleName: (formData.get(`${participantId}.middleName`) as string) || "",
        lastName: formData.get(`${participantId}.lastName`) as string,
        dateOfBirth: formData.get(`${participantId}.dateOfBirth`) as string,
        gender: formData.get(`${participantId}.gender`) as string,

        // Fix nationality handling
        nationality: formData.get(`${participantId}.country`) as string, // Changed from nationality to country

        passportNumber: formData.get(`${participantId}.passportNumber`) as string,
        tshirtSize: formData.get(`${participantId}.tshirtSize`) as string,
        email: formData.get(`${participantId}.email`) as string,

        // Process phone numbers with country codes
        mobile: `${formData.get(`${participantId}.mobileCountryCode`) || ""}${
          formData.get(`${participantId}.mobile`) || ""
        }`,
        whatsapp: `${
          formData.get(`${participantId}.whatsappCountryCode`) || ""
        }${formData.get(`${participantId}.whatsapp`) || ""}`,

        address: formData.get(`${participantId}.address`) as string,
        emergencyContactName: formData.get(`${participantId}.emergencyContactName`) as string,

        emergencyContactNumber: `${
          formData.get(`${participantId}.emergencyContactNumberCountryCode`) || ""
        }${formData.get(`${participantId}.emergencyContactNumber`) || ""}`,

        duprRating: formData.get(`${participantId}.duprRating`) as string,
        pwrRanking: (formData.get(`${participantId}.pwrRanking`) as string) || "",
        experienceLevel: formData.get(`${participantId}.experienceLevel`) as string,
        yearsOfExperience: formData.get(`${participantId}.yearsOfExperience`) as string,
        lastTournamentName: formData.get(`${participantId}.lastTournamentName`) as string,
        tournamentCountry: formData.get(`${participantId}.tournamentCountry`) as string,
        tournamentCity: formData.get(`${participantId}.tournamentCity`) as string,
        tournamentResults: formData.get(`${participantId}.tournamentResults`) as string,
        agreements: {
          agreeToRules: formData.get(`${participantId}.agreeToRules`) === "on",
          waiverConsent: formData.get(`${participantId}.waiverConsent`) === "on",
          acceptRisks: formData.get(`${participantId}.acceptRisks`) === "on",
          mediaUseConsent: formData.get(`${participantId}.mediaUseConsent`) === "on",
          declareAccurate: formData.get(`${participantId}.declareAccurate`) === "on",
        },
        signatureFile: formData.get(`${participantId}.signatureData`) as string,
        signatureDate: formData.get(`${participantId}.signatureDate`) as string,
      }

      // Debug: Log participant data
      console.log(`${participantId} data:`, participant)

      // Validate required fields
      if (!participant.nationality) {
        throw new Error(`Nationality is required for ${participantId}`)
      }

      // Process files for this participant
      const passportFile = formData.get(`${participantId}.passportCopy`) as File
      const photoFile = formData.get(`${participantId}.passportPhoto`) as File
      
      // Passport file
      if (passportFile && passportFile.size > 0) {
        // Use the original file name (no /uploads/, no double extension)
        const passportFileName = passportFile.name.replace(/\.[^/.]+$/, "")
        participant.passportCopy = passportFileName
        participant.passportName = passportFileName
        fileNames.push(passportFileName)
        files.push(passportFile)
      }

      // Photo file
      if (photoFile && photoFile.size > 0) {
        const photoFileName = photoFile.name.replace(/\.[^/.]+$/, "")
        participant.passportPhoto = photoFileName
        participant.passportPhotoName = photoFileName
        fileNames.push(photoFileName)
        files.push(photoFile)
      }

      // Signature file
      const signatureFileData = formData.get(`${participantId}.signatureData`) as string
      const signatureDate = formData.get(`${participantId}.signatureDate`) as string
      let signatureFile: File | null = null
      let signatureFileName = ""

      // If drawn signature
      if (signatureFileData && signatureFileData.startsWith("data:image")) {
        const arr = signatureFileData.split(",")
        const mime = arr[0].match(/:(.*?);/)?.[1] || "image/png"
        const bstr = atob(arr[1])
        let n = bstr.length
        const u8arr = new Uint8Array(n)
        while (n--) {
          u8arr[n] = bstr.charCodeAt(n)
        }
        // Use a default name for drawn signature
        signatureFileName = `${participant.firstName.toLowerCase()}_signature`
        signatureFile = new File([u8arr], signatureFileName, { type: mime })
      }

      // If uploaded signature file
      const uploadedSignatureFile = formData.get(`${participantId}.signatureFile`) as File
      if (uploadedSignatureFile && uploadedSignatureFile.size > 0) {
        signatureFileName = uploadedSignatureFile.name
        signatureFile = uploadedSignatureFile
      }

      if (!signatureFile) {
        throw new Error(`Signature is required for ${participantId}`)
      }

      participant.signatureFile = signatureFileName
      participant.signatureFileName = signatureFileName.replace(/\.[^/.]+$/, "")
      participant.signatureDate = signatureDate
      fileNames.push(signatureFileName)
      files.push(signatureFile)

      return participant
    }

    // FIXED: Process all participants based on participantConfig length
 for (let index = 0; index < participantConfig.length; index++) {
  const config = participantConfig[index]
  const participantId = `participant${index + 1}`
  const firstName = formData.get(`${participantId}.firstName`) as string

  if (firstName) {
    participants.push(processParticipant(participantId, config))
  } else {
    console.log(`Skipping ${participantId} - no firstName found`)
  }
}


    // Debug: Log final payload
    console.log("Final payload:", {
      categories,
      participant: participants,
    })
    
    console.log("Participant config length:", participantConfig.length)
    console.log("Processed participants:", participants.length)

    // Prepare the API payload
    const apiFormData = new FormData()

    // Add JSON data
    apiFormData.append(
      "data",
      JSON.stringify({
        categories,
        participant: participants,
      }),
    )

    // Add file names
    apiFormData.append("fileNames", JSON.stringify(fileNames))

    // Add files
    files.forEach((file, index) => {
      apiFormData.append("files", file, fileNames[index])
    })

    // Make API call
    const response = await axios.post("https://tools.yourstore.io/api/ruc/create_form", apiFormData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })

    console.log("HTTP Status:", response.status)

    // Check if response is successful
    if ((response.status === 200 || response.status === 201) && response.data?.status === true) {
      toast.success(response.data?.message || "Registration submitted successfully!", {
        duration: 4000,
        position: "top-center",
        className: "toast-success",
      })
      // window.location.href = "/thankyou";
      // Do NOT reset the form here!
    } else {
      toast.error(response.data?.message || "Submission failed", {
        duration: 4000,
        position: "top-center",
        className: "toast-error",
      })
    }
  } catch (error) {
    console.error("Error submitting form:", error)

    let errorMessage = "Error submitting registration. Please try again."

    if (axios.isAxiosError(error)) {
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message
      } else if (error.response?.status === 500) {
        errorMessage = "Server error. Please try again later."
      } else if (error.code === "NETWORK_ERROR") {
        errorMessage = "Network error. Please check your connection."
      }
    } else if (error instanceof Error) {
      errorMessage = error.message
    }

    toast.error(errorMessage, {
      duration: 5000,
      position: "top-center",
      className: "toast-error",
    })
  } finally {
    setIsSubmitting(false)
  }
}

  const participantConfig = getParticipantConfig(selectedCategories)

  return (
    <>
      <div className="theme-pickleball">
        <Header />
        <Toaster />
        <section
          className="relative min-h-screen bg-cover bg-center bg-fixed px-2 py-20"
          style={{
            backgroundImage: "url('/images/registration-bg.jpg')",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60 pointer-events-none z-0"></div>

          <section className="relative z-10">
            {/* logos section */}
            <div className="flex justify-center items-center mb-10">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-6xl w-full mx-auto justify-items-at-center">
                <div className="h-24 w-34 flex items-center justify-center ">
                  <Image
                    src="/images/logos/base_logo_transparent_background.png"
                    alt="Logo 2"
                    width={220}
                    height={100}
                    className="filter invert brightness-0 "
                  />
                </div>
                <div className="h-24 w-50 flex items-center justify-center ">
                  <Image src="/images/logos/pwr-number-series.png" alt="Logo 1" width={110} height={100} />
                </div>
                <div className="h-24 w-34 flex items-center justify-center ">
                  <Image src="/images/logos/pwr-white.png" alt="Logo 2" width={280} height={100} />
                </div>
                <div className="h-24 w-34 flex items-center justify-center">
                  <Image src="/images/logos/dupr.png" alt="Logo 1" width={150} height={100} />
                </div>
                <div className="h-24 w-34 flex items-center justify-center">
                  <Image src="/images/logos/tnpa.png" alt="Logo 1" width={180} height={100} />
                </div>
              </div>
            </div>
          </section>
          {/* Content */}
          <div className="flex justify-center items-center min-h-screen">
            <form
              className="relative z-10 bg-black/70 backdrop-blur-md text-white md:p-10 p-4 rounded-2xl max-w-6xl w-full border border-white/20"
              onSubmit={handleSubmit}
            >
              <h2 className="text-center font-anton text-3xl text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mt-6 mb-2">
                RUC PICKLEBALL BY THE BAY
              </h2>
              <h3 className="text-center font-montserrat text-xs text-white md:text-xl uppercase  mt-3">
                SEPTEMBER 26, 27 & 28, 2025 - CHENNAI, INDIA
              </h3>
              <h4 className="text-center font-montserrat text-xl text-white sm:text-xl md:text-xl lg:text-2xl xl:text-3xl uppercase md:mb-10 mt-4 mb-6 font-bold">
                REGISTRATION FORM
              </h4>

              {/* Category Selection */}
              <div className="mb-10">
                <label className="font-montserrat md:text-2xl text-xl block mb-2 font-semibold">
                  Category Selection
                </label>
                {/* <p className="md:text-sm text-xs leading-normal mb-2 text-white">
                  Can participate in a maximum of 2 categories in any combination{" "}
                </p> */}
                <p className="md:text-sm text-xs leading-normal mb-2 text-white">
                  Entry Fee: Singles - Rs. 2000, Doubles - Rs. 4000
                </p>
                 <p className="md:text-sm text-xs leading-normal mb-4 text-white">
                  For queries, please email us at {" "}
                  <a href="mailto:info@riseupchampionship.com" className="text-blue-400 underline">info@riseupchampionship.com</a>
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {CATEGORIES.map((cat) => {
                    const isChecked = selectedCategories.includes(cat)
                    const wouldExceedLimit = !isChecked && selectedCategories.length >= 3
                    const isLastSelected = isChecked && selectedCategories.length === 1

                    // Check if selecting this category would create an invalid combination
                    const wouldCreateInvalidCombo =
                      !isChecked &&
                      INVALID_COMBINATIONS.some((invalidCombo) => {
                        const testSelection = [...selectedCategories, cat]
                        return invalidCombo.every((c) => testSelection.includes(c))
                      })

                    const isDisabled = wouldExceedLimit || wouldCreateInvalidCombo

                    return (
                      <label
                        key={cat}
                        className={`flex items-center gap-2 p-3 rounded-lg border transition-all md:text-base text-sm ${
                          isChecked
                            ? "bg-primary/20 border-primary text-white"
                            : "border-white/30 hover:border-white/50"
                        } ${
                          isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                        } ${isLastSelected ? "ring-2 ring-yellow-400" : ""}`}
                        title={
                          wouldCreateInvalidCombo
                            ? "This combination is not allowed"
                            : wouldExceedLimit
                              ? "Maximum 2 categories allowed"
                              : isLastSelected
                                ? "At least 1 category must be selected"
                                : ""
                        }
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleCategory(cat)}
                          disabled={isDisabled}
                          className="accent-primary scale-125"
                        />
                        <span className={wouldCreateInvalidCombo ? "text-red-300" : ""}>{cat}</span>
                      </label>
                    )
                  })}
                </div>
              </div>

              {/* Participants */}
              {participantConfig.map((p, idx) => (
                <ParticipantSection
                  key={idx}
                  labelPrefix={<><span className="text-primary">{p.label}</span>{" "}       
                  <span className="text-base text-white/80">{p.game}</span></>}
                  participantId={`participant${idx + 1}`}
                  gender={p.gender}
                />
              ))}

              {/* Submit */}
              <div className="text-center mt-12">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-primary font-bold py-3 px-10 rounded-lg hover:bg-gray-200 text-sm md:text-base lg:text-lg transition disabled:opacity-50"
                >
                  {isSubmitting ? "Submitting..." : "Submit Registration"}
                </Button>
              </div>
            </form>
          </div>

          <section className="rounded-2xl max-w-6xl mx-auto mt-28 py-16 md:py-24 bg-black/60 backdrop-blur-md">
            <div className="relative max-w-4xl mx-auto px-4 md:px-8">
              <h2 className="text-white font-belleza text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-semibold mb-6 text-center uppercase">
                Register for the Rise Up Championship – Pickleball by the Bay 2025
              </h2>

              <ol className="relative border-l border-primary/30 space-y-12 mt-16">
                {/* Step 1 */}
                <li className="ml-6">
                  <div className="absolute w-4 h-4 bg-primary rounded-full -left-2.5 border-2 border-white"></div>
                  <h3 className="text-xl md:text-2xl font-semibold font-belleza">
                    <span className="italic font-medium text-primary">Step 1:</span> Submit Registration
                  </h3>
                </li>

                {/* Step 2 */}
                <li className="ml-6">
                  <div className="absolute w-4 h-4 bg-primary rounded-full -left-2.5 border-2 border-white"></div>
                  <h3 className="text-xl md:text-2xl font-semibold font-belleza">
                    <span className="italic font-medium text-primary">Step 2:</span> Player / Team Verification &
                    Payment
                  </h3>
                </li>

                {/* Step 3 */}
                <li className="ml-6">
                  <div className="absolute w-4 h-4 bg-primary rounded-full -left-2.5 border-2 border-white"></div>
                  <h3 className="text-xl md:text-2xl font-semibold font-belleza">
                    <span className="italic font-medium text-primary"> Step 3: </span> Official Confirmation
                  </h3>
                </li>

                {/* Step 4 */}
                <li className="ml-6">
                  <div className="absolute w-4 h-4 bg-primary rounded-full -left-2.5 md:bottom-0 border-2 border-white"></div>
                  <h3 className="text-xl md:text-2xl font-semibold font-belleza">
                    <span className="italic font-medium text-primary"> Step 4: </span>Make Your Way to Chennai
                  </h3>
                </li>
              </ol>
            </div>
          </section>
        </section>
        <Footer />
      </div>
    </>
  )
}
