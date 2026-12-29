import type { TimelineEntry } from '@app-types/models';

type Props = {
  items: TimelineEntry[];
};

function MainTimeline({ items }: Props) {
  return (
    <ul className="cv-timeline">
      {items.map(({ id, period, title, subtitle, details }) => (
        <li key={id}>
          <div className="cv-entry__head">
            {period ? <span className="cv-entry__period">{period}</span> : null}
            {title}
          </div>
          {subtitle ? <div className="cv-entry__sub">{subtitle}</div> : null}
          {details ? <div className="cv-entry__details">{details}</div> : null}
        </li>
      ))}
    </ul>
  );
}

export default MainTimeline;
