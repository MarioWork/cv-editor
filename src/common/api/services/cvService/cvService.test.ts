import { createCvDocument } from '@test-utils/cvFixtures';
import cvService from './cvService';

const stubFetch = (response: Response | Error) => {
  const fetchStub = vi.fn<typeof fetch>(() =>
    response instanceof Error ? Promise.reject(response) : Promise.resolve(response),
  );

  vi.stubGlobal('fetch', fetchStub);

  return fetchStub;
};

describe('getCv', () => {
  it('returns the CV the dev server read', async () => {
    stubFetch(Response.json(createCvDocument()));

    await expect(cvService.getCv()).resolves.toEqual(createCvDocument());
  });
});

describe('saveCv', () => {
  it('sends the whole CV', async () => {
    const fetchStub = stubFetch(new Response(null, { status: 204 }));

    const result = await cvService.saveCv(createCvDocument());

    expect(result.success).toBe(true);
    expect(fetchStub).toHaveBeenCalledWith(
      '/__cv',
      expect.objectContaining({ method: 'PUT', body: JSON.stringify(createCvDocument()) }),
    );
  });

  it("returns the server's message instead of throwing when it refuses", async () => {
    stubFetch(Response.json({ message: 'Not a valid CV document.' }, { status: 400 }));

    await expect(cvService.saveCv(createCvDocument())).resolves.toEqual({
      success: false,
      error: 'Not a valid CV document.',
    });
  });

  it('returns a failure when the server cannot be reached', async () => {
    stubFetch(new TypeError('Failed to fetch'));

    await expect(cvService.saveCv(createCvDocument())).resolves.toEqual({ success: false, error: 'Failed to fetch' });
  });
});

describe('createPdf', () => {
  it('returns the PDF as a blob', async () => {
    stubFetch(new Response('%PDF'));

    const result = await cvService.createPdf(createCvDocument());

    expect(result).toEqual({ success: true, data: expect.any(Blob) as Blob });
  });
});
