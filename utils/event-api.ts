//utils/event-api.ts

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

// Types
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

export interface AboutDetails {
  title: string;
  description: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
}

export interface CounterDetails {
  heading: string;
  subHeading?: string;
  startDate: string;
  endDate: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
}

export interface Video {
  title: string;
  videoUrl: string;
  thumbnailUrl: string;
  duration: number;
  rank: number;
  _id: string;
}

export interface Photo {
  title: string;
  imageUrl: string;
  caption: string;
  rank: number;
  _id: string;
}

export interface SponsorsDetails {
  heading: string;
  description?: string;
  logoUrl: string;
}

export interface CTABandDetails {
  heading: string;
  subheading?: string;
  backgroundImage: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
}

export interface EventDetails {
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  imageUrl?: string;
}

export interface Section {
  type: string;
  name: string;
  heroImages?: HeroImage[];
  aboutDetails?: AboutDetails;
  counterDetails?: CounterDetails;
  eventDetails?: EventDetails;
  videos?: Video[];
  photos?: Photo[];
  sponsorsDetails?: SponsorsDetails;
  ctaBand?: CTABandDetails;
  posterCards?: any[];
  rank: number;
  isActive: boolean;
  _id: string;
}

export interface EventLayoutResponse {
  status: boolean;
  message: string;
  data: {
    _id: string;
    name: string;
    sectionList: Section[];
    isActive: boolean;
  };
}

/**
 * Fetch event layout data by event ID
 */
export async function getEventLayout(eventId: string): Promise<EventLayoutResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/web/event/layout/${eventId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch event layout: ${response.statusText}`);
    }

    const data: EventLayoutResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching event layout:', error);
    throw error;
  }
}

/**
 * Get hero section from event layout
 */
export function getHeroSection(eventLayout: EventLayoutResponse) {
  const heroSection = eventLayout.data.sectionList.find(
    (section) => section.type === 'hero' && section.isActive
  );

  if (!heroSection || !heroSection.heroImages || heroSection.heroImages.length === 0) {
    return null;
  }

  const sortedHeroImages = [...heroSection.heroImages].sort((a, b) => a.rank - b.rank);

  return {
    images: sortedHeroImages,
    isSingle: sortedHeroImages.length === 1,
  };
}

/**
 * Get about section from event layout
 */
export function getAboutSection(eventLayout: EventLayoutResponse) {
  const aboutSection = eventLayout.data.sectionList.find(
    (section) => section.type === 'about' && section.isActive
  );

  return aboutSection?.aboutDetails || null;
}

/**
 * Get counter section from event layout
 */
export function getCounterSection(eventLayout: EventLayoutResponse) {
  const counterSection = eventLayout.data.sectionList.find(
    (section) => section.type === 'counter' && section.isActive
  );

  return counterSection?.counterDetails || null;
}

/**
 * Get video gallery section from event layout
 */
export function getVideoGallerySection(eventLayout: EventLayoutResponse) {
  const videoSection = eventLayout.data.sectionList.find(
    (section) => section.type === 'video_gallery' && section.isActive
  );

  if (!videoSection || !videoSection.videos || videoSection.videos.length === 0) {
    return null;
  }

  const sortedVideos = [...videoSection.videos].sort((a, b) => a.rank - b.rank);
  return sortedVideos;
}

/**
 * Get photo gallery section from event layout
 */
export function getPhotoGallerySection(eventLayout: EventLayoutResponse) {
  const photoSection = eventLayout.data.sectionList.find(
    (section) => section.type === 'photo_gallery' && section.isActive
  );

  if (!photoSection || !photoSection.photos || photoSection.photos.length === 0) {
    return null;
  }

  const sortedPhotos = [...photoSection.photos].sort((a, b) => a.rank - b.rank);
  return sortedPhotos;
}

/**
 * Get sponsors section from event layout
 */
export function getSponsorsSection(eventLayout: EventLayoutResponse) {
  const sponsorsSection = eventLayout.data.sectionList.find(
    (section) => section.type === 'sponsors' && section.isActive
  );

  return sponsorsSection?.sponsorsDetails || null;
}

/**
 * Get CTA band section from event layout
 */
export function getCTABandSection(eventLayout: EventLayoutResponse) {
  const ctaBandSection = eventLayout.data.sectionList.find(
    (section) => section.type === 'cta_band' && section.isActive
  );

  return ctaBandSection?.ctaBand || null;
}

/**
 * Get event details section from event layout
 */
export function getEventDetailsSection(eventLayout: EventLayoutResponse) {
  const eventDetailsSection = eventLayout.data.sectionList.find(
    (section) => section.type === 'event_details' && section.isActive
  );

  return eventDetailsSection?.eventDetails || null;
}

/**
 * Get all active sections sorted by rank
 */
export function getAllActiveSections(eventLayout: EventLayoutResponse) {
  return eventLayout.data.sectionList
    .filter((section) => section.isActive)
    .sort((a, b) => a.rank - b.rank);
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