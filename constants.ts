import { LinkItem, ProfileData } from './types';

export const INITIAL_PROFILE: ProfileData = {
  name: "Pintar AI",
  tagline: "Your Personal AI Intelligence Hub",
  avatar: "https://picsum.photos/200/200" // Placeholder
};

export const INITIAL_LINKS: LinkItem[] = [
  {
    id: "1",
    title: "Chat with Pintar",
    url: "https://pintar.ai",
    icon: "sparkles",
    visible: true,
  },
  {
    id: "2",
    title: "Join the Community",
    url: "https://discord.com",
    icon: "users",
    visible: true,
  },
  {
    id: "3",
    title: "Read Documentation",
    url: "https://docs.pintar.ai",
    icon: "book",
    visible: true,
  },
  {
    id: "4",
    title: "Follow on Twitter",
    url: "https://twitter.com",
    icon: "twitter",
    visible: true,
  },
  {
    id: "5",
    title: "View Source Code",
    url: "https://github.com",
    icon: "github",
    visible: false, // Hidden by default
  }
];

export const AVAILABLE_ICONS = [
  "sparkles",
  "users",
  "book",
  "twitter",
  "github",
  "globe",
  "zap",
  "cpu",
  "instagram",
  "linkedin",
  "youtube",
  "mail",
  "link",
  "map-pin",
  "calendar",
  "message-circle",
  "play-circle",
  "shopping-bag"
];