import type { Cv, CvDocument, CvStyle } from '@app-types/models';
import type { UpdateDraftUtil } from '@app-types/utility';
import Panel from '@components/Panel';
import TextField from '@components/TextField';
import { moveItem } from '@utils/listUtils';
import { createInfoItem } from '../../../sectionTemplateUtils';
import InfoItemCard from './InfoItemCard';
import PhotoFields from './PhotoFields';

type Props = {
  cv: Cv;
  style: CvStyle;
  onUpdate: UpdateDraftUtil<CvDocument>;
};

function InfoPanel({ cv: { photo, infoTitle, info }, style, onUpdate }: Props) {
  return (
    <Panel title="Info" isInitiallyOpen>
      <PhotoFields photo={photo} style={style} onUpdate={onUpdate} />
      <TextField
        label="Section title"
        value={infoTitle}
        onChange={(title) =>
          onUpdate(({ cv }) => {
            cv.infoTitle = title;
          })
        }
      />
      {info.map((item, index) => (
        <InfoItemCard
          key={item.id}
          item={item}
          index={index}
          count={info.length}
          onUpdate={(mutate) => onUpdate(({ cv }) => mutate(cv.info[index]))}
          onMove={(direction) => onUpdate(({ cv }) => moveItem(cv.info, index, direction))}
          onRemove={() =>
            onUpdate(({ cv }) => {
              cv.info.splice(index, 1);
            })
          }
        />
      ))}
      <button
        type="button"
        className="add"
        onClick={() =>
          onUpdate(({ cv }) => {
            cv.info.push(createInfoItem());
          })
        }
      >
        + Add field
      </button>
    </Panel>
  );
}

export default InfoPanel;
