export interface LinkItem {
  id: string;
  title: string;
  url: string;
  icon: string; // key for icon mapping
  visible: boolean;
}

export interface ProfileData {
  name: string;
  tagline: string;
  avatar: string;
}

export interface LinkCardProps {
  link: LinkItem;
  index: number;
}
