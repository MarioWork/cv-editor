import type { CvStyle } from '@app-types/models';

export const FONT_OPTIONS = [
  { label: 'Candara (original)', value: 'Candara, Calibri, "Segoe UI", sans-serif' },
  { label: 'Arial (original)', value: 'Arial, Helvetica, sans-serif' },
  { label: 'Open Sans', value: '"Open Sans", sans-serif' },
  { label: 'Roboto', value: 'Roboto, sans-serif' },
  { label: 'Montserrat', value: 'Montserrat, sans-serif' },
  { label: 'Lato', value: 'Lato, sans-serif' },
  { label: 'Georgia (serif)', value: 'Georgia, "Times New Roman", serif' },
];

export const FONT_SCALE_MIN = 70;
export const FONT_SCALE_MAX = 115;

// Slightly round chips.
export const DEFAULT_CHIP_ROUNDNESS = 25;

export const DEFAULT_STYLE: CvStyle = {
  sidebarFont: FONT_OPTIONS[0].value,
  mainFont: FONT_OPTIONS[1].value,
  sidebarBg: '#000000',
  sidebarText: '#ffffff',
  accent: '#000000',
  tagText: '#ffffff',
  textColor: '#000000',
  fontScale: 100,
  showPhoto: true,
  photoSize: 100,
};
