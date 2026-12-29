import { useState } from 'react';
import type { CvDocument } from '@app-types/models';
import cvService from '@services/cvService/cvService';

type Options = {
  cvDocument: CvDocument;
  isDirty: boolean;
  onSaved: (cvDocument: CvDocument) => void;
};

// Writes the CV to data/cv.json. Edits made while a save is running stay unsaved.
export function useSaveCv({ cvDocument, isDirty, onSaved }: Options) {
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const save = async () => {
    if (!isDirty) return;

    setIsSaving(true);
    setSaveError(null);

    const result = await cvService.saveCv(cvDocument);

    setIsSaving(false);

    if (result.success) onSaved(cvDocument);
    else setSaveError(result.error);
  };

  return { save, isSaving, saveError };
}
