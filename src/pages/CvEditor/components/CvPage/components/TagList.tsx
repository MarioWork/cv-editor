import type { TagsSection } from '@app-types/models';
import { chipVariablesOf } from '../cvPageUtils';

type Props = {
  section: TagsSection;
  isInSidebar?: boolean;
};

function TagList({ section, isInSidebar = false }: Props) {
  return (
    <ul className={isInSidebar ? 'cv-tags cv-tags--side' : 'cv-tags'} style={chipVariablesOf(section)}>
      {section.tags.map(({ id, name }) => (
        <li key={id}>{name}</li>
      ))}
    </ul>
  );
}

export default TagList;
