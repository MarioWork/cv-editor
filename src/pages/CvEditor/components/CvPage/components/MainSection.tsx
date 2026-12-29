import type { Section } from '@app-types/models';
import { SectionKindUtil } from '@app-types/utility';
import MainTimeline from './MainTimeline';
import TagList from './TagList';

type Props = {
  section: Section;
};

function MainSectionBody({ section }: Props) {
  switch (section.kind) {
    case SectionKindUtil.TEXT:
      return <p className="cv-text">{section.text}</p>;
    case SectionKindUtil.TAGS:
      return <TagList section={section} />;
    case SectionKindUtil.TIMELINE:
      return <MainTimeline items={section.items} />;
  }
}

function MainSection({ section }: Props) {
  return (
    <section className="cv-section" data-section-id={section.id}>
      <h2 className="cv-section__title">{section.title}</h2>
      <div className="cv-section__rule" />
      <MainSectionBody section={section} />
    </section>
  );
}

export default MainSection;
