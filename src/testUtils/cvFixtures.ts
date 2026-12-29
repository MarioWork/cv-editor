import type { Cv, CvDocument } from '@app-types/models';
import { DEFAULT_STYLE } from '@utils/cvStyleUtils';

// A made-up person: tests never read data/cv.json, which may hold real personal details.
export function createCv(overrides: Partial<Cv> = {}): Cv {
  return {
    photo: null,
    infoTitle: 'Info',
    info: [{ id: 'name', label: 'Name', value: 'Zoé Maria Exemplo', link: '', visible: true }],
    socialTitle: 'Social',
    social: [],
    sections: [
      { id: 'profile', kind: 'text', title: 'Profile', visible: true, text: 'Frontend Developer who likes tests.' },
    ],
    ...overrides,
  };
}

export function createCvDocument(overrides: Partial<Cv> = {}): CvDocument {
  return { version: 1, cv: createCv(overrides), style: { ...DEFAULT_STYLE } };
}
