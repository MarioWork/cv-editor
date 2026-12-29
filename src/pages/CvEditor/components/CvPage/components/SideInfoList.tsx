import type { InfoItem } from '@app-types/models';

type Props = {
  items: InfoItem[];
};

function SideInfoList({ items }: Props) {
  return (
    <ul className="cv-info">
      {items.map(({ id, label, value, link }) => (
        <li key={id}>
          <div className="cv-info__label">{label}</div>
          <div className="cv-info__value">{link ? <a href={link}>{value}</a> : value}</div>
        </li>
      ))}
    </ul>
  );
}

export default SideInfoList;
