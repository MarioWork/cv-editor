import type { Section } from '@app-types/models';
import { SectionKindUtil, type UpdateDraftUtil } from '@app-types/utility';
import TextAreaField from '@components/TextAreaField';
import TagsFields from './TagsFields';
import TimelineFields from './TimelineFields';

type Props = {
  section: Section;
  onUpdate: UpdateDraftUtil<Section>;
};

const TEXT_ROWS = 6;

// The fields that depend on the section's kind. A section never changes kind, so each draft check only narrows it.
function SectionFields({ section, onUpdate }: Props) {
  switch (section.kind) {
    case SectionKindUtil.TEXT:
      return (
        <TextAreaField
          label="Text"
          rows={TEXT_ROWS}
          value={section.text}
          onChange={(text) =>
            onUpdate((draft) => {
              if (draft.kind === SectionKindUtil.TEXT) draft.text = text;
            })
          }
        />
      );
    case SectionKindUtil.TAGS:
      return (
        <TagsFields
          section={section}
          onUpdate={(mutate) =>
            onUpdate((draft) => {
              if (draft.kind === SectionKindUtil.TAGS) mutate(draft);
            })
          }
        />
      );
    case SectionKindUtil.TIMELINE:
      return (
        <TimelineFields
          items={section.items}
          onUpdate={(mutate) =>
            onUpdate((draft) => {
              if (draft.kind === SectionKindUtil.TIMELINE) mutate(draft.items);
            })
          }
        />
      );
  }
}

export default SectionFields;
