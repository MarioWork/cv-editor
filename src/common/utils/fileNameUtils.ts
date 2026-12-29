import type { Cv, CvDocument } from '@app-types/models';
import { SectionKindUtil } from '@app-types/utility';
import { findInfoValue } from './cvDocumentUtils';

const JOB_TITLE_PATTERN = /^([A-Za-z][A-Za-z\s-]*?(?:Developer|Engineer))\b/;

function firstAndLast(words: string[]): string[] {
  return words.length > 1 ? [words[0], words[words.length - 1]] : words;
}

// The job title the Profile starts with, if it starts with one.
function jobTitleOf({ sections }: Cv): string {
  const profile = sections.find(
    (section) => section.kind === SectionKindUtil.TEXT && section.title.trim().toLowerCase() === 'profile',
  );

  if (profile?.kind !== SectionKindUtil.TEXT) return '';

  return JOB_TITLE_PATTERN.exec(profile.text.trim())?.[1] ?? '';
}

function toWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}

// First and last name plus job title, without an extension: "Alex-Example-Frontend-Developer-CV".
export function pdfFileNameOf({ cv }: CvDocument): string {
  const name = toWords(findInfoValue(cv, 'name') ?? '');

  return [...firstAndLast(name), ...toWords(jobTitleOf(cv)), 'CV']
    .join('-')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9-]/g, '');
}

export function jsonFileNameOf({ cv }: CvDocument): string {
  return ['CV', ...toWords(findInfoValue(cv, 'name') ?? '')].join('-');
}
