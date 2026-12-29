import type { TagsSection } from '@app-types/models';
import type { UpdateDraftUtil } from '@app-types/utility';
import PercentField from '@components/PercentField';
import { DEFAULT_CHIP_ROUNDNESS } from '@utils/cvStyleUtils';
import { moveItem } from '@utils/listUtils';
import { createTag } from '../../../sectionTemplateUtils';
import TagRow from './TagRow';

type Props = {
  section: TagsSection;
  onUpdate: UpdateDraftUtil<TagsSection>;
};

function TagsFields({ section: { tags, roundness = DEFAULT_CHIP_ROUNDNESS }, onUpdate }: Props) {
  return (
    <>
      <PercentField
        label="Chip roundness"
        min={0}
        max={100}
        value={roundness}
        onChange={(value) =>
          onUpdate((draft) => {
            draft.roundness = value;
          })
        }
      />
      <div className="tags-editor">
        {tags.map((tag, index) => (
          <TagRow
            key={tag.id}
            name={tag.name}
            index={index}
            count={tags.length}
            onRename={(name) =>
              onUpdate((draft) => {
                draft.tags[index].name = name;
              })
            }
            onMove={(direction) => onUpdate((draft) => moveItem(draft.tags, index, direction))}
            onRemove={() =>
              onUpdate((draft) => {
                draft.tags.splice(index, 1);
              })
            }
          />
        ))}
      </div>
      <button
        type="button"
        className="add"
        onClick={() =>
          onUpdate((draft) => {
            draft.tags.push(createTag());
          })
        }
      >
        + Add tag
      </button>
    </>
  );
}

export default TagsFields;
