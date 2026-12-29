import { useState } from 'react';
import { SectionKindUtil } from '@app-types/utility';

type Props = {
  onAdd: (kind: SectionKindUtil) => void;
};

const SECTION_KIND_LABELS: Record<SectionKindUtil, string> = {
  text: 'Text',
  timeline: 'Timeline',
  tags: 'Tags',
};

function AddSection({ onAdd }: Props) {
  const [kind, setKind] = useState<SectionKindUtil>(SectionKindUtil.TIMELINE);

  return (
    <section className="add-section">
      <h3 className="add-section__title">Add a section</h3>
      <p className="add-section__hint">Pick a type, then edit it in the list above.</p>
      <div className="add-section__row">
        <select
          aria-label="Section type"
          value={kind}
          onChange={(event) => setKind(event.target.value as SectionKindUtil)}
        >
          {Object.values(SectionKindUtil).map((option) => (
            <option key={option} value={option}>
              {SECTION_KIND_LABELS[option]}
            </option>
          ))}
        </select>
        <button type="button" className="primary" onClick={() => onAdd(kind)}>
          + Add section
        </button>
      </div>
    </section>
  );
}

export default AddSection;
