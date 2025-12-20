"use client";
import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import Footer from "../../footer/page";
import Header from "../../header/page";
import { Button } from "@/components/ui/button";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { ChevronDown, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import AnimatedSection from "@/app/components/AnimatedSection/page";
import Image from "next/image";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

interface FormData {
  firstName: string;
  middleName?: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  email: string;
  mobileCountryCode: string;
  mobile: string;
  movieSlots: string[];
  numberOfTickets: string;
  declareAccurate: boolean;
  otp?: string;
}

interface MovieSlot {
  id: string;
  date: string;
  displayDate: string;
  displayTime: string;
  dateValue: string;
  movie: string;
  poster: string;
  ticket_count: number;
}

// const MOVIE_SLOTS = [
//   {
//     id: "slot 1",
//     date: "03 September 2025",
//     time: "10:00 AM",
//     dateValue: "2025-09-03T10:00:00.000Z",
//     Movie: "⁠Iruddhi Suttru",
//     poster: "/images/movies/irudhi-suttru-poster.jpg",
//   },
//   {
//     id: "slot 2",
//     date: "03 September 2025",
//     time: "01:00 PM",
//     dateValue: "2025-09-03T01:00:00.000Z",
//     Movie: "Kanaa",
//     poster: "/images/movies/kanaa.webp",
//   },
//   {
//     id: "slot 3",
//     date: "03 September 2025",
//     time: "04:15 PM",
//     dateValue: "2025-09-03T14:15:00.000Z",
//     Movie: "⁠⁠Creed 3",
//     poster: "/images/movies/creed.jpeg",
//   },
//   {
//     id: "slot 4",
//     date: "04 September 2025",
//     time: "10:00 AM",
//     dateValue: "2025-09-04T10:00:00.000Z",
//     Movie: "Karate Kid",
//     poster: "/images/movies/karatekid-poster.jpg",
//   },
//   {
//     id: "slot 5",
//     date: "04 September 2025",
//     time: "12:30 PM",
//     dateValue: "2025-09-04T12:30:00.000Z",
//     Movie: "Lubber Pandhu",
//     poster: "/images/movies/lubber-pandhu-poster.jpg",
//   },
//   {
//     id: "slot 6",
//     date: "04 September 2025",
//     time: "3:30 PM",
//     dateValue: "2025-09-04T15:30:00.000Z",
//     Movie: "F1 - The Movie",
//     poster: "/images/movies/f1-the-movie-poster.jpg",
//   },
// ];

export default function RegisterLayout() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showVerify, setShowVerify] = useState(false);
    const [MOVIE_SLOTS, setMovieSlots] = useState<MovieSlot[]>([]);
  const router = useRouter();


useEffect(() => {
  async function fetchMovies() {
    try {
      const { data } = await axios.get(
        "https://tools.yourstore.io/api/ruc/getAllMovieTickets"
      );

      // Ensure unique IDs and proper date mapping
      const processedSlots = (data.data || []).map((slot, index) => ({
        ...slot,
        id: slot.slotId,
        // Make sure dateValue exists for the backend
        dateValue: slot.date, // Use the date field from API as dateValue
        //  ticket_count: slot.movie === "Kanaa" ? 0 : slot.ticket_count,
      }));

      setMovieSlots(processedSlots);
    } catch (err) {
      console.error("Error fetching movies:", err);
    }
  }
  fetchMovies();
}, []);

  
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      firstName: "",
      middleName: "",
      lastName: "",
      dateOfBirth: "",
      gender: "",
      email: "",
      mobileCountryCode: "",
      mobile: "",
      movieSlots: [],
      numberOfTickets: "",
      declareAccurate: false,
      otp: "",
    },
  });

  const [countryOptions, setCountryOptions] = useState<
    { value: string; label: string; flag: string }[]
  >([]);
  const [countryCodeOptions, setCountryCodeOptions] = useState<
    {
      value: string;
      label: string;
      code: string;
      uniqueKey: string;
      flag: string;
      name: string;
    }[]
  >([]);
  const [isLoadingCountries, setIsLoadingCountries] = useState(true);

  const selectedSlots = watch("movieSlots") || [];

