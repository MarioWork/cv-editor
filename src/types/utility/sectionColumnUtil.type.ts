// Where on the page a section is shown.
export const SectionColumnUtil = {
  MAIN: 'main',
  SIDE: 'side',
} as const;
export type SectionColumnUtil = (typeof SectionColumnUtil)[keyof typeof SectionColumnUtil];
