import { LinkItem, ProfileData } from '../types';
import { INITIAL_LINKS, INITIAL_PROFILE } from '../constants';

const LINKS_KEY = 'pintar_ai_links';
const PROFILE_KEY = 'pintar_ai_profile';

export const getStoredLinks = (): LinkItem[] => {
  try {
    const stored = localStorage.getItem(LINKS_KEY);
    return stored ? JSON.parse(stored) : INITIAL_LINKS;
  } catch (e) {
    console.error("Failed to load links", e);
    return INITIAL_LINKS;
  }
};

export const saveStoredLinks = (links: LinkItem[]) => {
  try {
    localStorage.setItem(LINKS_KEY, JSON.stringify(links));
  } catch (e) {
    console.error("Failed to save links", e);
  }
};

export const getStoredProfile = (): ProfileData => {
  try {
    const stored = localStorage.getItem(PROFILE_KEY);
    return stored ? JSON.parse(stored) : INITIAL_PROFILE;
  } catch (e) {
    console.error("Failed to load profile", e);
    return INITIAL_PROFILE;
  }
};
