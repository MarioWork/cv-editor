import type { TimelineEntry } from '@app-types/models';
import type { UpdateDraftUtil } from '@app-types/utility';
import { moveItem } from '@utils/listUtils';
import { createTimelineEntry } from '../../../sectionTemplateUtils';
import TimelineEntryCard from './TimelineEntryCard';

type Props = {
  items: TimelineEntry[];
  onUpdate: UpdateDraftUtil<TimelineEntry[]>;
};

function TimelineFields({ items, onUpdate }: Props) {
  return (
    <>
      {items.map((entry, index) => (
        <TimelineEntryCard
          key={entry.id}
          entry={entry}
          index={index}
          count={items.length}
          onUpdate={(mutate) => onUpdate((entries) => mutate(entries[index]))}
          onMove={(direction) => onUpdate((entries) => moveItem(entries, index, direction))}
          onRemove={() =>
            onUpdate((entries) => {
              entries.splice(index, 1);
            })
          }
        />
      ))}
      <button
        type="button"
        className="add"
        onClick={() =>
          onUpdate((entries) => {
            entries.push(createTimelineEntry());
          })
        }
      >
        + Add entry
      </button>
    </>
  );
}

export default TimelineFields;
