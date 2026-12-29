import { render, screen, userEvent, waitFor } from '@test-utils';
import { createCvDocument } from '@test-utils/cvFixtures';
import cvService from '@services/cvService/cvService';
import CvEditor from './CvEditor';

const renderEditor = async () => {
  vi.spyOn(cvService, 'getCv').mockResolvedValue(createCvDocument());
  render(<CvEditor />);
  await screen.findByRole('button', { name: 'Save' });
};

const nameField = () => screen.getByDisplayValue('Zoé Maria Exemplo');

it('says why when the CV cannot be loaded', async () => {
  vi.spyOn(cvService, 'getCv').mockRejectedValue(new Error('No such file'));
  render(<CvEditor />);

  expect(await screen.findByRole('alert')).toHaveTextContent('Could not load data/cv.json: No such file');
});

it('shows an edit on the page, and takes it back on undo', async () => {
  await renderEditor();

  await userEvent.type(nameField(), '!');

  expect(screen.getByText('Zoé Maria Exemplo!')).toBeInTheDocument();
  expect(screen.getByText('Unsaved changes')).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'Undo' }));

  expect(screen.getByText('Zoé Maria Exemplo')).toBeInTheDocument();
  expect(screen.getByText('All changes saved')).toBeInTheDocument();
});

it('saves with the keyboard while typing', async () => {
  const saveCv = vi.spyOn(cvService, 'saveCv').mockResolvedValue({ success: true, data: undefined });

  await renderEditor();
  await userEvent.type(nameField(), '!{Control>}s{/Control}');

  await waitFor(() => expect(screen.getByText('All changes saved')).toBeInTheDocument());
  expect(saveCv).toHaveBeenCalledOnce();
  expect(saveCv.mock.calls[0][0].cv.info[0].value).toBe('Zoé Maria Exemplo!');
});

it('keeps the changes and says why when saving fails', async () => {
  vi.spyOn(cvService, 'saveCv').mockResolvedValue({ success: false, error: 'Disk full' });

  await renderEditor();
  await userEvent.type(nameField(), '!');
  await userEvent.click(screen.getByRole('button', { name: 'Save' }));

  expect(await screen.findByRole('alert')).toHaveTextContent('Disk full');
  expect(screen.getByText('Save failed')).toBeInTheDocument();
  expect(screen.getByText('Zoé Maria Exemplo!')).toBeInTheDocument();
});

it('refuses to import a file that is not a CV, and keeps the current one', async () => {
  await renderEditor();

  await userEvent.upload(
    screen.getByLabelText('CV as JSON'),
    new File(['{}'], 'other.json', { type: 'application/json' }),
  );

  expect(await screen.findByRole('alert')).toHaveTextContent('Import failed: This file is not a valid CV');
  expect(nameField()).toBeInTheDocument();
});

it('adds a section of the chosen type', async () => {
  await renderEditor();

  await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Section type' }), 'Tags');
  await userEvent.click(screen.getByRole('button', { name: '+ Add section' }));

  expect(screen.getByRole('heading', { name: 'New section' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '+ Add tag', hidden: true })).toBeInTheDocument();
});
