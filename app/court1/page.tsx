"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Clock, RefreshCw, AlertCircle } from "lucide-react"
import { useState, useEffect, useRef, useCallback } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { getLiveMatch, convertApiToMatchResult, type MatchResult } from "@/utils/score-service"

export default function TournamentResults() {
  const [timer, setTimer] = useState({ hours: 0, minutes: 0, seconds: 0 })
  const [matchData, setMatchData] = useState<MatchResult | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  const apiIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const isApiCallInProgressRef = useRef(false)

  const COURT_FILTER = "Court 1"

  // Function to calculate elapsed time since match start
  const calculateElapsedTime = useCallback((startTime: string) => {
    const start = new Date(startTime)
    const now = new Date()
    const diffInMs = now.getTime() - start.getTime()
    
    if (diffInMs < 0) {
      // Match hasn't started yet
      return { hours: 0, minutes: 0, seconds: 0 }
    }
    
    const totalSeconds = Math.floor(diffInMs / 1000)
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60
    
    return { hours, minutes, seconds }
  }, [])

  const fetchLiveMatchData = useCallback(async () => {
    if (isApiCallInProgressRef.current) return;

    try {
      isApiCallInProgressRef.current = true;
      setError(null);

      const liveMatches = await getLiveMatch(COURT_FILTER);

      if (liveMatches && liveMatches.length > 0) {
        const courtMatch =
          liveMatches.find((match) => match.court === COURT_FILTER) ||
          liveMatches[0];

        const convertedMatch = convertApiToMatchResult(courtMatch);
        setMatchData(convertedMatch);
        setLastUpdated(new Date());
        
        // Update timer immediately when new match data is received
        if (convertedMatch.startTime) {
          const elapsed = calculateElapsedTime(convertedMatch.startTime);
          setTimer(elapsed);
        }
      } else {
        setMatchData(null);
      }
    } catch (err) {
      console.error("Error fetching live match data:", err);
      setError("Failed to load live match data");
      setMatchData(null);
    } finally {
      if (loading) {
        setLoading(false);
      }
      isApiCallInProgressRef.current = false;
    }
  }, [COURT_FILTER, loading, calculateElapsedTime]);

  const getFallbackMatchData = (): MatchResult => ({
    leftTeam: {
      players: [
        {
          name: "David Creswell",
          country: "USA",
          flagEmoji: "🇺🇸",
          image: "/images/athletes/3.jpeg",
        },
        {
          name: "Yvon Martinez",
          country: "BRA",
          flagEmoji: "🇧🇷",
          image: "/images/athletes/5.jpeg",
        },
      ],
      isWinner: true,
    },
    rightTeam: {
      players: [
        {
          name: "Joel Clark",
          country: "USA",
          flagEmoji: "🇺🇸",
          image: "/images/athletes/4.jpeg",
        },
        {
          name: "Jessica Thomas",
          country: "USA",
          flagEmoji: "🇺🇸",
          image: "/images/athletes/7.jpeg",
        },
      ],
      isWinner: false,
    },
    scores: ["11", "5", "12", "10", "11", "9"],
    court: COURT_FILTER,
    formatName: "Mixed Doubles",
    roundNumber: 32,
    startTime: new Date().toISOString(), // Add current time as fallback
  })

  // Helper function to check if a player is currently serving
  const isPlayerServing = (playerId: string) => {
    if (!matchData?.serve || !playerId) return false;
    return matchData.serve === playerId;
  };

  // Format timer display
  const formatTimer = (timer: { hours: number; minutes: number; seconds: number }) => {
    if (timer.hours > 0) {
      return `${timer.hours.toString().padStart(2, '0')}:${timer.minutes.toString().padStart(2, '0')}:${timer.seconds.toString().padStart(2, '0')}`
    }
    return `${timer.minutes.toString().padStart(2, '0')}:${timer.seconds.toString().padStart(2, '0')}`
  }

  useEffect(() => {
    console.log(`[v0] Setting up API interval for ${COURT_FILTER}`)

    fetchLiveMatchData()

    if (apiIntervalRef.current) {
      clearInterval(apiIntervalRef.current)
    }

    apiIntervalRef.current = setInterval(() => {
      console.log(`[v0] Interval triggered - fetching data for ${COURT_FILTER}`)
      fetchLiveMatchData()
    }, 8000) // 8 seconds

    return () => {
      console.log(`[v0] Cleaning up API interval for ${COURT_FILTER}`)
      if (apiIntervalRef.current) {
        clearInterval(apiIntervalRef.current)
        apiIntervalRef.current = null
      }
    }
  }, [fetchLiveMatchData])

  // Debug effect to log matchData when it changes
  useEffect(() => {
    if (matchData) {
      console.log('=== MATCH DATA DEBUG ===');
      console.log('Full matchData:', matchData);
      console.log('Serve field:', matchData.serve);
      console.log('Start time:', matchData.startTime);
      console.log('Left team players:', matchData.leftTeam.players);
      console.log('Right team players:', matchData.rightTeam.players);
      console.log('========================');
    }
  }, [matchData])

  // Timer effect - updates every second based on startTime
  useEffect(() => {
    console.log("[v0] Setting up timer interval")

    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current)
    }

    timerIntervalRef.current = setInterval(() => {
      if (matchData?.startTime) {
        const elapsed = calculateElapsedTime(matchData.startTime);
        setTimer(elapsed);
      }
    }, 1000)

    return () => {
      console.log("[v0] Cleaning up timer interval")
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current)
        timerIntervalRef.current = null
      }
    }
  }, [matchData?.startTime, calculateElapsedTime])

  // Only show initial loading screen, not on subsequent API calls
  if (loading && !matchData) {
    return (
      <div className="min-h-screen relative overflow-hidden theme-pickleball flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#1E4399_0%,_#101131_100%)]" />
        <div className="relative z-10 text-center text-white">
          <RefreshCw className="w-12 h-12 animate-spin  mx-auto mb-4" />
          <p className="text-xl font-montserrat">Loading live match data for {COURT_FILTER}...</p>
        </div>
      </div>
    )
  }

  if (!matchData) {
    return (
      <div className="min-h-screen relative overflow-hidden theme-pickleball flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#1E4399_0%,_#101131_100%)]" />
        <div className="relative z-10 text-center text-white">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 text-red-400" />
          <p className="text-xl font-montserrat mb-4">No live match available for {COURT_FILTER}</p>
          <Button onClick={fetchLiveMatchData} className="bg-primary hover:bg-primary/80">
            Refresh
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden theme-pickleball">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#1E4399_0%,_#101131_100%)]" />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)`,
          backgroundSize: "20px 20px",
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-white to-primary opacity-80" />
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-white to-primary opacity-80" />

      <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
        {error && (
          <div className="bg-red-500/20 backdrop-blur-sm px-3 py-1 rounded-lg border border-red-500/50 text-red-200 text-sm">
            {error}
          </div>
        )}
        <Button
          onClick={fetchLiveMatchData}
          disabled={isApiCallInProgressRef.current}
          size="sm"
          className="bg-primary/20 hover:bg-primary/30 border border-primary/50"
        >
          <RefreshCw className={`w-4 h-4 text-white ${isApiCallInProgressRef.current ? "animate-spin" : ""}`} />
        </Button>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen p-6 text-white">
        <div className="text-center mb-8 relative">
          <div className="absolute inset-0 " />
          <div className="relative">
            <div className="flex items-end justify-center mb-8 pt-4 gap-4">
              <Image
                src="/images/Black-Theme-Secondary-Logo.png"
                alt="RUC Logo"
                width={140}
                height={80}
                className="mr-4 drop-shadow-lg"
              />
              <Image
                src="/images/RUC-logo.png"
                alt="RUC Logo"
                width={100}
                height={80}
                className="mr-4 drop-shadow-lg"
              />
            </div>
            <h2 className="text-center font-anton text-white text-3xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mb-6">
              RISE UP CHAMPIONSHIP - PICKLEBALL BY THE BAY
            </h2>
            <div className="font-montserrat text-xl sm:text-2xl md:text-xl lg:text-2xl xl:text-3xl text-white uppercase mt-2">
              {matchData.formatName}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between items-center gap-4 md:flex-row mb-8">
          <div className="flex items-center gap-4">
            <div className="bg-black/30 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/20">
              <div className="text-xl sm:text-2xl md:text-xl lg:text-2xl xl:text-3xl font-montserrat text-white font-semibold">
                ROUND {matchData.roundNumber}
              </div>
            </div>
          </div>

          {/* Timer Display */}
          <div className="flex items-center gap-4">
            <div className="bg-black/30 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/20 flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              <div className="font-montserrat text-xl sm:text-2xl md:text-xl lg:text-2xl xl:text-3xl font-semibold text-white">
                {formatTimer(timer)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="bg-black/30 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/20">
              <div className="font-montserrat text-xl sm:text-2xl md:text-xl lg:text-2xl xl:text-3xl font-semibold text-white">
                {matchData.court}
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 items-center justify-center">
          <div className="flex flex md:flex-row flex-col items-center justify-center gap-16 md:gap-24 md:pt-0 pt-5">
            <div className="flex flex-col items-center space-y-8">
              <div className="flex flex-col space-y-6">
                {matchData.leftTeam.players.map((player, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div className="ring-4 ring-primary/10 rounded-full shadow-lg shadow-primary/30 relative">
                      <Avatar className="w-24 h-24 md:w-28 md:h-28 border-4 border-white/20">
                        <AvatarImage src={player.image || "/placeholder.svg"} alt={player.name} />
                        <AvatarFallback className="bg-black/40 text-white text-xl font-bold border-2 border-white/30">
                          {player.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      {/* Serve indicator - only show for the current serving player */}
                      {isPlayerServing(player._id) && (
                        <div className="absolute -top-2 -right-2">
                          <div className="w-6 h-6 rounded-full bg-yellow-400 border-2 border-white shadow-lg animate-pulse flex items-center justify-center">
                            <div className="w-2 h-2 rounded-full bg-yellow-600"></div>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="text-center mt-3">
                      <div className="font-montserrat font-bold text-base md:text-lg text-white drop-shadow-lg">
                        {player.name}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col space-y-4">
              <div className="bg-black/50 backdrop-blur rounded-lg p-12 shadow-2xl min-w-[300px]">
                {Array.from({ length: matchData.scores.length / 2 }, (_, setIndex) => {
                  const leftScore = matchData.scores[setIndex * 2]
                  const rightScore = matchData.scores[setIndex * 2 + 1]
                  const isLastSet = setIndex === Math.floor(matchData.scores.length / 2) - 1

                  return (
                    <div
                      key={setIndex}
                      className={`flex items-center justify-between gap-12 text-6xl md:text-7xl lg:text-8xl font-anton font-bold p-6 ${
                        !isLastSet ? "mb-4 border-b border-primary/30" : ""
                      }`}
                    >
                      <span className={matchData.leftTeam.isWinner ? "text-primary drop-shadow-lg" : "text-white"}>
                        {leftScore}
                      </span>
                      <span className="text-white/40">-</span>
                      <span className={matchData.rightTeam.isWinner ? "text-primary drop-shadow-lg" : "text-white"}>
                        {rightScore}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="flex flex-col items-center space-y-8">
              <div className="flex flex-col space-y-6">
                {matchData.rightTeam.players.map((player, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div className="ring-4 ring-primary/10 rounded-full shadow-lg shadow-primary/30 relative">
                      <Avatar className="w-24 h-24 md:w-28 md:h-28 border-4 border-primary/20">
                        <AvatarImage src={player.image || "/placeholder.svg"} alt={player.name} />
                        <AvatarFallback className="bg-black/40 text-white text-xl font-bold border-2 border-white/30">
                          {player.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      {/* Show serve indicator for the correct rightTeam player */}
                      {isPlayerServing(player._id) && (
                        <div className="absolute -top-2 -right-2">
                          <div className="w-6 h-6 rounded-full bg-yellow-400 border-2 border-white shadow-lg animate-pulse flex items-center justify-center">
                            <div className="w-2 h-2 rounded-full bg-yellow-600"></div>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="text-center mt-3">
                      <div className="font-montserrat font-bold text-base md:text-lg text-white drop-shadow-lg">
                        {player.name}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}