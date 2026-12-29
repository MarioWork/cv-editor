import type { ReactNode } from 'react';

type Props = {
  title: string;
  isInitiallyOpen?: boolean;
  children: ReactNode;
};

// A titled block of the side panel that folds.
function Panel({ title, isInitiallyOpen = false, children }: Props) {
  return (
    <details className="panel" open={isInitiallyOpen}>
      <summary>{title}</summary>
      <div className="panel__body">{children}</div>
    </details>
  );
}

export default Panel;
