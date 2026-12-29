import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  // Shown at the right-hand end.
  exportControls: ReactNode;
};

function Toolbar({ children, exportControls }: Props) {
  return (
    <header className="toolbar">
      <div className="toolbar__group">
        <strong className="toolbar__brand">CV Editor</strong>
        <span className="toolbar__sep" />
        {children}
      </div>
      <div className="toolbar__group">{exportControls}</div>
    </header>
  );
}

export default Toolbar;
