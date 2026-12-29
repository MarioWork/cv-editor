import type { TimelineEntry } from '@app-types/models';
import type { MoveDirectionUtil, UpdateDraftUtil } from '@app-types/utility';
import ItemControls from '@components/ItemControls';
import TextAreaField from '@components/TextAreaField';
import TextField from '@components/TextField';

type Props = {
  entry: TimelineEntry;
  index: number;
  count: number;
  onUpdate: UpdateDraftUtil<TimelineEntry>;
  onMove: (direction: MoveDirectionUtil) => void;
  onRemove: () => void;
};

const DETAILS_ROWS = 2;

function TimelineEntryCard({ entry, index, count, onUpdate, onMove, onRemove }: Props) {
  const change = (changes: Partial<TimelineEntry>) =>
    onUpdate((draft) => {
      Object.assign(draft, changes);
    });

  return (
    <div className="card">
      <ItemControls itemName={entry.title || 'entry'} index={index} count={count} onMove={onMove} onRemove={onRemove} />
      <div className="row">
        <TextField
          label="Period"
          placeholder="2022 – 2023"
          value={entry.period}
          onChange={(period) => change({ period })}
        />
        <TextField label="Title" value={entry.title} onChange={(title) => change({ title })} />
      </div>
      <TextField
        label="Subtitle"
        placeholder="Company / institution"
        value={entry.subtitle}
        onChange={(subtitle) => change({ subtitle })}
      />
      <TextAreaField
        label="Details (one line per item)"
        rows={DETAILS_ROWS}
        placeholder="Technologies, achievements…"
        value={entry.details}
        onChange={(details) => change({ details })}
      />
    </div>
  );
}

export default TimelineEntryCard;
