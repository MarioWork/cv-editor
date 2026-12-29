import type { CvDocument } from '@app-types/models';
import type { UpdateDraftUtil } from '@app-types/utility';
import { createSection } from '../../sectionTemplateUtils';
import AddSection from './components/AddSection';
import FormattingPanel from './components/FormattingPanel';
import InfoPanel from './components/InfoPanel';
import SectionPanel from './components/SectionPanel';
import SocialPanel from './components/SocialPanel';

type Props = {
  cvDocument: CvDocument;
  onUpdate: UpdateDraftUtil<CvDocument>;
};

function EditorPanel({ cvDocument: { cv, style }, onUpdate }: Props) {
  const updateCv: UpdateDraftUtil<typeof cv> = (mutate) => onUpdate((draft) => mutate(draft.cv));

  return (
    <div className="editor">
      <FormattingPanel style={style} onUpdate={onUpdate} />
      <InfoPanel cv={cv} style={style} onUpdate={onUpdate} />
      <SocialPanel title={cv.socialTitle} items={cv.social} onUpdate={updateCv} />
      {cv.sections.map((section, index) => (
        <SectionPanel key={section.id} section={section} index={index} count={cv.sections.length} onUpdate={updateCv} />
      ))}
      <AddSection
        onAdd={(kind) =>
          updateCv((draft) => {
            draft.sections.push(createSection(kind));
          })
        }
      />
    </div>
  );
}

export default EditorPanel;
