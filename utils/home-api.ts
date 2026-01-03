import {axiosInstance} from './axiosInstance';

export interface HeroImage {
  desktopImage: string;
  mobileImage: string;
  heading: string;
  subheading: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText: string;
  secondaryButtonLink: string;
  tertiaryButtonText?: string;
  tertiaryButtonLink?: string;
  rank: number;
  isActive: boolean;
  _id: string;
}
export interface aboutSection {
  description: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  images: {
    imageUrl: string;
    imageName: string;
  }[];
  isActive: boolean;
  _id: string;
}

export interface FeaturedVideoItem  {
    title: string;
    subTitle: string;
    videoUrl: string;
    thumbnailUrl: string;
    rank: number;
    _id: string;
}
export interface FeaturedVideoSection  {
  type: string;
  videos: FeaturedVideoItem[];
  rank: number;
  isActive: boolean;
  _id: string;
}

export interface JoinRucSection {
  heading: string;
  subheading: string;
  backgroundImage: string;
  backgroundImageName: string;
  mainButtonLabel: string;
  mainButtonLink: string;
  secondaryButtonLabel?: string;
  cards: {
    title: string;
    description: string;
    buttonLabel: string;
    buttonLink: string;
  }[];
}

export interface PosterCard {
  title: string;
  description: string;
  dateTime: string;
  imageUrl: string;
  rank: number;
  _id?: string;
}

export interface Photo {
  title?: string;
  imageUrl: string;
  rank?: number;
}

export interface Section {
  type: string;
  heroImages: HeroImage[];
  aboutDetails: aboutSection;
  rucMovementDetails: JoinRucSection;
  posterCards: PosterCard[];
  videos: FeaturedVideoItem[];
  photos: Photo[];
  rank: number;
  isActive: boolean;
  _id: string;
}

export interface LayoutResponse {
  status: boolean;
  message: string;
  data: {
    _id: string;
    name: string;
    slugName: string;
    description: string;
    sectionList: Section[];
    sportId: string;
    isActive: boolean;
  };
}

export const getHomeLayout = async (): Promise<LayoutResponse> => {
  try {
    const response = await axiosInstance.get('/web/home-layout');
    return response.data;
  } catch (error) {
    console.error('Error fetching home layout:', error);
    throw error;
  }
};



export interface EventItem {
  _id: string;
  name: string;
  description: string;
  eventEndDate: string;
  eventStartDate: string;
  eventType: "events" | "sports" | string;
  imageUrl: string;
  pageurl: string;
  venue: string;
  isActive: boolean;
}

export const getHomeEvents = async (): Promise<any> => {
  try {
    const response = await axiosInstance.get('/web/event/list?search=&galleryType=all&skip=0&limit=10'); 
    return response.data.data.list;
  } catch (error) {
    console.error('Error fetching home events:', error);
    throw error;
  }
};


export interface NewsItem {
  _id: string;
  name: string;
  description: string;
  newsEndDate: string;
  newsStartDate: string;
  newsType: "news" | "sports" | string;
  imageUrl: string;
  pageurl: string;
  venue: string;
  isActive: boolean;
}

export const getHomeNews = async (): Promise<any> => {
  try {
    const response = await axiosInstance.get('/web/news/list?search=&listType=all&skip=0&limit=10'); 
    return response.data.data.list;
  } catch (error) {
    console.error('Error fetching home newss:', error);
    throw error;
  }
};