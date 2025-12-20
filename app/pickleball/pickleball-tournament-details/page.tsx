"use client";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Footer from "@/app/footer/page";
import Header from "@/app/header/page";
import { CalendarDays, Clock } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@radix-ui/react-tabs";
import {
  getTournamentDetails,
  getTournamentPlayers,
  type TournamentDetails,
  type PlayerDetails,
} from "@/utils/details-services";
import { useState, useEffect, useRef } from "react";


// Updated interface to match your actual data structure
interface MatchData {
  matchIndex: number;
  participant1: string;
  participant2: string;
  p1list?: Array<{
    name: string;
    id: string;
    gender: string;
    passportPhoto: string;
  }>;
  p2list?: Array<{
    name: string;
    id: string;
    gender: string;
    passportPhoto: string;
  }>;
  liveData?: {
    participant1?: { sets?: Array<{ score: string | number }> };
    participant2?: { sets?: Array<{ score: string | number }> };
    matchStatus?: string;
  };
  court?: string;
  date?: string;
  time?: string;
  playerFormatName?: string;
  matchRoundNumber?: number;
  matchId?: string;
  duration?: number;
}

interface FormattedData {
  [formatName: string]: {
    [roundNumber: string]: MatchData[];
  };
}

interface FormatWithPlayers {
  FormatId: string;
  formatName: string;
  participant: Array<{
    details: PlayerDetails[];
  }>;
}

// Drag Scroll Hook - Simplified and more reliable
const useDragScroll = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    let isDragging = false;

    const handleMouseDown = (e: MouseEvent) => {
      isDown = true;
      isDragging = false;
      element.classList.add('cursor-grabbing');
      startX = e.pageX - element.offsetLeft;
      scrollLeft = element.scrollLeft;
      e.preventDefault();
    };

    const handleMouseLeave = () => {
      isDown = false;
      element.classList.remove('cursor-grabbing');
    };

    const handleMouseUp = () => {
      isDown = false;
      element.classList.remove('cursor-grabbing');
      // Small timeout to prevent click events if dragging
      setTimeout(() => {
        isDragging = false;
      }, 10);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      isDragging = true;
      const x = e.pageX - element.offsetLeft;
      const walk = (x - startX) * 2;
      element.scrollLeft = scrollLeft - walk;
    };

    const handleClick = (e: MouseEvent) => {
      if (isDragging) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    element.addEventListener('mousedown', handleMouseDown);
    element.addEventListener('mouseleave', handleMouseLeave);
    element.addEventListener('mouseup', handleMouseUp);
    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('click', handleClick, true);

    return () => {
      element.removeEventListener('mousedown', handleMouseDown);
      element.removeEventListener('mouseleave', handleMouseLeave);
      element.removeEventListener('mouseup', handleMouseUp);
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('click', handleClick, true);
    };
  }, []);

  return ref;
};

