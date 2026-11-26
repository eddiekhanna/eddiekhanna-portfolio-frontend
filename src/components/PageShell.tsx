import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface PageShellProps {
  title?: string;
  back?: { to: string; label: string };
  children: ReactNode;
}

const PageShell = ({ title, back = { to: '/', label: 'Eddie Khanna' }, children }: PageShellProps) => (
  <div className="page">
    <Link to={back.to} className="back">← {back.label}</Link>
    {title && <h1>{title}</h1>}
    {children}
  </div>
);

export default PageShell;
