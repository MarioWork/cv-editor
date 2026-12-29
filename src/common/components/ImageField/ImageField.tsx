import { useRef, type ChangeEvent } from 'react';
import type { ImageRef } from '@app-types/models';
import { imageFileToDataUrl, resolveImage } from '@utils/imageUtils';

type Props = {
  label: string;
  value: ImageRef;
  // The bundled image Restore goes back to.
  defaultValue: ImageRef;
  maxSizePx: number;
  onChange: (value: ImageRef) => void;
};

function ImageField({ label, value, defaultValue, maxSizePx, onChange }: Props) {
  const fileInput = useRef<HTMLInputElement>(null);
  const source = resolveImage(value);

  const upload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    // Cleared so picking the same file again still counts as a change.
    event.target.value = '';

    if (file) onChange(await imageFileToDataUrl(file, maxSizePx));
  };

  return (
    <div className="field">
      <span className="field__label">{label}</span>
      <div className="image-field">
        <div className="image-field__preview">{source ? <img src={source} alt="" /> : <span>No image</span>}</div>
        <div className="image-field__actions">
          <button type="button" onClick={() => fileInput.current?.click()}>
            Upload
          </button>
          {value !== defaultValue ? (
            <button type="button" onClick={() => onChange(defaultValue)}>
              Restore
            </button>
          ) : null}
          {value ? (
            <button type="button" onClick={() => onChange(null)}>
              Remove
            </button>
          ) : null}
        </div>
        <input ref={fileInput} type="file" accept="image/*" hidden onChange={(event) => void upload(event)} />
      </div>
    </div>
  );
}

export default ImageField;