export default function PickleballPage() {
  const [tournaments, setTournaments] = useState<TournamentDetails[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formattedData, setFormattedData] = useState<FormattedData>({});
  const [scheduleData, setScheduleData] = useState<any[]>([]);
  const [playersData, setPlayersData] = useState<FormatWithPlayers[]>([]);
  const [tournamentDataFetched, setTournamentDataFetched] = useState(false);
  const [playersDataFetched, setPlayersDataFetched] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [activeDrawsTab, setActiveDrawsTab] = useState("");

  // Drag scroll state
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const tournamentId = "68d5ab23e0b01103ed054bf0";

  // Handle drag scroll events
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  // Fetch tournament details (for draws and schedule)
  const fetchTournamentDetails = async () => {
    if (tournamentDataFetched) return;

    try {
      setLoading(true);
      const tournamentData = await getTournamentDetails(tournamentId);

      console.log("Tournament data received:", tournamentData);

      let matchesArray = [];

      if (Array.isArray(tournamentData)) {
        console.log("Using data as array directly");
        matchesArray = tournamentData;
      } else if (
        tournamentData.schedule_matches &&
        Array.isArray(tournamentData.schedule_matches)
      ) {
        console.log("Using data.schedule_matches");
        matchesArray = tournamentData.schedule_matches;
      } else if (tournamentData.draws && Array.isArray(tournamentData.draws)) {
        console.log("Using data.draws as array");
        matchesArray = tournamentData.draws;
      } else if (
        tournamentData.draws &&
        typeof tournamentData.draws === "object"
      ) {
        console.log("Extracting from data.draws object");
        const drawsObj = tournamentData.draws;
        matchesArray = [];
        Object.keys(drawsObj).forEach((category) => {
          if (drawsObj[category] && typeof drawsObj[category] === "object") {
            Object.keys(drawsObj[category]).forEach((round) => {
              if (Array.isArray(drawsObj[category][round])) {
                matchesArray = [...matchesArray, ...drawsObj[category][round]];
              }
            });
          }
        });
      } else {
        Object.keys(tournamentData).forEach((key) => {
          if (
            Array.isArray(tournamentData[key]) &&
            tournamentData[key].length > 0
          ) {
            console.log(
              `Found array at data.${key} with length:`,
              tournamentData[key].length
            );
            console.log("Sample item:", tournamentData[key][0]);

            const sampleItem = tournamentData[key][0];
            if (
              sampleItem &&
              (sampleItem.p1list ||
                sampleItem.p2list ||
                sampleItem.participant1 ||
                sampleItem.participant2 ||
                sampleItem.playerFormatName)
            ) {
              matchesArray = tournamentData[key];
              console.log(`Using data.${key} as matches array`);
            }
          }
        });
      }

      console.log("Final matchesArray length:", matchesArray.length);
      console.log("Sample match:", matchesArray[0]);

      if (matchesArray.length === 0) {
        console.log("No matches found");
        setFormattedData({});
        setScheduleData([]);
        setTournaments([tournamentData]);
        setTournamentDataFetched(true);
        return;
      }

      setTournaments([tournamentData]);

      const formatted = matchesArray.reduce((acc, cur, index) => {
        console.log(`Processing match ${index}:`, cur);

        const playerFormatName =
          cur.playerFormatName ||
          cur.formatName ||
          cur.category ||
          cur.division ||
          "Unknown Format";
        const matchRoundNumber =
          cur.matchRoundNumber || cur.roundNumber || cur.round || 1;

        console.log(
          `Match ${index} - Format: ${playerFormatName}, Round: ${matchRoundNumber}`
        );

        if (!acc[playerFormatName]) acc[playerFormatName] = {};
        if (!acc[playerFormatName][matchRoundNumber])
          acc[playerFormatName][matchRoundNumber] = [];

        acc[playerFormatName][matchRoundNumber].push(cur);
        return acc;
      }, {});

      console.log("Final formatted data:", formatted);

      Object.keys(formatted).forEach((format) => {
        Object.keys(formatted[format]).forEach((round) => {
          formatted[format][round].sort(
            (a, b) => (a.matchIndex || 0) - (b.matchIndex || 0)
          );
        });
      });

      setFormattedData(formatted);

      const processScheduleData = (matchesArray) => {
        const scheduledMatches = matchesArray.filter((match) => {
          console.log(
            "Checking match for schedule:",
            match.matchName,
            "liveData:",
            !!match.liveData,
            "matchStatus:",
            match.liveData?.matchStatus
          );
          return match.liveData && match.liveData.matchStatus === "scheduled";
        });

        console.log("Total matches:", matchesArray.length);
        console.log("Scheduled matches:", scheduledMatches.length);

        const groupedByDate = scheduledMatches.reduce((acc, match) => {
          if (!match.date) return acc;

          const matchDate = new Date(match.date);
          const dateKey = matchDate.toISOString().split("T")[0];
          const dayLabel = matchDate
            .toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })
            .toUpperCase();
          const dayName = matchDate
            .toLocaleDateString("en-US", { weekday: "short" })
            .toUpperCase();

          if (!acc[dateKey]) {
            acc[dateKey] = {
              date: dateKey,
              label: dayLabel,
              day: dayName,
              matches: [],
            };
          }

          const getBadgeColor = (playerFormatName) => {
            if (!playerFormatName) return "bg-gray-100";

            const format = playerFormatName.toLowerCase();
            if (format.includes("men") && format.includes("single"))
              return "bg-blue-100";
            if (format.includes("women") && format.includes("single"))
              return "bg-pink-100";
            if (format.includes("men") && format.includes("double"))
              return "bg-green-100";
            if (format.includes("women") && format.includes("double"))
              return "bg-purple-100";
            if (format.includes("mixed")) return "bg-orange-100";

            return "bg-gray-100";
          };

          const scheduleMatch = {
            court: match.court || "TBD",
            type: match.playerFormatName || "MATCH",
            badgeColor: getBadgeColor(match.playerFormatName),
            badgeText: match.playerFormatName || "MATCH",
            players: [
              {
                names: [match.p1list?.[0]?.name || "TBD"],
                scores: [match.liveData?.participant1?.sets?.[0]?.score || 0],
                winner: false,
              },
              {
                names: [match.p2list?.[0]?.name || "TBD"],
                scores: [match.liveData?.participant2?.sets?.[0]?.score || 0],
                winner: false,
              },
            ],
            duration: match.duration
              ? `${Math.floor(match.duration / 60)}:${(match.duration % 60)
                  .toString()
                  .padStart(2, "0")}`
              : "TBD",
            status: match.liveData?.matchStatus?.toUpperCase() || "SCHEDULED",
            time: match.time || "",
          };

          acc[dateKey].matches.push(scheduleMatch);
          return acc;
        }, {});

        return Object.values(groupedByDate).sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
        );
      };

      const scheduleData = processScheduleData(matchesArray);
      console.log("Processed schedule data:", scheduleData);
      setScheduleData(scheduleData);

      Object.keys(formatted).forEach((format) => {
        console.log(
          `${format}:`,
          Object.keys(formatted[format]).reduce((acc, round) => {
            acc[round] = formatted[format][round].length;
            return acc;
          }, {})
        );
      });

      setTournamentDataFetched(true);
    } catch (err) {
      console.error("Tournament fetch error:", err);
      setError(err.message || "Failed to load tournament data.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch players data
  const fetchPlayersData = async () => {
    if (playersDataFetched) return;

    try {
      setLoading(true);
      const playersData = await getTournamentPlayers(tournamentId);

      console.log("Players data received:", playersData);
      setPlayersData(playersData);
      setPlayersDataFetched(true);
    } catch (err) {
      console.error("Players fetch error:", err);
      setError(err.message || "Failed to load players data.");
    } finally {
      setLoading(false);
    }
  };

  // Handle tab changes
  const handleTabChange = (value: string) => {
    setActiveTab(value);

    if ((value === "draws" || value === "schedule") && !tournamentDataFetched) {
      fetchTournamentDetails();
    }

    if (value === "player-list" && !playersDataFetched) {
      fetchPlayersData();
    }
  };

  useEffect(() => {
    // Initial load - no data fetching
  }, []);

  // Enhanced Match Card Component with multiple sets support
  const MatchCard = ({ match, roundType = "normal", isChampion = false }) => {
    console.log("MatchCard - Processing match:", match);

    const player1Name = match.p1list?.length
      ? `${match.p1list[0]?.name || ""}${
          match.p1list[1] ? " / " + match.p1list[1].name : ""
        }`
      : "TBD";

    const player2Name = match.p2list?.length
      ? `${match.p2list[0]?.name || ""}${
          match.p2list[1] ? " / " + match.p2list[1].name : ""
        }`
      : "TBD";

    console.log(`MatchCard - Player names: ${player1Name} vs ${player2Name}`);

    const player1Sets = match.liveData?.participant1?.sets || [];
    const player2Sets = match.liveData?.participant2?.sets || [];

    const maxSets = Math.max(player1Sets.length, player2Sets.length, 1);

    const player1Scores = Array.from(
      { length: maxSets },
      (_, i) => player1Sets[i]?.score || "0"
    );
    const player2Scores = Array.from(
      { length: maxSets },
      (_, i) => player2Sets[i]?.score || "0"
    );

    const court = match.court || "TBD";
    const matchTime = match.time || "";
    const matchDate = match.date ? new Date(match.date) : null;

    const formatDate = (date) => {
      if (!date || isNaN(date.getTime())) return "TBD";
      return date.toLocaleDateString();
    };

    const formatTime = (timeString) => {
      if (typeof timeString === "string" && timeString.trim()) {
        return timeString;
      }
      return "";
    };

    const isSetWinner = (playerScore, opponentScore) => {
      return parseInt(playerScore) > parseInt(opponentScore);
    };

    const getMatchWinner = () => {
      if (player1Sets.length === 0 && player2Sets.length === 0) return null;

      let player1SetsWon = 0;
      let player2SetsWon = 0;

      for (let i = 0; i < maxSets; i++) {
        const p1Score = parseInt(player1Scores[i]) || 0;
        const p2Score = parseInt(player2Scores[i]) || 0;

        if (p1Score > p2Score) player1SetsWon++;
        else if (p2Score > p1Score) player2SetsWon++;
      }

      const setsToWin = Math.ceil(maxSets / 2);
      if (player1SetsWon >= setsToWin) return 1;
      if (player2SetsWon >= setsToWin) return 2;

      return null;
    };

    const matchWinner = getMatchWinner();

    return (
      <div className="w-full mb-2">
        <div className="border border-gray-200 p-2 md:p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow min-h-[100px] md:min-h-[120px]">
          <div className="text-xs text-gray-400 mb-2">
            Match #{match.matchIndex || "N/A"}
          </div>

          <div className="flex justify-between items-start py-1 gap-2">
            <div className="flex items-start gap-1 flex-1 min-w-0">
              <span
                className={`font-medium text-xs md:text-sm leading-tight ${
                  player1Name === "TBD"
                    ? "text-gray-400 italic"
                    : matchWinner === 1
                    ? "text-black font-bold"
                    : "text-black"
                }`}
                style={{ 
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'visible',
                  wordBreak: 'break-word'
                }}
                title={player1Name}>
                {player1Name}
              </span>
            </div>
            <div className="flex gap-1 flex-shrink-0">
              {player1Scores.map((score, index) => {
                const isWinner = isSetWinner(score, player2Scores[index]);
                return (
                  <div
                    key={index}
                    className={`px-1.5 md:px-2 py-1 rounded text-xs font-medium min-w-[20px] md:min-w-[24px] text-center ${
                      isWinner
                        ? "bg-green-100 text-green-800 font-bold"
                        : "bg-gray-100 text-gray-700"
                    }`}>
                    {score}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-between items-start py-1 border-t border-gray-100 gap-2">
            <div className="flex items-start gap-1 flex-1 min-w-0">
              <span
                className={`font-medium text-xs md:text-sm leading-tight ${
                  player2Name === "TBD"
                    ? "text-gray-400 italic"
                    : matchWinner === 2
                    ? "text-black font-bold"
                    : "text-black"
                }`}
                style={{ 
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'visible',
                  wordBreak: 'break-word'
                }}
                title={player2Name}>
                {player2Name}
              </span>
            </div>
            <div className="flex gap-1 flex-shrink-0">
              {player2Scores.map((score, index) => {
                const isWinner = isSetWinner(score, player1Scores[index]);
                return (
                  <div
                    key={index}
                    className={`px-1.5 md:px-2 py-1 rounded text-xs font-medium min-w-[20px] md:min-w-[24px] text-center ${
                      isWinner
                        ? "bg-green-100 text-green-800 font-bold"
                        : "bg-gray-100 text-gray-700"
                    }`}>
                    {score}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-between items-center text-gray-500 mt-2 pt-1 border-t border-gray-100">
            <span className="font-medium text-xs">Court: {court}</span>
            <div className="flex flex-col items-end text-xs">
              <span>{formatDate(matchDate)}</span>
              <span>{matchTime}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const RoundColumn = ({
    matches,
    roundType,
    roundNumber,
  }: {
    matches: MatchData[];
    roundType: string;
    roundNumber: number;
  }) => {
    console.log(
      `Round ${roundNumber} (${roundType}):`,
      matches.length,
      "matches"
    );

    return (
      <div className="flex flex-col w-full min-h-full">
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-2 h-full">
          {matches.length === 0 ? (
            <div className="text-center text-gray-400 py-8">
              No matches scheduled
            </div>
          ) : (
            <div className="space-y-2">
              {matches.map((match, index) => (
                <MatchCard
                  key={
                    match.matchId ||
                    match._id ||
                    `${roundType}-${match.matchIndex || index}`
                  }
                  match={match}
                  roundType={roundType}
                  isChampion={roundType === "final" && index === 0}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const getRoundName = (roundNumber: number, totalRounds: number): string => {
    const roundsFromEnd = totalRounds - roundNumber + 1;

    switch (roundsFromEnd) {
      case 1:
        return "Final";
      case 2:
        return "Semifinals";
      case 3:
        return "Quarterfinals";
      case 4:
        return "Round of 16";
      case 5:
        return "Round of 32";
      case 6:
        return "Round of 64";
      default:
        return `Round ${roundNumber}`;
    }
  };

  const availableCategories = Object.keys(formattedData).map(
    (formatName, index) => ({
      key: `cat-${index}`,
      formatName: formatName,
      label: formatName,
    })
  );

  const getBadgeColor = (playerFormatName: string) => {
    if (!playerFormatName) return "bg-gray-100";

    const format = playerFormatName.toLowerCase();
    if (format.includes("men") && format.includes("single"))
      return "bg-blue-100";
    if (format.includes("women") && format.includes("single"))
      return "bg-pink-100";
    if (format.includes("men") && format.includes("double"))
      return "bg-green-100";
    if (format.includes("women") && format.includes("double"))
      return "bg-purple-100";
    if (format.includes("mixed")) return "bg-orange-100";

    return "bg-gray-100";
  };

  return (
    <div className="flex flex-col min-h-[100dvh] theme-pickleball">
      <style jsx global>{`
        .drag-scroll {
          cursor: grab;
          user-select: none;
          overflow-x: auto;
          overflow-y: hidden;
        }

        .drag-scroll.cursor-grabbing,
        .drag-scroll:active {
          cursor: grabbing !important;
        }

        .drag-scroll.cursor-grabbing * {
          pointer-events: none;
          user-select: none;
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
          height: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: #e5e7eb;
          border-radius: 4px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #9ca3af;
          border-radius: 4px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #6b7280;
        }

        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #9ca3af #e5e7eb;
        }
      `}</style>
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 bg-gray-50">
          <div className="container px-4 md:px-6 lg:px-8 max-w-full mx-auto">
            <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden mb-8 shadow-xl">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2149434129.jpg-Pl5IGdae4lH1gbGuql6IiT1Fk3J2CG.jpeg"
                alt="Tournament banner"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
              <div className="absolute inset-0 flex items-center">
                <div className="text-white p-8 md:p-12 space-y-4">
                  <h1 className="font-anton text-3xl md:text-5xl lg:text-6xl uppercase">
                    PICKLEBALL BY THE BAY 2025
                  </h1>
                  <div className="flex flex-col md:flex-row gap-4 text-lg md:text-xl">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="w-5 h-5" />
                      <span>September 26th, 27th & 28th – 2025</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-white rounded-full hidden md:block"></span>
                      <span>VGP Golden Beach Resort - Chennai</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Tabs
              value={activeTab}
              onValueChange={handleTabChange}
              className="w-full">
              <TabsList className="flex flex-col sm:grid grid-cols-2 lg:grid-cols-4 mb-8 bg-white p-2 sm:p-4 rounded-xl shadow-md h-auto gap-2">
                <TabsTrigger
                  value="overview"
                  className="font-montserrat py-3 px-2 font-bold text-sm sm:text-base bg-primary/10 data-[state=active]:bg-primary text-primary-foreground rounded-lg w-full">
                  Overview
                </TabsTrigger>
                <TabsTrigger
                  value="draws"
                  className="font-montserrat py-3 px-2 font-bold text-sm sm:text-base bg-primary/10 data-[state=active]:bg-primary text-primary-foreground rounded-lg w-full">
                  Draws
                </TabsTrigger>
                <TabsTrigger
                  value="schedule"
                  className="font-montserrat py-3 px-2 font-bold text-sm sm:text-base bg-primary/10 data-[state=active]:bg-primary text-primary-foreground rounded-lg w-full">
                  Schedule
                </TabsTrigger>
                <TabsTrigger
                  value="player-list"
                  className="font-montserrat py-3 px-2 font-bold text-sm sm:text-base bg-primary/10 data-[state=active]:bg-primary text-primary-foreground rounded-lg w-full">
                  Player List
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                  {/* Left Content */}
                  <div className="lg:col-span-3 space-y-6">
                    {/* Tournament Main Info */}
                    <Card className="bg-white shadow-md rounded-xl">
                      <CardHeader className="bg-primary-foreground text-primary rounded-t-xl">
                        <CardTitle className="font-anton text-2xl tracking-normal">
                          Tournament Main Info
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-6 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-montserrat font-bold text-gray-700 mb-2">
                              Location
                            </h4>
                            <p className="text-gray-600">
                              VGP Golden Beach Resort - Chennai
                            </p>
                          </div>
                          <div>
                            <h4 className="font-montserrat font-bold text-gray-700 mb-2">
                              Gender
                            </h4>
                            <p className="text-gray-600">Female/Male</p>
                          </div>
                          <div>
                            <h4 className="font-montserrat font-bold text-gray-700 mb-2">
                              Registration
                            </h4>
                            <span className="inline-block bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                              Closed
                            </span>
                          </div>
                          <div>
                            <h4 className="font-montserrat font-bold text-gray-700 mb-2">
                              Total Prize Money
                            </h4>
                            <p className="text-gray-600 font-bold">
                              Rs.25,00,000
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Tournament Structure */}
                    <Card className="bg-white shadow-md rounded-xl">
                      <CardHeader className="bg-primary-foreground text-primary rounded-t-xl">
                        <CardTitle className="font-anton text-2xl tracking-normal">
                          Tournament Structure
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-6">
                        {/* Draws */}
                        <div>
                          <h3 className="font-montserrat font-bold text-lg mb-4 text-gray-700">
                            Draws
                          </h3>
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-montserrat font-semibold text-gray-700 mb-2">
                                Male:
                              </h4>
                              <div className="pl-4 space-y-1 text-gray-600 text-sm">
                                <p>Men's Singles - 32 Participants</p>
                                <p>Men's Doubles - 32 Teams</p>
                              </div>
                            </div>
                            <div>
                              <h4 className="font-montserrat font-semibold text-gray-700 mb-2">
                                Female:
                              </h4>
                              <div className="pl-4 space-y-1 text-gray-600 text-sm">
                                <p>Women's Singles - 16 Participants </p>
                                <p>Women's Doubles - 16 Teams </p>
                                <p>Mixed Doubles - 16 Teams</p>
                              </div>
                            </div>
                            <div>
                              <h4 className="font-montserrat font-semibold text-gray-700 mb-2">
                                Mixed:
                              </h4>
                              <div className="pl-4 space-y-1 text-gray-600 text-sm">
                                <p>Mixed Doubles - 16 Teams</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Sticky Venue Card */}
                  <div className="lg:col-span-1 relative">
                    <Card className="bg-white shadow-md rounded-xl sticky top-20">
                      <CardHeader className="bg-primary/10 rounded-t-xl">
                        <CardTitle className="font-montserrat text-lg text-gray-700">
                          Venue
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-6">
                        <div className="space-y-2">
                          <p className="font-montserrat font-bold text-gray-800">
                            VGP Golden Beach Resort
                          </p>
                          <p className="text-gray-800 text-sm">Beach Lawn</p>
                          <p className="text-gray-600 text-sm">
                            No.5/159, East Coast Road, Injambakkam, Chennai –
                            600 115, Tamil Nadu, India
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              {/* Draws Tab Content */}
              <TabsContent value="draws">
                <Card className="bg-white shadow-md rounded-xl">
                  <CardHeader className="bg-primary-foreground text-primary rounded-t-xl">
                    <CardTitle className="font-anton text-2xl tracking-normal">
                      Tournament Draws
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4">
                    {loading ? (
                      <div className="flex flex-col items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
                        <p className="text-gray-500">
                          Loading tournament draws...
                        </p>
                      </div>
                    ) : Object.keys(availableCategories).length > 0 ? (
                      <Tabs
                        defaultValue={availableCategories[0]?.key}
                        className="w-full">
                        {/* Tab Triggers */}
                        <TabsList className="flex justify-start md:justify-center my-3 gap-1 md:gap-2 overflow-x-auto custom-scrollbar p-2 bg-gray-100 rounded-lg w-full">
                          <div className="flex gap-1 md:gap-2 min-w-max">
                            {availableCategories.map((cat) => (
                              <TabsTrigger
                                key={cat.key}
                                value={cat.key}
                                className="px-2 md:px-4 py-2 rounded text-xs md:text-sm font-medium text-gray-700 whitespace-nowrap flex-shrink-0
                   data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                                {cat.label}
                              </TabsTrigger>
                            ))}
                          </div>
                        </TabsList>

                        {/* Tab Contents */}
                        {availableCategories.map((cat) => {
                          const formatData = formattedData[cat.formatName];
                          if (!formatData) return null;

                          const rounds = Object.keys(formatData).sort(
                            (a, b) => parseInt(a) - parseInt(b)
                          );
                          const totalRounds = rounds.length;

                          return (
                            <TabsContent key={cat.key} value={cat.key} className="w-full">
                              {/* Matches */}
                              <div 
                                ref={scrollContainerRef}
                                onMouseDown={handleMouseDown}
                                onMouseMove={handleMouseMove}
                                onMouseUp={handleMouseUp}
                                onMouseLeave={handleMouseLeave}
                                className={`overflow-x-auto custom-scrollbar drag-scroll w-full ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                                style={{ userSelect: isDragging ? 'none' : 'auto' }}
                              >
                                <div
                                  className="inline-grid gap-3 md:gap-4 pb-4"
                                  style={{
                                    gridTemplateColumns: `repeat(${rounds.length}, minmax(340px, 360px))`,
                                  }}>
                                  {rounds.map((round) => {
                                    const matchCount =
                                      formatData[round]?.length || 0;
                                    return (
                                      <div
                                        key={round}
                                        className="text-center bg-gray-600 text-white py-2 md:py-3 rounded font-bold text-xs md:text-sm px-2">
                                        <div className="truncate">
                                          {getRoundName(
                                            parseInt(round),
                                            totalRounds
                                          )}
                                        </div>
                                        <div className="text-xs font-normal opacity-80">
                                          ({matchCount} matches)
                                        </div>
                                      </div>
                                    );
                                  })}
                                  {rounds.map((round) => (
                                    <RoundColumn
                                      key={round}
                                      matches={formatData[round]}
                                      roundType="normal"
                                      roundNumber={parseInt(round)}
                                    />
                                  ))}
                                </div>
                              </div>
                            </TabsContent>
                          );
                        })}
                      </Tabs>
                    ) : (
                      <div className="text-center py-12">
                        <div className="text-gray-400 text-xl mb-2">🏓</div>
                        <p className="text-gray-500">
                          No tournament data available
                        </p>
                        <p className="text-gray-400 text-sm">
                          Check back later for updates
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Schedule Tab Content */}
              <TabsContent value="schedule">
                <Card className="bg-white shadow-md rounded-xl">
                  <CardHeader className="bg-primary-foreground text-primary rounded-t-xl flex flex-row items-center justify-between">
                    <CardTitle className="font-anton text-2xl tracking-normal">
                      Tournament Schedule
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="p-6">
                    {loading ? (
                      <div className="flex flex-col items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
                        <p className="text-gray-500">Loading schedule...</p>
                      </div>
                    ) : scheduleData.length > 0 ? (
                      <Tabs
                        defaultValue={scheduleData[0]?.date}
                        className="w-full">
                        {/* Dynamic Tabs Content */}
                        {scheduleData.map((day) => (
                          <TabsContent key={day.date} value={day.date}>
                            {day.matches.length > 0 ? (
                              <div className="space-y-6">
                                {day.matches.map((match, idx) => (
                                  <div
                                    key={idx}
                                    className="bg-gray-50 rounded-lg p-4">
                                    {/* Court and Badge */}
                                    <div className="flex justify-between items-center mb-4">
                                      <div className="flex items-center gap-2">
                                        <h3 className="font-montserrat font-bold text-lg text-gray-800">
                                          {match.court}
                                        </h3>
                                        <span className="text-sm text-gray-600">
                                          {match.time}
                                        </span>
                                      </div>
                                      <span
                                        className={`text-sm font-medium text-gray-600 ${match.badgeColor} px-3 py-1 rounded-full`}>
                                        {match.badgeText}
                                      </span>
                                    </div>

                                    {/* Match Card */}
                                    <div className="bg-white rounded-lg p-4 shadow-sm border">
                                      {match.players.map((player, pIdx) => (
                                        <div
                                          key={pIdx}
                                          className={`flex justify-between items-center ${
                                            pIdx === 1
                                              ? "border-t border-gray-200 mt-3 pt-3"
                                              : ""
                                          }`}>
                                          <div className="flex items-center space-x-3 flex-1">
                                            <div className="flex items-center space-x-2">
                                              <div className="flex flex-col">
                                                {player.names.map((n, i) => (
                                                  <span
                                                    key={i}
                                                    className={`font-montserrat text-sm ${
                                                      player.winner
                                                        ? "font-bold text-gray-800"
                                                        : "text-gray-600"
                                                    }`}>
                                                    {n}
                                                  </span>
                                                ))}
                                              </div>
                                            </div>
                                          </div>

                                          {/* Scores */}
                                          <div className="flex space-x-4 items-center">
                                            {player.scores.map((s, i) => (
                                              <div
                                                key={i}
                                                className="text-right">
                                                <span
                                                  className={`text-lg ${
                                                    player.winner
                                                      ? "font-bold text-gray-800"
                                                      : "text-gray-600"
                                                  }`}>
                                                  {s}
                                                </span>
                                              </div>
                                            ))}
                                          </div>
                                        </div>
                                      ))}

                                      {/* Match Status */}
                                      <div className="flex justify-between items-center mt-3 text-xs text-gray-500">
                                        <div className="flex items-center space-x-2">
                                          <span
                                            className={`px-2 py-1 rounded text-xs font-medium ${
                                              match.status === "SCHEDULED"
                                                ? "bg-yellow-100 text-yellow-800"
                                                : match.status === "LIVE"
                                                ? "bg-red-100 text-red-800"
                                                : match.status === "COMPLETED"
                                                ? "bg-green-100 text-green-800"
                                                : "bg-gray-100 text-gray-800"
                                            }`}>
                                            {match.status}
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="text-center py-12">
                                <p className="text-gray-500">
                                  No matches scheduled for this date
                                </p>
                              </div>
                            )}
                          </TabsContent>
                        ))}
                      </Tabs>
                    ) : (
                      <div className="text-center py-12">
                        <div className="text-gray-400 text-xl mb-2">📅</div>
                        <p className="text-gray-500">
                          No scheduled matches available
                        </p>
                        <p className="text-gray-400 text-sm">
                          Check back later for updates
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Players Tab Content */}
              <TabsContent value="player-list">
                <Card className="bg-white shadow-md rounded-xl">
                  <CardHeader className="bg-primary-foreground text-primary rounded-t-xl">
                    <CardTitle className="font-anton text-2xl tracking-normal">
                      Tournament Players
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    {loading ? (
                      <div className="flex flex-col items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
                        <p className="text-gray-500">Loading players...</p>
                      </div>
                    ) : playersData.length > 0 ? (
                      <Tabs
                        defaultValue={playersData[0]?.FormatId}
                        className="w-full">
                        {/* Format Tabs Header */}
                        <TabsList className="flex justify-start md:justify-center my-3 gap-1 md:gap-2 overflow-x-auto custom-scrollbar overflow-y-hidden p-2 bg-gray-100 rounded-lg w-full">
                          <div className="flex gap-1 md:gap-2 min-w-max">
                            {playersData.map((format) => (
                              <TabsTrigger
                                key={format.FormatId}
                                value={format.FormatId}
                                className="px-2 md:px-4 py-2 rounded text-xs md:text-sm font-medium text-gray-700 whitespace-nowrap flex-shrink-0
                                           data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                                {format.formatName}
                              </TabsTrigger>
                            ))}
                          </div>
                        </TabsList>

                        {/* Format Tab Contents */}
                        {playersData.map((format) => {
                          const allPlayers = format.participant.reduce(
                            (acc, participant) => {
                              return [...acc, ...participant.details];
                            },
                            [] as PlayerDetails[]
                          );

                          return (
                            <TabsContent
                              key={format.FormatId}
                              value={format.FormatId}>
                              <div className="mb-4">
                                <p className="text-sm text-gray-600">
                                  Total Players: {allPlayers.length}
                                </p>
                              </div>

                              {/* Players Grid */}
                              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                {allPlayers.map((player, i) => (
                                  <Card
                                    key={player._id}
                                    className="bg-white shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                                    <CardContent className="p-4">
                                      <div className="flex flex-col items-center text-center space-y-3">
                                        <div className="relative w-28 h-28 rounded-full overflow-hidden bg-gray-200">
                                          {player.passportPhoto &&
                                          player.passportPhoto.trim() !== "" ? (
                                            <img
                                              src={`https://ruc-api.pripod.com/${player.passportPhoto}`}
                                              alt={`${player.firstName} ${player.lastName}`}
                                              className="w-full h-full object-cover"
                                              onError={(e) => {
                                                console.log(
                                                  "Image failed to load:",
                                                  player.passportPhoto
                                                );
                                                e.target.style.display = "none";
                                                e.target.nextSibling.style.display =
                                                  "flex";
                                              }}
                                            />
                                          ) : null}
                                          <div
                                            className="w-full h-full flex items-center justify-center bg-gray-300 text-gray-600"
                                            style={{
                                              display:
                                                player.passportPhoto &&
                                                player.passportPhoto.trim() !==
                                                  ""
                                                  ? "none"
                                                  : "flex",
                                            }}>
                                            <div className="w-16 h-16 bg-gray-400 rounded-full"></div>
                                          </div>
                                        </div>
                                        <div>
                                          <h4 className="font-montserrat font-bold text-gray-800">
                                            {player.firstName} {player.lastName}
                                          </h4>
                                          <p className="text-sm text-gray-600">
                                            {player.gender}
                                          </p>
                                        </div>
                                      </div>
                                    </CardContent>
                                  </Card>
                                ))}
                              </div>
                            </TabsContent>
                          );
                        })}
                      </Tabs>
                    ) : (
                      <div className="text-center py-12">
                        <div className="text-gray-400 text-xl mb-2">👥</div>
                        <p className="text-gray-500">
                          No player data available
                        </p>
                        <p className="text-gray-400 text-sm">
                          Check back later for updates
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
                