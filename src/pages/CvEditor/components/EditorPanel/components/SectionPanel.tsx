import type { Cv, Section } from '@app-types/models';
import { SectionColumnUtil, type UpdateDraftUtil } from '@app-types/utility';
import CheckboxField from '@components/CheckboxField';
import ItemControls from '@components/ItemControls';
import Panel from '@components/Panel';
import TextField from '@components/TextField';
import { moveItem } from '@utils/listUtils';
import SectionFields from './SectionFields';

type Props = {
  section: Section;
  index: number;
  count: number;
  onUpdate: UpdateDraftUtil<Cv>;
};

function SectionPanel({ section, index, count, onUpdate }: Props) {
  const name = section.title || 'Untitled';

  const updateSection: UpdateDraftUtil<Section> = (mutate) => onUpdate((cv) => mutate(cv.sections[index]));

  const change = (changes: Partial<Pick<Section, 'title' | 'visible' | 'column'>>) =>
    updateSection((draft) => {
      Object.assign(draft, changes);
    });

  const remove = () => {
    if (!window.confirm(`Delete the section "${section.title}"?`)) return;

    onUpdate((cv) => {
      cv.sections.splice(index, 1);
    });
  };

  return (
    <Panel title={section.visible ? name : `${name} (hidden)`}>
      <ItemControls
        itemName={name}
        index={index}
        count={count}
        isVisible={section.visible}
        onToggleVisible={() => change({ visible: !section.visible })}
        onMove={(direction) => onUpdate((cv) => moveItem(cv.sections, index, direction))}
        onRemove={remove}
      />
      <TextField label="Section title" value={section.title} onChange={(title) => change({ title })} />
      <CheckboxField
        label="Show in sidebar"
        isChecked={section.column === SectionColumnUtil.SIDE}
        onChange={(isChecked) => change({ column: isChecked ? SectionColumnUtil.SIDE : SectionColumnUtil.MAIN })}
      />
      <SectionFields section={section} onUpdate={updateSection} />
    </Panel>
  );
}

export default SectionPanel;
