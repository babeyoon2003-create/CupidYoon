export type EventType =
  | "love-letter"
  | "birthday"
  | "anniversary"
  | "valentine"
  | "proposal"
  | "apology"
  | "graduation"
  | "friendship"
  | "custom";

export type ThemePreset =
  | "classic-bloom"
  | "modern-blush"
  | "starry-night"
  | "golden-luxury";

export interface GiftPhoto {
  id: string;
  url: string;
  caption?: string;
  date?: string;
}

export interface GiftPlace {
  id: string;
  name: string;
  date?: string;
  note: string;
  x: number; // percentage 15..85
  y: number; // percentage 20..80
}

export interface ToolsConfig {
  letter: boolean;
  reasons: boolean;
  ourStory: boolean;
  memories: boolean;
  loveCounter: boolean;
  ourPlaces: boolean;
  ourDreams: boolean;
  ourSong: boolean;
  video: boolean;
  cake?: boolean;
  bestieQuiz?: boolean;
  apologyMoment?: boolean;
  proposalRing?: boolean;
  gachapon?: boolean;
  blindBox?: boolean;
  photoBooth?: boolean;
  yearWrapped?: boolean;
  loveReceipt?: boolean;
  magazineCover?: boolean;
  starMap?: boolean;
  radioTuner?: boolean;
  virtualRoom?: boolean;
}

export interface ThemeConfig {
  preset: ThemePreset;
  flowerType?: "roses" | "peonies";
  paymentStatus?: "paid" | "unpaid";
  isPaused?: boolean;
}

export interface Gift {
  id: string;
  slug: string;
  title: string;
  recipient_name: string;
  sender_name: string;
  event_type: EventType;
  passcode: string;
  teaser_enabled: boolean;
  teaser_headline?: string;
  teaser_note?: string;
  love_start_date?: string; // ISO date string
  letter_content?: string;
  background_music_url?: string;
  video_url?: string;
  photos: GiftPhoto[];
  reasons_list: string[];
  our_story: string[];
  places: GiftPlace[];
  our_dreams: string[];
  tools_config: ToolsConfig;
  theme_config: ThemeConfig;
  is_active: boolean;
  views_count: number;
  expires_at: string; // ISO date string
  created_at: string;
  created_by: string;
}

export interface AgentUser {
  id: string;
  username: string;
  role: "admin" | "agent";
  quota: number; // -1 for unlimited
  created_gifts_count: number;
  allowed_tools?: string[];
  is_active: boolean;
  created_at: string;
}
