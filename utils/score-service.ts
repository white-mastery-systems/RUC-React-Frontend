"use client"

import { axiosInstance } from "./axiosInstance"

export interface Player {
  _id: string          // ✅ Required to match serve
  profile: string
  name: string
  country: string
  flagEmoji: string
  image: string
}

export interface Team {
  players: Player[]
  isWinner: boolean
}

export interface MatchResult {
  leftTeam: Team
  rightTeam: Team
  scores: string[]
  court: string
  formatName: string
  roundNumber: number
}

export interface ApiParticipant {
  participantId: string
  playerId?: string[]
  sets: Array<{ score: number }>
  penalty: string
  playerlist?: Array<{
    _id: string
    name: string
    profile: string
  }>
}

export interface LiveMatchApiResponse {
  participant1: ApiParticipant
  participant2: ApiParticipant
  formatName: string
  roundNumber: number
  court: string
  duration: number
  serve?: string // ✅ Add this
  winner?: string,    // ✅ Winner if available
  startTime?: string,      // ✅ Match start time
  matchId?: string                // ✅ Match unique 
}

export interface LiveMatchResponse {
  status: boolean
  message: string
  data: LiveMatchApiResponse[]
}

export const getLiveMatch = async (courtFilter?: string): Promise<LiveMatchApiResponse[]> => {
  try {
    console.log(`[v0] Fetching live match data from API${courtFilter ? ` for ${courtFilter}` : ""}`)
    const response = await axiosInstance.get("/web/tournament/live-match")
    console.log("[v0] Live match API response:", response.data)

    if (response.data && response.data.status && response.data.data) {
      let matches = response.data.data

      // Filter by court if specified
      if (courtFilter) {
        matches = matches.filter(
          (match: LiveMatchApiResponse) => match.court.toLowerCase() === courtFilter.toLowerCase(),
        )
        console.log(`[v0] Filtered matches for ${courtFilter}:`, matches)
      }

      return matches
    }

    return []
  } catch (error) {
    console.error("[v0] Error fetching live match data:", error)
    throw error
  }
}

export const convertApiToMatchResult = (apiData: LiveMatchApiResponse): MatchResult & { serve?: string } => {
  const getCountryFlag = (country: string): string => {
    const countryFlags: { [key: string]: string } = {
      USA: "🇺🇸",
      BRA: "🇧🇷",
      IND: "🇮🇳",
      GBR: "🇬🇧",
      CAN: "🇨🇦",
      AUS: "🇦🇺",
      FRA: "🇫🇷",
      GER: "🇩🇪",
      ESP: "🇪🇸",
      ITA: "🇮🇹",
    }
    return countryFlags[country] || "🏳️"
  }

  const BASE_URL = "https://ruc-api.pripod.com"

  // -------- Left Team Players --------
  const leftTeamPlayers: Player[] = apiData.participant1.playerlist?.length
    ? apiData.participant1.playerlist.map(player => ({
      _id: player._id, // ✅ preserve player id
      profile: player.profile,
      name: player.name,
      country: "USA",
      flagEmoji: getCountryFlag("USA"),
      image: player.profile ? `${BASE_URL}/${player.profile}` : "/images/athletes/default.jpeg",
    }))
    : [
      {
        _id: "default-left",
        profile: "",
        name: "Player 1",
        country: "USA",
        flagEmoji: getCountryFlag("USA"),
        image: "/images/athletes/default.jpeg",
      },
    ]

  // -------- Right Team Players --------
  const rightTeamPlayers: Player[] = apiData.participant2.playerlist?.length
    ? apiData.participant2.playerlist.map(player => ({
      _id: player._id, // ✅ preserve player id
      profile: player.profile,
      name: player.name,
      country: "USA",
      flagEmoji: getCountryFlag("USA"),
      image: player.profile ? `${BASE_URL}/${player.profile}` : "/images/athletes/default.jpeg",
    }))
    : [
      {
        _id: "default-right",
        profile: "",
        name: "Player 2",
        country: "USA",
        flagEmoji: getCountryFlag("USA"),
        image: "/images/athletes/default.jpeg",
      },
    ]

  // -------- Scores --------
  const participant1Sets = apiData.participant1.sets || []
  const participant2Sets = apiData.participant2.sets || []

  const scores: string[] = []
  const maxSets = Math.max(participant1Sets.length, participant2Sets.length)

  for (let i = 0; i < maxSets; i++) {
    scores.push(String(participant1Sets[i]?.score ?? 0))
    scores.push(String(participant2Sets[i]?.score ?? 0))
  }

  // -------- Winner Calculation --------
  let participant1SetsWon = 0
  let participant2SetsWon = 0
  let participant1TotalScore = 0
  let participant2TotalScore = 0

  for (let i = 0; i < maxSets; i++) {
    const p1Score = participant1Sets[i]?.score ?? 0
    const p2Score = participant2Sets[i]?.score ?? 0
    participant1TotalScore += p1Score
    participant2TotalScore += p2Score

    if (p1Score > p2Score) participant1SetsWon++
    else if (p2Score > p1Score) participant2SetsWon++
  }

  const participant1IsWinner =
    participant1SetsWon > participant2SetsWon || participant1TotalScore > participant2TotalScore
  const participant2IsWinner =
    participant2SetsWon > participant1SetsWon || participant2TotalScore > participant1TotalScore

  console.log("[v0] Winner determination:", {
    participant1SetsWon,
    participant2SetsWon,
    participant1TotalScore,
    participant2TotalScore,
    participant1IsWinner,
    participant2IsWinner,
  })

  return {
    leftTeam: {
      players: leftTeamPlayers,
      isWinner: participant1IsWinner,
    },
    rightTeam: {
      players: rightTeamPlayers,
      isWinner: participant2IsWinner,
    },
    scores,
    court: apiData.court,
    formatName: apiData.formatName,
    roundNumber: apiData.roundNumber,
    serve: apiData.serve || null, // ✅ pass serve
    winner: apiData.winner || null,    // ✅ Winner if available
    startTime: apiData.startTime,      // ✅ Match start time
    matchId: apiData._id                // ✅ Match unique 
  }
}