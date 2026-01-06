// utils/sport-api.ts

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';

// ============================================
// TYPES & INTERFACES
// ============================================

// Sport Layout Types
export interface HeroImage {
  desktopImage: string;
  mobileImage: string;
  heading: string;
  subheading: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  tertiaryButtonText?: string;
  tertiaryButtonLink?: string;
  rank: number;
  _id: string;
}

export interface LayoutSection {
  type: string;
  name: string;
  heading?: string;
  heroImages?: HeroImage[];
  tournamentDetails?: any;
  handBookDetails?: any[];
  photos?: any[];
  videos?: any[];
  ctaBand?: any;
  counterDetails?: any;
  rank: number;
  isActive: boolean;
  _id: string;
}

export interface SportLayoutResponse {
  status: boolean;
  message: string;
  data: {
    _id: string;
    name: string;
    sectionList: LayoutSection[];
    isActive: boolean;
    tournamentDetails?: any;
  };
}

export interface TournamentDetails {
  _id: string;
  name: string;
  description?: string;
  startDate: string;
  endDate: string;
  venue?: string;
  location?: string;
  registrationDeadline?: string;
  status?: string;
}

export interface PlayerDetails {
  _id: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  passportPhoto?: string;
  gender: string;
  country?: string;
}

export interface ParticipantDetails {
  details: PlayerDetails[];
}

export interface FormatWithPlayers {
  formatName: string;
  participant: ParticipantDetails[];
}

export interface SportVideo {
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  duration?: number;
  rank?: number;
}

export interface SportImage {
  title: string;
  description?: string;
  imageUrl: string;
  rank?: number;
}

export interface Sponsor {
  _id: string;
  name: string;
  logo: string;
  type: 'title' | 'associate' | 'partner';
  category?: string;
}

// Counter Section Types
export interface CounterDetails {
  eventName: string;
  eventSubtitle: string;
  targetDate: string;
  logoImage?: string;
  registerLink?: string;
  registerButtonText?: string;
}

// Tournament Details Section Types
export interface TournamentDetailsSection {
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  imageUrl?: string;
}

export interface TournamentInfoData {
  name: string;
  shortName?: string;
  description?: string;
  tagline?: string;
  startDate: string;
  endDate: string;
  registrationDeadline: string;
  venue: string;
  venueDetails: string;
}

// Players Section Types
export interface PlayerListSection {
  heading?: string;
}

// Video Gallery Types
export interface VideoItem {
  title: string;
  videoUrl: string;
  thumbnailUrl?: string;
  duration?: number;
  rank: number;
  _id: string;
}

// Photo Gallery Types
export interface PhotoItem {
  title: string;
  imageUrl: string;
  caption?: string;
  rank: number;
  _id: string;
}

// Visitor Info / Handbook Types
export interface HandbookDetail {
  heading: string;
  subHeading: string;
  description?: string;
  imageUrl?: string;
  handBookUrl?: string;
  points?: string[];
  buttonText?: string;
  buttonLink?: string;
}

// Sponsors Types
export interface SponsorItem {
  name: string;
  logo: string;
  website?: string;
}

// CTA Band Types
export interface CTABandData {
  heading: string;
  subheading?: string;
  backgroundImage?: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
}

// ============================================
// API FUNCTIONS
// ============================================

/**
 * Get sport layout by sport ID
 */
