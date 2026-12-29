import type { MoveDirectionUtil } from '@app-types/utility';
import ItemControls from '@components/ItemControls';

type Props = {
  name: string;
  index: number;
  count: number;
  onRename: (name: string) => void;
  onMove: (direction: MoveDirectionUtil) => void;
  onRemove: () => void;
};

function TagRow({ name, index, count, onRename, onMove, onRemove }: Props) {
  return (
    <div className="tag-row">
      <input
        type="text"
        aria-label={`Tag ${index + 1}`}
        value={name}
        onChange={(event) => onRename(event.target.value)}
      />
      <ItemControls itemName={name || 'tag'} index={index} count={count} onMove={onMove} onRemove={onRemove} />
    </div>
  );
}

export default TagRow;
