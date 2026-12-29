import type { CvDocument, CvStyle, ImageRef } from '@app-types/models';
import type { UpdateDraftUtil } from '@app-types/utility';
import CheckboxField from '@components/CheckboxField';
import ImageField from '@components/ImageField';
import PercentField from '@components/PercentField';
import { DEFAULT_PHOTO } from '@utils/imageUtils';

type Props = {
  photo: ImageRef;
  style: CvStyle;
  onUpdate: UpdateDraftUtil<CvDocument>;
};

const PHOTO_MAX_SIZE_PX = 700;
const PHOTO_SCALE_MIN = 50;
const PHOTO_SCALE_MAX = 150;

function PhotoFields({ photo, style: { showPhoto, photoSize }, onUpdate }: Props) {
  return (
    <>
      <ImageField
        label="Photo"
        value={photo}
        defaultValue={DEFAULT_PHOTO}
        maxSizePx={PHOTO_MAX_SIZE_PX}
        onChange={(image) =>
          onUpdate(({ cv }) => {
            cv.photo = image;
          })
        }
      />
      <CheckboxField
        label="Show photo"
        isChecked={showPhoto}
        onChange={(isChecked) =>
          onUpdate(({ style }) => {
            style.showPhoto = isChecked;
          })
        }
      />
      {showPhoto ? (
        <PercentField
          label="Photo size"
          min={PHOTO_SCALE_MIN}
          max={PHOTO_SCALE_MAX}
          value={photoSize}
          onChange={(size) =>
            onUpdate(({ style }) => {
              style.photoSize = size;
            })
          }
        />
      ) : null}
    </>
  );
}

export default PhotoFields;
