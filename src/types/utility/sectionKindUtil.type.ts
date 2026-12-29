export const SectionKindUtil = {
  TEXT: 'text',
  TIMELINE: 'timeline',
  TAGS: 'tags',
} as const;
export type SectionKindUtil = (typeof SectionKindUtil)[keyof typeof SectionKindUtil];
