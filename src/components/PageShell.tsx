import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface PageShellProps {
  title?: string;
  back?: { to: string; label: string };
  children: ReactNode;
}

const PageShell = ({ title, back = { to: '/', label: 'Eddie Khanna' }, children }: PageShellProps) => (
  <div className="page">
    <Link to={back.to} className="text-sm text-muted hover:text-fg transition-colors">
      ← {back.label}
    </Link>
    {title && <h1 className="page-title mt-10">{title}</h1>}
    {!title && <div className="mt-10" />}
    {children}
  </div>
);

export default PageShell;