const toggleSlot = (slotId: string) => {
  const currentSlots = getValues("movieSlots") || [];
  let newSlots: string[];

  if (currentSlots.includes(slotId)) {
    // Remove slot
    newSlots = currentSlots.filter((slot) => slot !== slotId);
  } else {
    // Add slot (max 1) - replace the existing selection
    newSlots = [slotId]; // Only allow one slot
  }

  setValue("movieSlots", newSlots);
};

  useEffect(() => {
    const fetchCountries = async () => {
      if (countryOptions.length > 0) return;

      try {
        setIsLoadingCountries(true);
        const res = await axios.get(
          "https://restcountries.com/v2/all?fields=name,alpha2Code,callingCodes,flag"
        );

        // For nationality dropdown
        const countries = res.data
          .map((c: any) => ({
            value: c.name,
            label: c.name,
            flag: c.flag,
          }))
          .sort((a: any, b: any) => a.value.localeCompare(b.value));

        // For country code dropdown - Remove duplicates and create unique keys
        const countryCodeMap = new Map();
        res.data
          .filter((c: any) => c.callingCodes && c.callingCodes.length > 0)
          .forEach((c: any) => {
            const code = c.callingCodes[0];
            if (!countryCodeMap.has(code)) {
              countryCodeMap.set(code, {
                value: `+${code}`,
                label: `${c.name} (+${code})`,
                code: code,
                flag: c.flag,
                name: c.name,
                uniqueKey: `${c.alpha2Code}-${code}`,
              });
            }
          });

        const countryCodes = Array.from(countryCodeMap.values()).sort(
          (a: any, b: any) => a.name.localeCompare(b.name)
        );

        setCountryOptions(countries);
        setCountryCodeOptions(countryCodes);
      } catch (err) {
        console.error("Error fetching countries", err);
      } finally {
        setIsLoadingCountries(false);
      }
    };

    fetchCountries();
  }, []);

  const inputClass =
    "w-full h-12 px-4 border border-white/40 rounded-lg bg-transparent text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200";

  const LabeledInput = ({
    label,
    placeholder,
    type = "text",
    required = false,
    maxLength,
    name,
    register: registerProp,
    error,
  }: {
    label: string;
    placeholder: string;
    type?: string;
    required?: boolean;
    maxLength?: number;
    name: keyof FormData;
    register: any;
    error?: string;
  }) => {
    const validationRules: any = {
      required: required ? `${label} is required` : false,
    };

    // Name field validation - only allow alphabets and spaces
    if (["firstName", "middleName", "lastName"].includes(name)) {
      validationRules.pattern = {
        value: /^[A-Za-z\s]*$/,
        message: "Only alphabets and spaces are allowed",
      };
    }

    if (type === "email") {
      validationRules.pattern = {
        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        message: "Invalid email format",
      };
    }

    if (maxLength) {
      validationRules.maxLength = {
        value: maxLength,
        message: `Maximum ${maxLength} characters allowed`,
      };
    }

    if (type === "date") {
      validationRules.validate = (value: string) => {
        if (!value) return true;
        const date = new Date(value);
        const today = new Date();
        const minDate = new Date("1900-01-01");

        if (date > today) return "Date cannot be in the future";
        if (date < minDate) return "Date cannot be before 1900";
        return true;
      };
    }

    return (
      <div>
        <label className="block mb-1 text-sm font-medium">{label}</label>
        <input
          type={type}
          placeholder={placeholder}
          className={`${inputClass} ${error ? "border-red-500" : ""}`}
          {...registerProp(name, validationRules)}
          {...(type === "date" && {
            min: "1900-01-01",
            max: new Date().toISOString().split("T")[0],
          })}
        />
        {error && <span className="text-red-500 text-sm mt-1">{error}</span>}
      </div>
    );
  };

  // Enhanced Phone Input Component with Search Functionality
  const PhoneInput = ({
    label,
    placeholder,
    required = false,
    control,
    errors,
  }: {
    label: string;
    placeholder: string;
    required?: boolean;
    control: any;
    errors: any;
  }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    // Filter country codes based on search term
    const filteredCountryCodes = countryCodeOptions.filter(
      (country) =>
        country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        country.value.includes(searchTerm) ||
        country.code.includes(searchTerm)
    );

    return (
      <div>
        <label className="block mb-1 text-sm font-medium">{label}</label>
        <div className="flex gap-2">
          <div className="w-1/3 relative">
            <Controller
              name="mobileCountryCode"
              control={control}
              rules={{
                required: required ? "Country code is required" : false,
              }}
              render={({ field }) => (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className={`w-full h-12 rounded-lg bg-transparent text-gray-900 border border-white/40 px-4 focus:outline-none focus:ring-1 
                    focus:ring-blue-500 focus:border-blue-500 flex items-center justify-between text-left transition-all duration-200 ${
                      errors.mobileCountryCode ? "border-red-500" : ""
                    }`}>
                    <div className="flex items-center gap-2 min-w-0">
                      {field.value ? (
                        (() => {
                          const selectedCountry = countryCodeOptions.find(
                            (c) => c.value === field.value
                          );
                          return selectedCountry ? (
                            <>
                              <img
                                src={
                                  selectedCountry.flag ||
                                  "/placeholder.svg?height=12&width=16"
                                }
                                alt={selectedCountry.name}
                                width={16}
                                height={12}
                                className="flex-shrink-0"
                              />
                              <span className="truncate text-sm text-white">
                                {selectedCountry.value}
                              </span>
                            </>
                          ) : (
                            <span className="text-white/70">Code</span>
                          );
                        })()
                      ) : (
                        <span className="text-white/70">Code</span>
                      )}
                    </div>
                    <ChevronDown className="h-4 w-4 flex-shrink-0 text-white" />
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
                            className="w-full pl-8 pr-3 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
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
                              onClick={() => {
                                field.onChange(country.value);
                                setIsOpen(false);
                                setSearchTerm("");
                              }}
                              className="w-full px-3 py-2 text-left hover:bg-gray-100 flex items-center gap-2 text-black text-sm">
                              <img
                                src={
                                  country.flag ||
                                  "/placeholder.svg?height=12&width=16"
                                }
                                alt={country.name}
                                width={16}
                                height={12}
                              />
                              <span className="truncate">{country.label}</span>
                            </button>
                          ))
                        ) : (
                          <div className="px-3 py-2 text-gray-500 text-sm">
                            No countries found
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            />
            {errors.mobileCountryCode && (
              <span className="text-red-500 text-sm mt-1">
                {errors.mobileCountryCode.message}
              </span>
            )}
          </div>
          <div className="w-2/3">
            <Controller
              name="mobile"
              control={control}
              rules={{
                required: required ? "Mobile number is required" : false,
                pattern: {
                  value: /^[0-9]{10,15}$/,
                  message: "Mobile number must be 10-15 digits",
                },
              }}
              render={({ field }) => (
                <input
                  type="tel"
                  placeholder={placeholder}
                  className={`${inputClass} ${
                    errors.mobile ? "border-red-500" : ""
                  }`}
                  value={field.value}
                  onChange={(e) => {
                    let value = e.target.value.replace(/[^\d]/g, "");
                    if (value.length > 15) value = value.slice(0, 15);
                    field.onChange(value);
                  }}
                  inputMode="numeric"
                />
              )}
            />
            {errors.mobile && (
              <span className="text-red-500 text-sm mt-1">
                {errors.mobile.message}
              </span>
            )}
          </div>
        </div>

        {/* Click outside to close */}
        {isOpen && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => {
              setIsOpen(false);
              setSearchTerm("");
            }}
          />
        )}
      </div>
    );
  };

  const SelectInput = ({
    label,
    name,
    options,
    required = false,
    control,
    error,
  }: {
    label: string;
    name: keyof FormData;
    options: { value: string; label: string }[];
    required?: boolean;
    control: any;
    error?: string;
  }) => {
    return (
      <div className="w-full">
        <label className="block mb-2 text-white">{label}</label>
        <Controller
          name={name}
          control={control}
          rules={{ required: required ? `${label} is required` : false }}
          render={({ field }) => (
            <select
              className={`w-full h-12 rounded-lg bg-transparent text-white border border-white/40 px-4 focus:outline-none 
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none transition-all duration-200 ${
                error ? "border-red-500" : ""
              }`}
              value={field.value}
              onChange={field.onChange}>
              <option className="bg-white text-black" value="">
                Select {label}
              </option>
              {options.map((option) => (
                <option
                  key={option.value}
                  className="bg-white text-black"
                  value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          )}
        />
        {error && <span className="text-red-500 text-sm mt-1">{error}</span>}
      </div>
    );
  };

  // Movie Slots Component
  const MovieSlotsInput = ({
    label,
    control,
    error,
  }: {
    label: string;
    control: any;
    error?: string;
  }) => {
    return (
      <div className="md:col-span-2">
        <label className="block mb-4 text-white font-medium">{label}</label>

        <Controller
          name="movieSlots"
          control={control}
          rules={{
            required: "Please select 1 movie slot",
            validate: (value) => {
              if (!value || value.length === 0) {
                return "Please select 1 movie slot";
              }
              if (value.length > 1) {
                return "Only 1 slot allowed";
              }
              return true;
            },
          }}
          render={({ field }) => (
            <div className="space-y-6">
              {/* 03 September 2025 */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">
                  03 September 2025
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {Array.isArray(MOVIE_SLOTS) && MOVIE_SLOTS.slice(0, 3).map((slot, index) => {
                    const isChecked = selectedSlots.includes(slot.id);
                    const wouldExceedLimit =
                      !isChecked && selectedSlots.length >= 1; // Changed from 2 to 1
                    const isSoldOut = slot.ticket_count === 0;
                    const isDisabled = wouldExceedLimit || isSoldOut;

                    return (
                      <div
                        className="rounded-lg border border-[#ccc] p-4"
                        key={slot.id || index}>
                        <div className="flex justify-between pb-2">
                          <span className="text-sm font-medium">
                            Movie {index + 1}
                          </span>
                          <span className="text-sm font-semibold">
                            {slot.displayTime}
                          </span>
                          <span className="text-sm font-semibold">
                            Tickets: {slot.ticket_count}
                          </span>
                        </div>
                        <label
                          className={`flex items-center justify-between gap-3 p-2 rounded transition-all cursor-pointer ${
                            isChecked
                              ? "bg-primary/20 border-primary text-white"
                              : "border-white/30 hover:border-white/50"
                          } ${
                            isDisabled
                              ? "opacity-50 cursor-not-allowed"
                              : "cursor-pointer"
                          }`}
                          title={
                            wouldExceedLimit
                              ? "Only 1 slot allowed" // Updated message
                              : ""
                          }>
                          <div className="flex gap-3">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleSlot(slot.id)}
                              disabled={isDisabled || isSoldOut}
                              className="accent-primary scale-125"
                            />
                            <span className="text-lg font-semibold">
                              {slot.movie}
                            </span>
                          </div>
                          <div className="flex justify-end object-cover rounded-md">
                            <Image
                              src={slot.poster}
                              alt="Movie Poster"
                              width={100}
                              height={150}
                              className="h-28 w-24 object-cover rounded-md"
                            />
                          </div>
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 04 September 2025 */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">
                  04 September 2025
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {Array.isArray(MOVIE_SLOTS) && MOVIE_SLOTS.slice(3, 6).map((slot, index) => {
                    const isChecked = selectedSlots.includes(slot.id);
                    const wouldExceedLimit =
                      !isChecked && selectedSlots.length >= 1; // This was already correct
                    const isSoldOut = slot.ticket_count === 0;
                    const isDisabled = wouldExceedLimit || isSoldOut;

                    return (
                      <div
                        className="rounded-lg border border-[#ccc] p-4"
                        key={slot.id}>
                        <div className="flex justify-between pb-2">
                          <span className="text-sm font-medium">
                            Movie {index + 1}
                          </span>
                          <span className="text-sm font-semibold">
                            {slot.displayTime}
                          </span>
                          <span className="text-sm font-semibold">
                            Tickets: {slot.ticket_count}
                          </span>
                        </div>
                        <label
                          className={`flex items-center justify-between gap-3 p-2 rounded transition-all cursor-pointer ${
                            isChecked
                              ? "bg-primary/20 border-primary text-white"
                              : "border-white/30 hover:border-white/50"
                          } ${
                            isDisabled
                              ? "opacity-50 cursor-not-allowed"
                              : "cursor-pointer"
                          }`}
                          title={
                            wouldExceedLimit
                              ? "Only 1 slot allowed" // Updated message
                              : ""
                          }>
                          <div className="flex gap-3">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleSlot(slot.id)}
                              disabled={isDisabled || isSoldOut}
                              className="accent-primary scale-125"
                            />
                            <span className="text-lg font-semibold">
                              {slot.movie}
                            </span>
                          </div>
                          <div className="flex justify-end object-cover rounded-md">
                            <Image
                              src={slot.poster}
                              alt="Movie Poster"
                              width={100}
                              height={150}
                              className="h-28 w-24 object-cover rounded-md"
                            />
                          </div>
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Selection summary */}
              {selectedSlots.length > 0 && (
                <div className="bg-blue-500/20 border border-blue-500/40 rounded-lg p-4">
                  <p className="text-white font-medium mb-2">
                    Selected Slot (1/1): {/* Updated text */}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedSlots.map((slotId) => {
                      const slot = MOVIE_SLOTS.find((s) => s.id === slotId);
                      return (
                        <span
                          key={slotId}
                          className="bg-primary text-white px-3 py-1 rounded-full text-sm">
                          {slot?.movie} - {slot?.displayDate} - {slot?.displayTime}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        />

        {error && <span className="text-red-500 text-sm mt-2">{error}</span>}
      </div>
    );
  };

  const ParticipantSection = () => {
    return (
      <div className="mb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <LabeledInput
            label="First Name"
            placeholder="Enter First Name"
            name="firstName"
            register={register}
            error={errors.firstName?.message}
            required
          />
          <LabeledInput
            label="Middle Name"
            placeholder="Enter Middle Name"
            name="middleName"
            register={register}
            error={errors.middleName?.message}
          />
          <LabeledInput
            label="Last Name"
            placeholder="Enter Last Name"
            name="lastName"
            register={register}
            error={errors.lastName?.message}
            required
          />
          <LabeledInput
            label="Date of Birth"
            placeholder="Select Date"
            type="date"
            name="dateOfBirth"
            register={register}
            error={errors.dateOfBirth?.message}
            required
          />

          <SelectInput
            label="Gender"
            name="gender"
            options={[
              { value: "Male", label: "Male" },
              { value: "Female", label: "Female" },
            ]}
            control={control}
            error={errors.gender?.message}
            required
          />

          <LabeledInput
            label="Email Address"
            placeholder="Enter Email"
            type="email"
            name="email"
            register={register}
            error={errors.email?.message}
            required
          />

          <PhoneInput
            label="Mobile Number"
            placeholder="Enter mobile number"
            control={control}
            errors={errors}
            required
          />

          <SelectInput
            label="No of Tickets"
            name="numberOfTickets"
            options={[
              { value: "1", label: "1" },
              { value: "2", label: "2" },
            ]}
            control={control}
            error={errors.numberOfTickets?.message}
            required
          />

          {/* Movie Slots Selection */}
          <MovieSlotsInput
            label="Only one Email ID is eligible for a maximum of 2 ticket per movie"
            control={control}
            error={errors.movieSlots?.message}
          />

          {showVerify && (
            <div className="md:col-span-2">
              <label className="block mb-2 text-sm font-semibold text-white">
                OTP Verification
              </label>
              <div className="flex justify-center">
                <Controller
                  name="otp"
                  control={control}
                  rules={{
                    required: "OTP is required",
                    minLength: { value: 6, message: "OTP must be 6 digits" },
                  }}
                  render={({ field }) => (
                    <InputOTP
                      maxLength={6}
                      value={field.value}
                      onChange={field.onChange}>
                      <InputOTPGroup className="gap-3">
                        <InputOTPSlot
                          index={0}
                          className="md:w-12 md:h-12 w-10 h-10 border border-white/40 bg-transparent text-white text-lg font-semibold rounded-lg"
                        />
                        <InputOTPSlot
                          index={1}
                          className="md:w-12 md:h-12 w-10 h-10 border border-white/40 bg-transparent text-white text-lg font-semibold rounded-lg"
                        />
                        <InputOTPSlot
                          index={2}
                          className="md:w-12 md:h-12 w-10 h-10 border border-white/40 bg-transparent text-white text-lg font-semibold rounded-lg"
                        />
                        <InputOTPSlot
                          index={3}
                          className="md:w-12 md:h-12 w-10 h-10 border border-white/40 bg-transparent text-white text-lg font-semibold rounded-lg"
                        />
                        <InputOTPSlot
                          index={4}
                          className="md:w-12 md:h-12 w-10 h-10 border border-white/40 bg-transparent text-white text-lg font-semibold rounded-lg"
                        />
                        <InputOTPSlot
                          index={5}
                          className="md:w-12 md:h-12 w-10 h-10 border border-white/40 bg-transparent text-white text-lg font-semibold rounded-lg"
                        />
                      </InputOTPGroup>
                    </InputOTP>
                  )}
                />
              </div>
              {errors.otp && (
                <div className="text-center mt-2">
                  <span className="text-red-500 text-sm">
                    {errors.otp.message}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-6 space-y-3">
          <label className="block">
            <Controller
              name="declareAccurate"
              control={control}
              rules={{
                required: "You must declare the information is accurate",
              }}
              render={({ field }) => (
                <input
                  type="checkbox"
                  className="mr-2 accent-white"
                  checked={field.value}
                  onChange={field.onChange}
                />
              )}
            />
            Declare all information provided is accurate
          </label>
          {errors.declareAccurate && (
            <span className="text-red-500 text-sm">
              {errors.declareAccurate.message}
            </span>
          )}
        </div>
      </div>
    );
  };

  // State to store booking ID for OTP verification
  const [bookingId, setBookingId] = useState<string>("");

  // Function to handle initial registration and get OTP
  const handleGetOtp = async () => {
    // Validate required fields before getting OTP
    const currentValues = getValues();
    const requiredFields: (keyof FormData)[] = [
      "firstName",
      "lastName",
      "dateOfBirth",
      "gender",
      "email",
      "mobile",
      "mobileCountryCode",
      "movieSlots",
      "numberOfTickets",
    ];

    let hasErrors = false;
    requiredFields.forEach((field) => {
      if (field === "movieSlots") {
        if (!currentValues[field] || currentValues[field].length === 0) {
          hasErrors = true;
        }
      } else if (!currentValues[field]) {
        hasErrors = true;
      }
    });

    if (hasErrors) {
      toast.error("Please fill all required fields before getting OTP", {
        duration: 4000,
        position: "top-center",
        style: {
          background: "#ef4444",
          color: "white",
          fontWeight: "bold",
        },
      });
      return;
    }

    if (!currentValues.declareAccurate) {
      toast.error("Please confirm that all information is accurate", {
        duration: 4000,
        position: "top-center",
        style: {
          background: "#ef4444",
          color: "white",
          fontWeight: "bold",
        },
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Prepare participant data for initial registration
      // Convert selected slots to their corresponding date values
      const selectedSlotData = currentValues.movieSlots.map((slotId) => {
        const slot = MOVIE_SLOTS.find((s) => s.id === slotId);
        return {
          slotId: slotId,
          date: slot?.dateValue,
          displayDate: slot?.displayDate,
          displayTime: slot?.displayTime,
          movie: slot?.movie,
          poster: slot?.poster,
          ticket_count: slot?.ticket_count,
        };
      });

      const participantData = {
        firstName: currentValues.firstName,
        middleName: currentValues.middleName || "",
        lastName: currentValues.lastName,
        dateOfBirth: currentValues.dateOfBirth,
        gender: currentValues.gender,
        email: currentValues.email,
        mobile: `${currentValues.mobileCountryCode}${currentValues.mobile}`,
        movieSlots: selectedSlotData, // Send array of selected slots with dates
        numberOfTickets: parseInt(currentValues.numberOfTickets),
        declarationAccurate: currentValues.declareAccurate,
      };

      console.log("Sending registration data:", participantData);

      // Send registration request to get OTP
      const response = await axios.post(
        "https://tools.yourstore.io/api/ruc/sff_form",
        participantData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Registration response:", response);

      // Check if registration was successful
      if (response.status === 201 && response.data?.status === true) {
        // Store booking ID for OTP verification
        setBookingId(response.data?.data?.bookingId || "");

        // Show OTP verification section
        setShowVerify(true);

        toast.success(response.data?.message || "OTP sent to your email!", {
          duration: 4000,
          position: "top-center",
          style: {
            background: "#10b981",
            color: "white",
            fontWeight: "bold",
          },
        });
      } else {
        toast.error(response.data?.message || "Registration failed", {
          duration: 5000,
          position: "top-center",
          style: {
            background: "#ef4444",
            color: "white",
            fontWeight: "bold",
          },
        });
      }
    } catch (error) {
      console.error("Error during registration:", error);

      let errorMessage = "Error submitting registration. Please try again.";

      if (axios.isAxiosError(error)) {
        if (error.response?.data?.message) {
          errorMessage = error.response.data.message;
        } else if (error.response?.status === 500) {
          errorMessage = "Server error. Please try again later.";
        } else if (error.response?.status === 400) {
          errorMessage =
            error.response.data?.message || "Invalid data provided";
        } else if (
          error.code === "ECONNREFUSED" ||
          error.code === "NETWORK_ERROR"
        ) {
          errorMessage =
            "Network error. Please check your connection and server status.";
        }
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      toast.error(errorMessage, {
        duration: 5000,
        position: "top-center",
        style: {
          background: "#ef4444",
          color: "white",
          fontWeight: "bold",
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Function to handle OTP verification (form submission)
  const onSubmit = async (data: FormData) => {
    if (!showVerify) {
      // If OTP section is not shown, this shouldn't be called
      return;
    }

    if (!data.otp || data.otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP", {
        duration: 4000,
        position: "top-center",
        style: {
          background: "#ef4444",
          color: "white",
          fontWeight: "bold",
        },
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Prepare OTP verification data
      const otpData = {
        email: data.email,
        otp: data.otp,
        bookingId: bookingId,
      };

      console.log("Sending OTP verification:", otpData);

      // Send OTP verification request
      const response = await axios.post(
        "https://tools.yourstore.io/api/ruc/verifyOTP", // Assuming you have this endpoint
        otpData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("OTP verification response:", response);

      // Check if OTP verification was successful
      if (response.status === 200 && response.data?.status === true) {
        toast.success(
          response.data?.message || "Booking confirmed successfully!",
          {
            duration: 4000,
            position: "top-center",
            style: {
              background: "#10b981",
              color: "white",
              fontWeight: "bold",
            },
          }
        );

        // Redirect to success page after successful verification
        setTimeout(() => {
          router.push("/thankyou"); // Redirect to success page
        }, 2000);
      } else {
        toast.error(response.data?.message || "OTP verification failed", {
          duration: 5000,
          position: "top-center",
          style: {
            background: "#ef4444",
            color: "white",
            fontWeight: "bold",
          },
        });
      }
    } catch (error) {
      console.error("Error during OTP verification:", error);

      let errorMessage = "Error verifying OTP. Please try again.";

      if (axios.isAxiosError(error)) {
        if (error.response?.data?.message) {
          errorMessage = error.response.data.message;
        } else if (error.response?.status === 500) {
          errorMessage = "Server error. Please try again later.";
        } else if (error.response?.status === 400) {
          errorMessage =
            error.response.data?.message || "Invalid OTP or expired";
        } else if (
          error.code === "ECONNREFUSED" ||
          error.code === "NETWORK_ERROR"
        ) {
          errorMessage =
            "Network error. Please check your connection and server status.";
        }
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      toast.error(errorMessage, {
        duration: 5000,
        position: "top-center",
        style: {
          background: "#ef4444",
          color: "white",
          fontWeight: "bold",
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div>
        <Header />
        <Toaster />
        <section
          className="relative min-h-screen bg-cover bg-center bg-fixed px-4 py-20"
          style={{ backgroundImage: "url('/images/registration-bg.jpg')" }}>
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60 pointer-events-none z-0"></div>


          <section className="relative z-10">
            {/* logos section */}
            <div className="flex justify-center items-center mb-10">
              <div className="grid gap-4 max-w-6xl w-full mx-auto justify-items-at-center">
                <div className="h-24 w-34 flex items-center justify-center">
                  <Image
                    src="/images/logos/sff-sponsor-2.jpeg"
                    alt="Logo 1"
                    width={180}
                  height={60}
                />
                </div>
              </div>
            </div>
          </section>

          
          {/* Form */}
          <div className="flex justify-center items-center min-h-screen">
            <form
              className="relative z-10 bg-black/70 backdrop-blur-md text-white md:p-10 p-6 rounded-2xl max-w-4xl w-full border border-white/20"
              onSubmit={handleSubmit(onSubmit)}>
              <h2 className="text-center font-anton text-3xl text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mt-6 mb-2">
                SPORTS FILM FESTIVAL
              </h2>
              <h3 className="text-center font-montserrat text-xs text-white md:text-xl uppercase  mt-3">
                SEPTEMBER 3 & 4, 2025 - CHENNAI, INDIA
              </h3>
              <h4 className="text-center font-montserrat text-xl text-white sm:text-xl md:text-xl lg:text-2xl xl:text-3xl uppercase md:mb-10 mt-4 mb-6 font-bold">
                REGISTRATION FORM
              </h4>

              <ParticipantSection />

              {/* Submit */}
              <div className="text-center mt-12">
                {!showVerify && (
                  <Button
                    onClick={handleGetOtp}
                    type="button"
                    className="bg-white text-black hover:bg-white font-bold py-3 px-10 rounded-lg text-sm md:text-base lg:text-lg transition disabled:opacity-50">
                    Get OTP
                  </Button>
                )}

                {showVerify && (
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-primary font-bold py-3 px-10 rounded-lg text-sm md:text-base lg:text-lg transition disabled:opacity-50">
                    {isSubmitting ? "Submitting..." : "Verify OTP"}
                  </Button>
                )}
              </div>
            </form>
          </div>

          {/* Steps */}
          <section className="rounded-2xl max-w-4xl mx-auto mt-28 py-16 md:py-24 bg-black/70 backdrop-blur-md">
            <div className="relative max-w-4xl mx-auto px-4 md:px-8">
              <h2 className="text-white font-belleza text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-semibold mb-6 text-center uppercase">
                Register for the Rise Up Championship – Sports Film Festival
                (SFF)
              </h2>

              <ol className="relative border-l border-white/30 space-y-12 mt-16">
                {/* Step 1 */}
                <li className="ml-6">
                  <div className="absolute w-4 h-4 bg-primary rounded-full -left-2.5 border-2 border-white"></div>
                  <h3 className="text-xl md:text-2xl font-semibold font-belleza">
                    <span className="italic font-medium text-primary">
                      Step 1:
                    </span>{" "}
                    Submit Registration
                  </h3>
                </li>

                {/* Step 2 */}
                <li className="ml-6">
                  <div className="absolute w-4 h-4 bg-primary rounded-full -left-2.5 border-2 border-white"></div>
                  <h3 className="text-xl md:text-2xl font-semibold font-belleza">
                    <span className="italic font-medium text-primary">
                      {" "}
                      Step 2:{" "}
                    </span>{" "}
                    Official Confirmation
                  </h3>
                </li>

                {/* Step 3 */}
                <li className="ml-6">
                  <div className="absolute w-4 h-4 bg-primary rounded-full -left-2.5 md:bottom-0 border-2 border-white"></div>
                  <h3 className="text-xl md:text-2xl font-semibold font-belleza">
                    <span className="italic font-medium text-primary">
                      {" "}
                      Step 3:{" "}
                    </span>
                    See you soon
                  </h3>
                </li>
              </ol>
            </div>
          </section>
        </section>

        {/* AGS */}
        <AnimatedSection>
          <div className="container px-4 py-6 md:px-6 lg:px-8 max-w-6xl">
            <div className="grid lg:grid-cols-4 gap-8 md:gap-12 items-center">
              <div className="text-center lg:text-left lg:col-span-3">
                <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6">
                  AGS Cinemas
                </h2>
                <p className="text-base md:text-lg font-montserrat text-muted-foreground max-w-md lg:max-w-none mx-auto lg:mx-0">
                  Proud partners who bring vision, strength, and support to our
                  journey
                </p>
              </div>
              <div className="lg:col-span-1  gap-3 md:gap-4">
                <div className="flex justify-center items-center p-4 md:p-6 bg-primary/10 rounded-lg border border-border/30 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <Image
                    src="/images/logos/ags-cinemas-white.png"
                    alt="AGS Cinemas"
                    width={150}
                    height={80}
                    className="h-12 md:h-32 w-auto object-contain transition-opacity duration-300"
                  />
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
        <Footer />
      </div>
    </>
  );

}


