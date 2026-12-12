export type DestinationCategory = 'Beaches' | 'Mountains' | 'Cities' | 'Nature';

export interface AttractionItem {
  name: string;
  description: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  region: string;
  category: DestinationCategory;
  featured: boolean;
  shortDescription: string;
  description: string;
  longDescription: string[];
  image: string;
  bannerImage: string;
  gallery: string[];
  bestTime: string;
  duration: string;
  climate: string;
  highlights: string[];
  attractions: AttractionItem[];
}

export interface TravelExperience {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  category: DestinationCategory;
  iconName: 'waves' | 'mountain' | 'landmark' | 'trees';
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: 'compass' | 'sparkles' | 'globe' | 'shield';
}

export interface GalleryPhoto {
  id: string;
  title: string;
  location: string;
  country: string;
  category: DestinationCategory;
  image: string;
  destinationId: string;
  orientation: 'portrait' | 'landscape';
}
