import { FaArrowDown, FaArrowUp, FaTrash } from 'react-icons/fa6';
import { MoveDirectionUtil } from '@app-types/utility';
import VisibilityButton from './components/VisibilityButton';

type Props = {
  // What a screen reader calls the item: "Move Email up".
  itemName: string;
  index: number;
  count: number;
  isVisible?: boolean;
  onMove: (direction: MoveDirectionUtil) => void;
  onRemove: () => void;
  // Left out for items that cannot be hidden.
  onToggleVisible?: () => void;
};

// Hide / move / delete buttons for an item in a list.
function ItemControls({ itemName, index, count, isVisible = true, onMove, onRemove, onToggleVisible }: Props) {
  return (
    <div className="item-controls">
      {onToggleVisible ? (
        <VisibilityButton itemName={itemName} isVisible={isVisible} onToggle={onToggleVisible} />
      ) : null}
      <button
        type="button"
        title="Move up"
        aria-label={`Move ${itemName} up`}
        disabled={index === 0}
        onClick={() => onMove(MoveDirectionUtil.UP)}
      >
        <FaArrowUp aria-hidden="true" />
      </button>
      <button
        type="button"
        title="Move down"
        aria-label={`Move ${itemName} down`}
        disabled={index === count - 1}
        onClick={() => onMove(MoveDirectionUtil.DOWN)}
      >
        <FaArrowDown aria-hidden="true" />
      </button>
      <button type="button" title="Delete" aria-label={`Delete ${itemName}`} className="danger" onClick={onRemove}>
        <FaTrash aria-hidden="true" />
      </button>
    </div>
  );
}

export default ItemControls;
