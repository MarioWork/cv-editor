import type { Section } from '@app-types/models';
import { SectionKindUtil } from '@app-types/utility';
import SideHeading from './SideHeading';
import SideTimeline from './SideTimeline';
import TagList from './TagList';

type Props = {
  section: Section;
};

function SideSectionBody({ section }: Props) {
  switch (section.kind) {
    case SectionKindUtil.TEXT:
      return <p className="cv-side__text">{section.text}</p>;
    case SectionKindUtil.TAGS:
      return <TagList section={section} isInSidebar />;
    case SectionKindUtil.TIMELINE:
      return <SideTimeline items={section.items} />;
  }
}

function SideSection({ section }: Props) {
  return (
    <section data-section-id={section.id}>
      <SideHeading title={section.title} />
      <SideSectionBody section={section} />
    </section>
  );
}

export default SideSection;
