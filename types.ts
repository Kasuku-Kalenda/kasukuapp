



export interface Media {
  id?: string;
  type: "image" | "video";
  url: string;
  caption?: string;
  credit?: string;
}

export interface Source {
  id?: string;
  label: string;
  url: string;
}

export interface Theme {
  id: string;
  name: string;
  slug: string;
}

export interface Creator {
  id: string;
  name: string;
  avatarUrl?: string;
  bio?: string;
  links?: string[];
}

export interface Sponsor {
  id: string;
  name: string;
  logoUrl?: string;
  linkUrl?: string;
}

export interface Lesson {
  id: string;
  title: string;
  type: "video" | "audio" | "pdf" | "quiz";
  durationMin?: number;
  url?: string;
  transcript?: string;
  order: number;
}

export interface Section {
  id: string;
  title: string;
  order: number;
  lessons: Lesson[];
}

export interface TrainingModule {
  id: string;
  title: string;
  slug: string;
  summary: string;
  durationMin?: number | null;
  level?: "Débutant" | "Intermédiaire" | "Avancé" | "Beginner" | "Intermediate" | "Advanced" | null;
  objectives: string[];
  language?: string;
  thumbnail?: string;
  creators: Creator[];
  sponsors: Sponsor[];
  sections: Section[];
  updatedAt: string;
  eventIds: string[];
  tags?: string[];
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  summary: string;
  dateISO?: string; // "YYYY-MM-DD"
  year?: number;
  period?: string;
  countryCode?: string;
  themes: Theme[];
  media: Media[];
  sources: Source[];
  trainingModules?: TrainingModule[];
}

export interface FavItem {
  type: "event" | "module";
  id: string;
  slug: string;
  title: string;
  thumbnail?: string;
}

export type AuthRole = "SUPERADMIN" | "EDITOR" | "VIEWER";

export interface User {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  role: AuthRole;
  passwordHash?: string; // Only for mock DB, not for client state
}

export interface FeaturedItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  eventId: string;
  active: boolean;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  order: number;
  ctaLabel: string;
  ctaTo: string; // module slug
}

export interface FeaturedStory {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  eventSlug: string;
  dateISO?: string | null;
  moduleSlug?: string | null;
  ctaLabel: string;
  ctaTo: string; // module slug
}
