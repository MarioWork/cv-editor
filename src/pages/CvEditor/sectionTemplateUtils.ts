import type { InfoItem, Section, SocialItem, Tag, TimelineEntry } from '@app-types/models';
import { SectionKindUtil, SocialNetworkUtil } from '@app-types/utility';
import { DEFAULT_CHIP_ROUNDNESS } from '@utils/cvStyleUtils';

const NEW_SECTION_TITLE = 'New section';

export function createInfoItem(): InfoItem {
  return { id: crypto.randomUUID(), label: '', value: '', link: '', visible: true };
}

export function createSocialItem(): SocialItem {
  return { id: crypto.randomUUID(), network: SocialNetworkUtil.WEBSITE, label: '', url: '', visible: true };
}

export function createTag(): Tag {
  return { id: crypto.randomUUID(), name: '' };
}

export function createTimelineEntry(): TimelineEntry {
  return { id: crypto.randomUUID(), period: '', title: '', subtitle: '', details: '' };
}

export function createSection(kind: SectionKindUtil): Section {
  const base = { id: crypto.randomUUID(), visible: true, title: NEW_SECTION_TITLE };

  switch (kind) {
    case SectionKindUtil.TEXT:
      return { ...base, kind, text: '' };
    case SectionKindUtil.TIMELINE:
      return { ...base, kind, items: [createTimelineEntry()] };
    case SectionKindUtil.TAGS:
      return { ...base, kind, tags: [], roundness: DEFAULT_CHIP_ROUNDNESS };
  }
}
