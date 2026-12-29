export const SocialNetworkUtil = {
  LINKEDIN: 'linkedin',
  GITHUB: 'github',
  GITLAB: 'gitlab',
  INSTAGRAM: 'instagram',
  X: 'x',
  WEBSITE: 'website',
  BEHANCE: 'behance',
  DRIBBBLE: 'dribbble',
  YOUTUBE: 'youtube',
  EMAIL: 'email',
} as const;
export type SocialNetworkUtil = (typeof SocialNetworkUtil)[keyof typeof SocialNetworkUtil];
