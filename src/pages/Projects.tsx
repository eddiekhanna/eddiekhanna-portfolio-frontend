import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';

const projectList = [
  { id: 1, title: 'Whiteboard Productivity', description: 'Time management web and mobile app with data visualization.' },
  { id: 2, title: 'CalenderGPT', description: 'AI agent for Google Calendar and Google Tasks.' },
  { id: 3, title: 'This website', description: 'This minimal, static personal site.' },
];

const Projects = () => (
  <PageShell title="Projects">
    <ul className="divide-y divide-line">
      {projectList.map((p) => (
        <li key={p.id}>
          <Link to={`/project/${p.id}`} className="group block py-4">
            <span className="group-hover:text-accent transition-colors">{p.title}</span>
            <span className="block text-sm text-muted">{p.description}</span>
          </Link>
        </li>
      ))}
    </ul>
  </PageShell>
);

export default Projects;
