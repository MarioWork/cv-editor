import type { Cv, SocialItem } from '@app-types/models';
import type { UpdateDraftUtil } from '@app-types/utility';
import Panel from '@components/Panel';
import TextField from '@components/TextField';
import { moveItem } from '@utils/listUtils';
import { createSocialItem } from '../../../sectionTemplateUtils';
import SocialItemCard from './SocialItemCard';

type Props = {
  title: string;
  items: SocialItem[];
  onUpdate: UpdateDraftUtil<Cv>;
};

function SocialPanel({ title, items, onUpdate }: Props) {
  return (
    <Panel title="Social">
      <TextField
        label="Section title"
        value={title}
        onChange={(socialTitle) =>
          onUpdate((cv) => {
            cv.socialTitle = socialTitle;
          })
        }
      />
      {items.map((item, index) => (
        <SocialItemCard
          key={item.id}
          item={item}
          index={index}
          count={items.length}
          onUpdate={(mutate) => onUpdate((cv) => mutate(cv.social[index]))}
          onMove={(direction) => onUpdate((cv) => moveItem(cv.social, index, direction))}
          onRemove={() =>
            onUpdate((cv) => {
              cv.social.splice(index, 1);
            })
          }
        />
      ))}
      <button
        type="button"
        className="add"
        onClick={() =>
          onUpdate((cv) => {
            cv.social.push(createSocialItem());
          })
        }
      >
        + Add network
      </button>
    </Panel>
  );
}

export default SocialPanel;
