import { createCvDocument } from '@test-utils/cvFixtures';
import { INVALID_DOCUMENT_MESSAGE, parseDocument } from './cvDocumentUtils';
import { DEFAULT_STYLE } from './cvStyleUtils';

describe('parseDocument', () => {
  it('returns an up-to-date CV unchanged', () => {
    const cvDocument = createCvDocument();

    expect(parseDocument(cvDocument)).toEqual(cvDocument);
  });

  it.each([null, 'text', {}, { version: 2, cv: { sections: [] } }, { version: 1, cv: {} }])(
    'refuses %j, which is not a CV',
    (value) => {
      expect(() => parseDocument(value)).toThrow(INVALID_DOCUMENT_MESSAGE);
    },
  );

  it('fills in style fields added since the CV was saved', () => {
    const { style } = parseDocument({ ...createCvDocument(), style: { accent: '#123456' } });

    expect(style).toEqual({ ...DEFAULT_STYLE, accent: '#123456' });
  });
});
