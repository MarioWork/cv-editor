import type { CSSProperties } from 'react';
import type { CvStyle, TagsSection } from '@app-types/models';
import { DEFAULT_CHIP_ROUNDNESS } from '@utils/cvStyleUtils';

const PERCENT = 100;

// The CV's formatting as the CSS variables CvPage.css reads.
export function pageVariablesOf(style: CvStyle): CSSProperties {
  return {
    '--fs': style.fontScale / PERCENT,
    '--cv-side-font': style.sidebarFont,
    '--cv-main-font': style.mainFont,
    '--cv-side-bg': style.sidebarBg,
    '--cv-side-text': style.sidebarText,
    '--cv-accent': style.accent,
    '--cv-tag-text': style.tagText,
    '--cv-text': style.textColor,
    '--photo': style.photoSize / PERCENT,
  } as CSSProperties;
}

export function chipVariablesOf({ roundness = DEFAULT_CHIP_ROUNDNESS }: TagsSection): CSSProperties {
  return { '--chip-round': roundness / PERCENT } as CSSProperties;
}

export function visibleOf<Item extends { visible: boolean }>(items: Item[]): Item[] {
  return items.filter(({ visible }) => visible);
}
