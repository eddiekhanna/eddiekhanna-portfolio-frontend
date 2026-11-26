import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';

const projectList = [
  { id: 1, title: 'Whiteboard Productivity', description: 'Time management web and mobile app with data visualization.' },
  { id: 2, title: 'CalenderGPT', description: 'AI agent for Google Calendar and Google Tasks.' },
  { id: 3, title: 'This website', description: 'This minimal, static personal site.' },
];

const Projects = () => (
  <PageShell title="Projects">
    <ul>
      {projectList.map((p) => (
        <li key={p.id}>
          <Link to={`/project/${p.id}`}>{p.title}</Link>: {p.description}
        </li>
      ))}
    </ul>
  </PageShell>
);

export default Projects;
