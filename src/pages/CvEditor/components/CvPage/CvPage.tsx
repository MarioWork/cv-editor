import type { Ref } from 'react';
import type { CvDocument } from '@app-types/models';
import { SectionColumnUtil } from '@app-types/utility';
import MainSection from './components/MainSection';
import SideColumn from './components/SideColumn';
import { pageVariablesOf, visibleOf } from './cvPageUtils';
import './CvPage.css';

type Props = {
  cvDocument: CvDocument;
  ref?: Ref<HTMLDivElement>;
};

// The CV as an A4 page. Measurements follow the original PSD (2480 × 3508 px).
function CvPage({ cvDocument: { cv, style }, ref }: Props) {
  const sections = visibleOf(cv.sections);
  const sideSections = sections.filter(({ column }) => column === SectionColumnUtil.SIDE);
  const mainSections = sections.filter(({ column }) => column !== SectionColumnUtil.SIDE);

  return (
    <div className="cv-page" style={pageVariablesOf(style)} ref={ref}>
      <SideColumn cv={cv} isPhotoShown={style.showPhoto} sections={sideSections} />
      <main className="cv-main" data-fit>
        {mainSections.map((section) => (
          <MainSection key={section.id} section={section} />
        ))}
      </main>
    </div>
  );
}

export default CvPage;
