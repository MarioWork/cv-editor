import type { SectionColumnUtil, SectionKindUtil, SocialNetworkUtil } from '../utility';

// These are the shapes stored in data/cv.json: renaming a field breaks saved CVs.

// A bundled default ("default:photo") or the data URL of an upload.
export type ImageRef = string | null;

export interface InfoItem {
  id: string;
  label: string;
  value: string;
  // Optional (mailto:, tel:, https://). Clickable in the exported PDF.
  link: string;
  visible: boolean;
}

export interface SocialItem {
  id: string;
  network: SocialNetworkUtil;
  label: string;
  url: string;
  visible: boolean;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  // Free text; each line is shown on its own line.
  details: string;
}

export interface Tag {
  id: string;
  name: string;
}

interface SectionBase {
  id: string;
  title: string;
  visible: boolean;
  // Defaults to the main column.
  column?: SectionColumnUtil;
}

export interface TextSection extends SectionBase {
  kind: typeof SectionKindUtil.TEXT;
  text: string;
}

export interface TimelineSection extends SectionBase {
  kind: typeof SectionKindUtil.TIMELINE;
  items: TimelineEntry[];
}

export interface TagsSection extends SectionBase {
  kind: typeof SectionKindUtil.TAGS;
  tags: Tag[];
  // Chip corners, 0 (square) to 100 (pill). Defaults to DEFAULT_CHIP_ROUNDNESS.
  roundness?: number;
}

export type Section = TextSection | TimelineSection | TagsSection;

export interface Cv {
  photo: ImageRef;
  infoTitle: string;
  info: InfoItem[];
  socialTitle: string;
  social: SocialItem[];
  sections: Section[];
}

export interface CvStyle {
  sidebarFont: string;
  mainFont: string;
  sidebarBg: string;
  sidebarText: string;
  accent: string;
  tagText: string;
  textColor: string;
  // Text scale in %, 70 to 115.
  fontScale: number;
  showPhoto: boolean;
  // Photo size in %, 50 to 150.
  photoSize: number;
}

export interface CvDocument {
  version: 1;
  cv: Cv;
  style: CvStyle;
}