export async function getSportLayout(sportId: string): Promise<SportLayoutResponse | null> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/web/sport/layout/${sportId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch sport layout: ${response.statusText}`);
    }

    const data: SportLayoutResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching sport layout:', error);
    return null;
  }
}

/**
 * Get hero section from sport layout
 * Returns the first hero image (sorted by rank)
 */
export function getHeroSection(sportLayout: SportLayoutResponse): HeroImage | null {
  const heroSection = sportLayout.data.sectionList.find(
    (section) => section.type === 'hero' && section.isActive
  );

  if (!heroSection || !heroSection.heroImages || heroSection.heroImages.length === 0) {
    return null;
  }

  // Return the first hero image (sorted by rank)
  const sortedHeroImages = [...heroSection.heroImages].sort((a, b) => a.rank - b.rank);
  return sortedHeroImages[0];
}

/**
 * Get all hero images from sport layout
 * Returns all hero images sorted by rank (for carousel)
 */
export function getAllHeroImages(sportLayout: SportLayoutResponse): HeroImage[] {
  const heroSection = sportLayout.data.sectionList.find(
    (section) => section.type === 'hero' && section.isActive
  );

  if (!heroSection || !heroSection.heroImages || heroSection.heroImages.length === 0) {
    return [];
  }

  return [...heroSection.heroImages].sort((a, b) => a.rank - b.rank);
}

/**
 * Get counter section data
 * Gets data from the counter section in sectionList
 */
export function getCounterSection(sportLayout: SportLayoutResponse): CounterDetails | null {
  // Find counter section in sectionList
  const counterSection = sportLayout.data.sectionList.find(
    (section) => section.type === 'counter' && section.isActive
  );

  // If counter section doesn't exist, return null
  if (!counterSection || !counterSection.counterDetails) {
    return null;
  }

  const counter = counterSection.counterDetails;
  
  // Only return counter if we have essential data
  if (!counter.heading || !counter.startDate) {
    return null;
  }
  
  return {
    eventName: counter.heading || '',
    eventSubtitle: counter.subHeading || 'Upcoming Tournament',
    targetDate: counter.startDate || '',
    logoImage: '', // Counter section doesn't have logo, can get from tournament details if needed
    registerLink: counter.primaryButtonLink || '/register',
    registerButtonText: counter.primaryButtonText || 'Register Now',
  };
}

/**
 * Get tournament details section
 */
export function getTournamentDetailsSection(sportLayout: SportLayoutResponse): {
  section: TournamentDetailsSection | null;
  info: TournamentInfoData | null;
} {
  const tournamentSection = sportLayout.data.sectionList.find(
    (section) => section.type === 'tournament_details' && section.isActive
  );

  if (!tournamentSection || !sportLayout.data.tournamentDetails) {
    return { section: null, info: null };
  }

  const tournament = sportLayout.data.tournamentDetails;
  const venue = tournament.venues?.[0];

  return {
    section: tournamentSection.tournamentDetails || null,
    info: {
      name: tournament.name || '',
      shortName: tournament.shortName || '',
      description: tournament.description || '',
      tagline: tournament.tagline || '',
      startDate: tournament.schedule?.startDate || '',
      endDate: tournament.schedule?.endDate || '',
      registrationDeadline: tournament.registration?.endDate || '',
      venue: venue?.mainLocation || '',
      venueDetails: venue?.venueDetails || '',
    },
  };
}

/**
 * Get player list section
 */
export function getPlayerListSection(sportLayout: SportLayoutResponse): {
  section: PlayerListSection | null;
  tournamentId: string | null;
} {
  const playerSection = sportLayout.data.sectionList.find(
    (section) => section.type === 'player_list' && section.isActive
  );

  if (!playerSection) {
    return { section: null, tournamentId: null };
  }

  return {
    section: {
      heading: playerSection.heading || 'Meet the Contenders',
    },
    tournamentId: sportLayout.data.tournamentDetails?._id || null,
  };
}

/**
 * Get video gallery section
 */
export function getVideoGallerySection(sportLayout: SportLayoutResponse): VideoItem[] {
  const videoSection = sportLayout.data.sectionList.find(
    (section) => section.type === 'video_gallery' && section.isActive
  );

  if (!videoSection || !videoSection.videos || videoSection.videos.length === 0) {
    return [];
  }

  return [...videoSection.videos].sort((a, b) => a.rank - b.rank);
}

/**
 * Get photo gallery section
 */
export function getPhotoGallerySection(sportLayout: SportLayoutResponse): PhotoItem[] {
  const photoSection = sportLayout.data.sectionList.find(
    (section) => section.type === 'photo_gallery' && section.isActive
  );

  if (!photoSection || !photoSection.photos || photoSection.photos.length === 0) {
    return [];
  }

  return [...photoSection.photos].sort((a, b) => a.rank - b.rank);
}

/**
 * Get visitor information / handbook section
 */
export function getVisitorInfoSection(sportLayout: SportLayoutResponse): {
  handbooks: HandbookDetail[];
  heading: string;
} {
  const handbookSection = sportLayout.data.sectionList.find(
    (section) => section.type === 'handbook' && section.isActive
  );

  if (!handbookSection || !handbookSection.handBookDetails || handbookSection.handBookDetails.length === 0) {
    return { handbooks: [], heading: 'Visitor Information' };
  }

  return {
    handbooks: handbookSection.handBookDetails,
    heading: handbookSection.heading || 'Visitor Information',
  };
}

/**
 * Get sponsors section
 */
export function getSponsorsSection(sportLayout: SportLayoutResponse): {
  sponsors: SponsorItem[];
  heading: string;
} {
  const sponsorsSection = sportLayout.data.sectionList.find(
    (section) => section.type === 'sponsors' && section.isActive
  );

  // Get sponsors from tournament details if available
  const tournamentSponsors = sportLayout.data.tournamentDetails?.sponsors || [];

  return {
    sponsors: tournamentSponsors,
    heading: sponsorsSection?.heading || 'Our Sponsors',
  };
}

/**
 * Get CTA band section
 */
export function getCTABandSection(sportLayout: SportLayoutResponse): CTABandData | null {
  const ctaSection = sportLayout.data.sectionList.find(
    (section) => section.type === 'cta_band' && section.isActive
  );

  if (!ctaSection || !ctaSection.ctaBand) {
    return null;
  }

  const cta = ctaSection.ctaBand;

  return {
    heading: cta.heading || '',
    subheading: cta.subheading || '',
    backgroundImage: cta.backgroundImage || '',
    primaryButtonText: cta.primaryButtonText || '',
    primaryButtonLink: cta.primaryButtonLink || '',
    secondaryButtonText: cta.secondaryButtonText || '',
    secondaryButtonLink: cta.secondaryButtonLink || '',
  };
}

/**
 * Get tournament details by ID
 */
export async function getTournamentDetails(tournamentId: string): Promise<TournamentDetails | null> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/web/tournament/details/${tournamentId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
      }
    );

    if (!response.ok) {
      console.warn(`Failed to fetch tournament details: ${response.status} ${response.statusText}`);
      return null;
    }

    const data = await response.json();
    return data.data || null;
  } catch (error) {
    console.error('Error fetching tournament details:', error);
    return null;
  }
}

/**
 * Get tournament players by tournament ID
 * Returns null instead of throwing errors to allow graceful degradation
 */
export async function getTournamentPlayers(tournamentId: string): Promise<FormatWithPlayers[] | null> {
  try {
    if (!tournamentId) {
      console.warn('getTournamentPlayers called without tournamentId');
      return null;
    }

    const response = await fetch(
      `${API_BASE_URL}/web/tournament/players/${tournamentId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
      }
    );

    if (!response.ok) {
      // Log warning instead of throwing error to allow page to continue loading
      console.warn(
        `Failed to fetch tournament players: ${response.status} ${response.statusText}. Players section will be empty.`
      );
      return null;
    }

    const data = await response.json();
    
    // Check if data exists and is valid
    if (!data || !data.data || !Array.isArray(data.data)) {
      console.warn('Tournament players API returned invalid data format');
      return null;
    }

    return data.data;
  } catch (error) {
    // Catch network errors or other exceptions
    console.error('Error fetching tournament players:', error);
    // Return null to allow page to continue loading without players
    return null;
  }
}

/**
 * Get sport videos
 */
export async function getSportVideos(sportId: string): Promise<SportVideo[]> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/web/sport/videos/${sportId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
      }
    );

    if (!response.ok) {
      console.warn(`Failed to fetch sport videos: ${response.status} ${response.statusText}`);
      return [];
    }

    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching sport videos:', error);
    return [];
  }
}

/**
 * Get sport gallery images
 */
export async function getSportGallery(sportId: string): Promise<SportImage[]> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/web/sport/gallery/${sportId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
      }
    );

    if (!response.ok) {
      console.warn(`Failed to fetch sport gallery: ${response.status} ${response.statusText}`);
      return [];
    }

    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching sport gallery:', error);
    return [];
  }
}

/**
 * Get sport sponsors
 */
export async function getSportSponsors(sportId: string): Promise<Sponsor[]> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/web/sport/sponsors/${sportId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
      }
    );

    if (!response.ok) {
      console.warn(`Failed to fetch sport sponsors: ${response.status} ${response.statusText}`);
      return [];
    }

    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching sport sponsors:', error);
    return [];
  }
}

/**
 * Helper function to construct full media URL
 */
export function getMediaUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}