import type { SocialItem } from '@app-types/models';
import { SocialNetworkUtil, type MoveDirectionUtil, type UpdateDraftUtil } from '@app-types/utility';
import ItemControls from '@components/ItemControls';
import SelectField from '@components/SelectField';
import TextField from '@components/TextField';

type Props = {
  item: SocialItem;
  index: number;
  count: number;
  onUpdate: UpdateDraftUtil<SocialItem>;
  onMove: (direction: MoveDirectionUtil) => void;
  onRemove: () => void;
};

const NETWORK_LABELS: Record<SocialNetworkUtil, string> = {
  linkedin: 'LinkedIn',
  github: 'GitHub',
  gitlab: 'GitLab',
  instagram: 'Instagram',
  x: 'X / Twitter',
  website: 'Website',
  behance: 'Behance',
  dribbble: 'Dribbble',
  youtube: 'YouTube',
  email: 'Email',
};

const NETWORK_OPTIONS = Object.values(SocialNetworkUtil).map((network) => ({
  value: network,
  label: NETWORK_LABELS[network],
}));

function SocialItemCard({ item, index, count, onUpdate, onMove, onRemove }: Props) {
  const change = (changes: Partial<SocialItem>) =>
    onUpdate((draft) => {
      Object.assign(draft, changes);
    });

  return (
    <div className={item.visible ? 'card' : 'card card--hidden'}>
      <ItemControls
        itemName={NETWORK_LABELS[item.network]}
        index={index}
        count={count}
        isVisible={item.visible}
        onToggleVisible={() => change({ visible: !item.visible })}
        onMove={onMove}
        onRemove={onRemove}
      />
      <SelectField
        label="Network"
        value={item.network}
        options={NETWORK_OPTIONS}
        onChange={(network) => change({ network })}
      />
      <TextField label="Text" value={item.label} onChange={(label) => change({ label })} />
      <TextField label="URL" value={item.url} onChange={(url) => change({ url })} />
    </div>
  );
}

export default SocialItemCard;
