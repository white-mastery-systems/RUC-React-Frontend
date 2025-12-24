// utils/sport-api.ts

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';

// ============================================
// TYPES & INTERFACES
// ============================================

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
  // Add other fields based on your API response
}

export interface PlayerDetails {
  _id: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  passportPhoto?: string;
  gender: string;
  country?: string;
  // Add other player fields
}

export interface ParticipantDetails {
  details: PlayerDetails[];
  // Add other participant fields
}

export interface FormatWithPlayers {
  formatName: string;
  participant: ParticipantDetails[];
  // Add other format fields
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

// ============================================
// API FUNCTIONS
// ============================================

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
      throw new Error(`Failed to fetch tournament details: ${response.statusText}`);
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
 */
export async function getTournamentPlayers(tournamentId: string): Promise<FormatWithPlayers[] | null> {
  try {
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
      throw new Error(`Failed to fetch tournament players: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data || null;
  } catch (error) {
    console.error('Error fetching tournament players:', error);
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
      throw new Error(`Failed to fetch sport videos: ${response.statusText}`);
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
      throw new Error(`Failed to fetch sport gallery: ${response.statusText}`);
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
      throw new Error(`Failed to fetch sport sponsors: ${response.statusText}`);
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