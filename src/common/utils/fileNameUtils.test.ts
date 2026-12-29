import { createCvDocument } from '@test-utils/cvFixtures';
import { jsonFileNameOf, pdfFileNameOf } from './fileNameUtils';

describe('pdfFileNameOf', () => {
  it('joins the first and last name and the job title, without accents', () => {
    expect(pdfFileNameOf(createCvDocument())).toBe('Zoe-Exemplo-Frontend-Developer-CV');
  });

  it('leaves out what the CV does not say', () => {
    expect(pdfFileNameOf(createCvDocument({ info: [], sections: [] }))).toBe('CV');
  });
});

describe('jsonFileNameOf', () => {
  it('uses the full name', () => {
    expect(jsonFileNameOf(createCvDocument())).toBe('CV-Zoé-Maria-Exemplo');
  });
});
