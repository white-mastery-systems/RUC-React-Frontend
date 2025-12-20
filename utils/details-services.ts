  import { axiosInstance } from "./axiosInstance"

  export interface TournamentDetails {
    _id: string
    name: string
    description?: string
    schedule: {
      startDate: string
      endDate: string
    }
    venues: Array<{
      mainLocation: string
      subLocations: Array<{
        name: string
        address?: string
      }>
    }>
    status: string
    logoUrl?: string
    prizePool?: string
    registrationStatus?: string
    categories?: Array<{
      name: string
      participants: number
    }>
    players?: Array<{
      _id: string
      name: string
      category: string
      ranking?: number
      country?: string
    }>
    schedule_matches?: Array<{
      _id: string
      date: string
      time: string
      court: string
      category: string
      status: string
      p1list?: { name: string }
      p2list?: { name: string }
    }>
    draws?: any
    data?: any[]
    time?: string
  }

  export interface PlayerDetails {
    _id: string
    firstName: string
    middleName?: string
    lastName: string
    gender: string
    passportPhoto: string
    dateOfBirth?: string
    tshirtSize?: string
  }

  export const getTournamentDetails = async (id: string): Promise<any> => {
    const response = await axiosInstance.get(`/web/tournament/live-tournament-details/${id}`)
    const data = response.data?.data || response.data

    console.log('Raw API Response:', data)
    
    if (Array.isArray(data) && data.length > 0) {
      console.log('First match sample:', data[0])
      console.log('p1list in first match:', data[0].p1list)
      console.log('p2list in first match:', data[0].p2list)
    }

    return data
  }

  export interface FormatWithPlayers {
    FormatId: string
    formatName: string
    rounds: number
    participant: Array<{
      ids: string[]
      selected: boolean
      scheduled: boolean
      _id: string
      details: PlayerDetails[]
    }>
  }

  export const getTournamentPlayers = async (tournamentId: string): Promise<FormatWithPlayers[]> => {
    try {
      const response = await axiosInstance.get(`/web/tournament/live-tournament-player/${tournamentId}`)
      const data = response.data?.data || response.data
      
      console.log('Players API Response:', data)
      
      // Handle different response structures
      if (Array.isArray(data)) {
        return data
      } else {
        console.warn('Unexpected players API response structure:', data)
        return []
      }
    } catch (error) {
      console.error('Error fetching tournament players:', error)
      return []
    }
  }