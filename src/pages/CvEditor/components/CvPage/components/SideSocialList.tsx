import type { IconType } from 'react-icons';
import {
  FaBehance,
  FaDribbble,
  FaEnvelope,
  FaGithub,
  FaGitlab,
  FaGlobe,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6';
import type { SocialItem } from '@app-types/models';
import type { SocialNetworkUtil } from '@app-types/utility';

type Props = {
  items: SocialItem[];
};

type SocialLinkProps = {
  item: SocialItem;
};

const SOCIAL_ICONS: Record<SocialNetworkUtil, IconType> = {
  linkedin: FaLinkedin,
  github: FaGithub,
  gitlab: FaGitlab,
  instagram: FaInstagram,
  x: FaXTwitter,
  website: FaGlobe,
  behance: FaBehance,
  dribbble: FaDribbble,
  youtube: FaYoutube,
  email: FaEnvelope,
};

function SocialLink({ item: { network, label, url } }: SocialLinkProps) {
  const Icon = SOCIAL_ICONS[network];
  const content = (
    <>
      <Icon aria-hidden="true" />
      <span>{label}</span>
    </>
  );

  if (!url) return <span className="cv-social__item">{content}</span>;

  return (
    <a href={url} target="_blank" rel="noreferrer">
      {content}
    </a>
  );
}

function SideSocialList({ items }: Props) {
  return (
    <ul className="cv-social">
      {items.map((item) => (
        <li key={item.id}>
          <SocialLink item={item} />
        </li>
      ))}
    </ul>
  );
}

export default SideSocialList;
