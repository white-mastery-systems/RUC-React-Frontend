
// Sample gallery detail data
export const galleryDetailsData: GalleryDetail[] = [
  {
    _id: "pickleball-day-1",
    eventName: "Rise Up Championship - Pickleball by the Bay",
    day: "Day 1",
    date: "September 26, 2025",
    location: "VGP Golden Beach Resort - Beach Lawn, Chennai",
    type: "sports",
  images: Array.from({ length: 25 }, (_, i) => ({
    id: (i + 1).toString(),
    url: `/tournament/pickleball-day1/pb-day1-${i + 1}.jpg`,
  })),
    videos: [
      { id: "v1", url: "/tournament/reels-day1/reels-day1-1.mp4", thumbnail: "/tournament/pickleball-day1/pb-day1-6.jpg"},
      { id: "v1", url: "/tournament/reels-day1/reels-day1-3.mp4", thumbnail: "/tournament/pickleball-day1/pb-day1-16.jpg"},
      { id: "v1", url: "/tournament/reels-day1/reels-day1-4.mp4", thumbnail: "/tournament/pickleball-day1/pb-day1-36.jpg"},
    ]
  },
  {
    _id: "pickleball-day-2",
    eventName: "Rise Up Championship - Pickleball by the Bay",
    day: "Day 2",
    date: "September 27, 2025",
    location: "VGP Golden Beach Resort - Beach Lawn, Chennai",
    type: "sports",
  images: Array.from({ length: 25 }, (_, i) => ({
    id: (i + 1).toString(),
    url: `/tournament/pickleball-day2/pb-day2-${i + 1}.jpg`,
  })),
    videos: [
      { id: "v1", url: "/tournament/reels-day2/reels-day2-3.mp4", thumbnail: "/tournament/pickleball-day2/pb-day2-36.jpg"},
      { id: "v1", url: "/tournament/reels-day2/reels-day2-4.mp4", thumbnail: "/tournament/pickleball-day2/pb-day2-46.jpg"},
    ]
  },
  {
    _id: "pickleball-day-3",
    eventName: "Rise Up Championship - Pickleball by the Bay",
    day: "Day 3",
    date: "September 28, 2025",
    location: "VGP Golden Beach Resort - Beach Lawn, Chennai",
    type: "sports",
  images: Array.from({ length: 25 }, (_, i) => ({
    id: (i + 1).toString(),
    url: `/tournament/pickleball-day3/pb-day3-${i + 1}.jpg`,
  })),
    videos: [
       
    ]
  },
    {
    _id: "pickleball-closing-ceremony",
    eventName: "Rise Up Championship - Closing Ceremony",
    day: "Closing Ceremony",
    date: "September 28, 2025",
    location: "VGP Golden Beach Resort - Beach Lawn, Chennai",
    type: "sports",
    images: Array.from({ length: 25 }, (_, i) => ({
    id: (i + 1).toString(),
    url: `/tournament/closing-ceremony/closing${i + 1}.jpg`,
  })),
    videos: [
      // { id: "v1", url: "/videos/pickleball-finals-full.mp4", thumbnail: "/gallery/pickleball/21.jpg", title: "Finals Full Match" },
      // { id: "v2", url: "/videos/pickleball-closing.mp4", thumbnail: "/gallery/pickleball/26.jpg", title: "Closing Ceremony" }
    ]
  },
      {
    _id: "pickleball-lifestyle-brands",
    eventName: "Rise Up Championship - Closing Ceremony",
    day: "Closing Ceremony",
    date: "September 28, 2025",
    location: "VGP Golden Beach Resort - Beach Lawn, Chennai",
    type: "sports",
    images: Array.from({ length: 25 }, (_, i) => ({
    id: (i + 1).toString(),
    url: `/tournament/lifestyle-brands/branding-${i + 1}.jpg`,
  })),
    videos: [
      // { id: "v1", url: "/videos/pickleball-finals-full.mp4", thumbnail: "/gallery/pickleball/21.jpg", title: "Finals Full Match" },
      // { id: "v2", url: "/videos/pickleball-closing.mp4", thumbnail: "/gallery/pickleball/26.jpg", title: "Closing Ceremony" }
    ]
  },
  {
    _id: "music-festival-day-1",
    eventName: "Music Festival",
    day: "Day 1",
    date: "September 26, 2025",
    location: "VGP Golden Beach Resort, Chennai",
    type: "events",
    images: Array.from({ length: 25 }, (_, i) => ({
    id: (i + 1).toString(),
    url: `/tournament/music-festival-day1/mf-day1-${i + 1}.jpg`,
  })),
    videos: [
      { id: "v1", url: "/tournament/reels-day1/reels-day1-2.mp4", thumbnail: "/tournament/music-festival-day1/mf-day1-12.jpg"},
      
    ]
  },
  {
    _id: "music-festival-day-2",
    eventName: "Music Festival",
    day: "Day 2",
    date: "September 27, 2025",
    location: "VGP Golden Beach Resort, Chennai",
    type: "events",
    images: Array.from({ length: 25 }, (_, i) => ({
    id: (i + 1).toString(),
    url: `/tournament/music-festival-day2/mf-day2-${i + 1}.jpg`,
  })),
    videos: [
      { id: "v1", url: "/tournament/reels-day2/reels-day2-1.mp4", thumbnail: "/tournament/music-festival-day2/mf-day2-36.jpg"},
    { id: "v1", url: "/tournament/reels-day2/reels-day2-2.mp4", thumbnail: "/tournament/music-festival-day2/mf-day2-26.jpg"},
        
    ]
  },
  {
    _id: "music-festival-day-3",
    eventName: "Music Festival",
    day: "Day 3",
    date: "September 28, 2025",
    location: "VGP Golden Beach Resort, Chennai",
    type: "events",
    images: Array.from({ length: 25 }, (_, i) => ({
    id: (i + 1).toString(),
    url: `/tournament/music-festival-day3/mf-day3-${i + 1}.jpg`,
  })),
    videos: [
     { id: "v1", url: "/tournament/reels-day2/reels-day3-1.mp4", thumbnail: "/tournament/music-festival-day3/mf-day3-26.jpg"},
    ]
  },
  {
    _id: "sports-film-day-1",
    eventName: "Sports Film Festival",
    day: "Day 1",
    date: "September 3, 2025",
    location: "AGS Cinemas, T Nagar, Chennai",
    type: "events",
    images: [
      { id: "1", url: "/videos/ags.png"},
    ],
    videos: [
      { id: "v1", url: "/videos/ags-reel.mp4", thumbnail: "/videos/ags.png", title: "Festival Highlights" }
    ]
  },
  {
    _id: "sports-film-day-2",
    eventName: "Sports Film Festival",
    day: "Day 2",
    date: "September 4, 2025",
    location: "AGS Cinemas, T Nagar, Chennai",
    type: "events",
    images: [
      { id: "1", url: "/videos/updated-brigade.png"},
      { id: "2", url: "/videos/sff-highlights.png"},
    ],
    videos: [
      { id: "v1", url: "/videos/updated-brigade-reel.mp4", thumbnail: "/videos/updated-brigade.png", title: "Awards Night" },
      { id: "v1", url: "/videos/ruc-film-festival-highlights.mp4", thumbnail: "/videos/sff-highlights.png", title: "Awards Night" }
    ]
  },

]