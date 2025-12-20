import { axiosInstance } from "./axiosInstance"

// Tournament list
export interface Tournament {
  _id: number
  name: string
  dates: string
  venue: string
  location: string
  points?: string
  status: "upcoming" | "completed"
  year: string
  month: string
  logo?: string
}


// GET Tournaments
export const getTournaments = async (): Promise<Tournament[]> => {
  const response = await axiosInstance.get("/web/tournament")
  const rawData = response.data?.data || response.data || []

  return rawData.map((item: any) => {
    // Get main venue
    const mainVenue = item.venues && item.venues.length > 0 ? item.venues[0].mainLocation : "TBD"

    // Get location with subLocations
    const subLocations = item.venues?.[0]?.subLocations?.map((s: any) => s.name).join(", ") || ""
    const location = subLocations ? `${mainVenue} (${subLocations})` : mainVenue

    // Format start and end dates
    const startDate = new Date(item.schedule.startDate)
    const endDate = new Date(item.schedule.endDate)

    const formattedDates = `${startDate.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} - ${endDate.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`

    return {
      _id: item._id,
      name: item.name,
      dates: formattedDates,
      venue: mainVenue,
      location: location,
      year: startDate.getFullYear().toString(),
      month: startDate.toLocaleDateString("en-US", { month: "long" }),
      status: item.status || "upcoming",
      logo: item.logoUrl || "",
    }
  })
}

