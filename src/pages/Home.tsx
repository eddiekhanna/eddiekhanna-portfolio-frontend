import { Link } from 'react-router-dom';

const external = { target: '_blank', rel: 'noopener noreferrer' };

const sideLinks = [
  { to: '/writing', label: 'Writing' },
  { to: '/books', label: 'Books' },
];

const Home = () => (
  <div className="relative min-h-screen flex items-center">
    <div className="page">
      <h1 className="text-2xl font-medium tracking-tight mb-8">Eddie Khanna</h1>

      <div className="space-y-5 text-[15px]">
        <p>
          I study Computer Science and Philosophy at Vanderbilt University. I'm building{' '}
          <a href="https://www.hrc-digital.com/" className="link" {...external}>HRC Labs</a>{' '}
          and managing the{' '}
          <a href="https://www.agriculturalfamilyfund.org/" className="link" {...external}>Agricultural Family Fund</a>.
          I've worked as a software engineer intern at Oracle and Advanced Health Academy.
        </p>
        <p>
          In my free time I work out, read, <Link to="/hiking" className="link">hike</Link>, and cheer for the
          Philadelphia <Link to="/eagles" className="link">Eagles</Link>.
        </p>
        <p>
          Some things I've <Link to="/projects" className="link">built</Link>. More{' '}
          <Link to="/about" className="link">about me</Link>.
        </p>
      </div>

      <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
        <a href="mailto:edward.a.khanna@vanderbilt.edu" className="hover:text-fg transition-colors">Email</a>
        <a href="https://www.linkedin.com/in/eddie-khanna/" className="hover:text-fg transition-colors" {...external}>LinkedIn</a>
        <a href="https://github.com/eddiekhanna" className="hover:text-fg transition-colors" {...external}>GitHub</a>
      </div>

      {/* Side links — inline on small screens */}
      <div className="md:hidden mt-12 flex gap-6 text-sm">
        {sideLinks.map((l) => (
          <Link key={l.to} to={l.to} className="link">{l.label} →</Link>
        ))}
      </div>
    </div>

    {/* Side links — right edge on larger screens */}
    <nav className="hidden md:flex fixed right-10 top-1/2 -translate-y-1/2 flex-col items-end gap-3 text-sm">
      {sideLinks.map((l) => (
        <Link key={l.to} to={l.to} className="text-muted hover:text-accent transition-colors">
          {l.label} →
        </Link>
      ))}
    </nav>
  </div>
);

export default Home;
