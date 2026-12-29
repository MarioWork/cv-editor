import type { CvDocument, CvStyle } from '@app-types/models';
import type { UpdateDraftUtil } from '@app-types/utility';
import ColorField from '@components/ColorField';
import Panel from '@components/Panel';
import PercentField from '@components/PercentField';
import SelectField from '@components/SelectField';
import { DEFAULT_STYLE, FONT_OPTIONS, FONT_SCALE_MAX, FONT_SCALE_MIN } from '@utils/cvStyleUtils';

type Props = {
  style: CvStyle;
  onUpdate: UpdateDraftUtil<CvDocument>;
};

function FormattingPanel({ style, onUpdate }: Props) {
  const change = (changes: Partial<CvStyle>) =>
    onUpdate((draft) => {
      Object.assign(draft.style, changes);
    });

  return (
    <Panel title="Formatting">
      <PercentField
        label="Text size"
        min={FONT_SCALE_MIN}
        max={FONT_SCALE_MAX}
        value={style.fontScale}
        onChange={(fontScale) => change({ fontScale })}
      />
      <SelectField
        label="Sidebar and name font"
        value={style.sidebarFont}
        options={FONT_OPTIONS}
        onChange={(sidebarFont) => change({ sidebarFont })}
      />
      <SelectField
        label="Content font"
        value={style.mainFont}
        options={FONT_OPTIONS}
        onChange={(mainFont) => change({ mainFont })}
      />
      <div className="row">
        <ColorField label="Sidebar" value={style.sidebarBg} onChange={(sidebarBg) => change({ sidebarBg })} />
        <ColorField
          label="Sidebar text"
          value={style.sidebarText}
          onChange={(sidebarText) => change({ sidebarText })}
        />
      </div>
      <div className="row">
        <ColorField label="Accent" value={style.accent} onChange={(accent) => change({ accent })} />
        <ColorField label="Tag text" value={style.tagText} onChange={(tagText) => change({ tagText })} />
        <ColorField label="Text" value={style.textColor} onChange={(textColor) => change({ textColor })} />
      </div>
      <button type="button" onClick={() => change(DEFAULT_STYLE)}>
        Reset formatting
      </button>
    </Panel>
  );
}

export default FormattingPanel;
