import type { TimelineEntry } from '@app-types/models';

type Props = {
  items: TimelineEntry[];
};

// A timeline in the sidebar reuses the Info list's look.
function SideTimeline({ items }: Props) {
  return (
    <ul className="cv-info">
      {items.map(({ id, title, period, subtitle, details }) => (
        <li key={id}>
          <div className="cv-info__label">{title}</div>
          <div className="cv-info__value">
            {[period, subtitle].filter(Boolean).join(' · ')}
            {details ? <div className="cv-side__details">{details}</div> : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default SideTimeline;
