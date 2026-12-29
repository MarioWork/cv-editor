import type { InfoItem } from '@app-types/models';
import type { MoveDirectionUtil, UpdateDraftUtil } from '@app-types/utility';
import ItemControls from '@components/ItemControls';
import TextField from '@components/TextField';
import { googleMapsUrlOf, isPlace } from '../infoItemUtils';

type Props = {
  item: InfoItem;
  index: number;
  count: number;
  onUpdate: UpdateDraftUtil<InfoItem>;
  onMove: (direction: MoveDirectionUtil) => void;
  onRemove: () => void;
};

function InfoItemCard({ item, index, count, onUpdate, onMove, onRemove }: Props) {
  const change = (changes: Partial<InfoItem>) =>
    onUpdate((draft) => {
      Object.assign(draft, changes);
    });

  return (
    <div className={item.visible ? 'card' : 'card card--hidden'}>
      <ItemControls
        itemName={item.label || 'field'}
        index={index}
        count={count}
        isVisible={item.visible}
        onToggleVisible={() => change({ visible: !item.visible })}
        onMove={onMove}
        onRemove={onRemove}
      />
      <TextField label="Label" value={item.label} onChange={(label) => change({ label })} />
      <TextField label="Value" value={item.value} onChange={(value) => change({ value })} />
      <TextField
        label="Link (optional)"
        placeholder="mailto:…, tel:…, https://…"
        value={item.link}
        onChange={(link) => change({ link })}
      />
      {isPlace(item) ? (
        <button type="button" className="link-button" onClick={() => change({ link: googleMapsUrlOf(item.value) })}>
          Link to Google Maps
        </button>
      ) : null}
    </div>
  );
}

export default InfoItemCard;
