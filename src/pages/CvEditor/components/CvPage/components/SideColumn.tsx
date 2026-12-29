import type { Cv, Section } from '@app-types/models';
import { resolveImage } from '@utils/imageUtils';
import { visibleOf } from '../cvPageUtils';
import SideHeading from './SideHeading';
import SideInfoList from './SideInfoList';
import SideSection from './SideSection';
import SideSocialList from './SideSocialList';

type Props = {
  cv: Cv;
  isPhotoShown: boolean;
  sections: Section[];
};

function SideColumn({ cv, isPhotoShown, sections }: Props) {
  const photo = isPhotoShown ? resolveImage(cv.photo) : null;
  const info = visibleOf(cv.info);
  const social = visibleOf(cv.social);

  return (
    <aside className="cv-side" data-fit>
      {photo ? <img className="cv-photo" src={photo} alt="" /> : null}
      {info.length > 0 ? (
        <>
          <SideHeading title={cv.infoTitle} />
          <SideInfoList items={info} />
        </>
      ) : null}
      {social.length > 0 ? (
        <>
          <SideHeading title={cv.socialTitle} />
          <SideSocialList items={social} />
        </>
      ) : null}
      {sections.map((section) => (
        <SideSection key={section.id} section={section} />
      ))}
    </aside>
  );
}

export default SideColumn;
