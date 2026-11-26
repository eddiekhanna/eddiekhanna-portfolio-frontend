import { useParams } from 'react-router-dom';
import PageShell from '../components/PageShell';

interface Section {
  heading?: string;
  text: string[];
}

interface ProjectData {
  title: string;
  summary: string;
  tech: string[];
  github?: string;
  videoId?: string;
  sections: Section[];
}

const projects: Record<string, ProjectData> = {
  '1': {
    title: 'Whiteboard Productivity',
    summary: 'A time management platform with a web app and a mobile companion app. The demo does not include the most recent version.',
    tech: ['Flask', 'PostgreSQL', 'React Native', 'Chart.js', 'Heroku'],
    videoId: 'AmSgWIhPhxY',
    sections: [
      {
        text: [
          'Whiteboard Productivity is a full-stack platform that helps people track their productivity and become more aware of how they spend their time. It was my final project for Harvard’s CS50, and my first ever project.',
        ],
      },
      {
        heading: 'Web application',
        text: [
          'The web app is the core of the platform. It has a Flask API, a PostgreSQL database, supports multiple users, and was deployed on Heroku.',
          'Using Chart.js, it generates over 700 charts a year, giving users a clear picture of their time management patterns so they can make better decisions about their routines and goals.',
        ],
      },
      {
        heading: 'Mobile application',
        text: [
          'I built a companion app in React Native. It connects to the same PostgreSQL database through a Flask REST API, so existing web users can see their data on their phones. The design is minimal and focused on usability.',
        ],
      },
    ],
  },
  '2': {
    title: 'CalenderGPT',
    summary: 'An AI assistant for managing Google Calendar and Google Tasks.',
    tech: ['React', 'Flask', 'Supabase', 'OpenAI API'],
    github: 'https://github.com/eddiekhanna/CalendarGPT',
    sections: [
      {
        text: [
          'CalenderGPT helps people organize their schedule and tasks using natural language. It automates calendar management and task prioritization.',
        ],
      },
      {
        heading: 'Core features',
        text: [
          'You can create events by typing what you want or by uploading a screenshot of an event. The AI parses your input, using OCR for images, and creates a calendar event with the right time, duration, and location.',
        ],
      },
      {
        heading: 'Technical implementation',
        text: [
          'A React frontend, a Flask backend, and Supabase for the database. OpenAI’s GPT models handle the natural language understanding.',
        ],
      },
      {
        heading: 'Biggest challenge',
        text: [
          'Understanding how Supabase fit together with my app and the Google API, and making sure I had proper access to each user’s calendar and tasks. This meant careful OAuth and authentication work while keeping user data secure.',
        ],
      },
    ],
  },
  '3': {
    title: 'This website',
    summary: 'My personal site, rebuilt to be as minimal as possible.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/eddiekhanna/eddiekhanna-portfolio-frontend',
    sections: [
      {
        text: [
          'An earlier version had an AI assistant backed by a Flask server and a database. I removed all of that. The site is now fully static: my writing and reading list are plain text in the code, and it deploys on Vercel with nothing else to run.',
        ],
      },
    ],
  },
};

const Project = () => {
  const { id } = useParams();
  const project = id ? projects[id] : undefined;
  const back = { to: '/projects', label: 'Projects' };

  if (!project) {
    return (
      <PageShell title="Project not found" back={back}>
        <p className="text-muted">That project doesn't exist.</p>
      </PageShell>
    );
  }

  return (
    <PageShell title={project.title} back={back}>
      <p className="text-muted -mt-6 mb-6">{project.summary}</p>
      <p className="text-sm text-muted mb-10">
        {project.tech.join(' · ')}
        {project.github && (
          <>
            {' · '}
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="link text-fg">Code</a>
          </>
        )}
      </p>

      {project.videoId && (
        <div className="relative w-full aspect-video mb-12">
          <iframe
            className="absolute inset-0 w-full h-full rounded-md"
            src={`https://www.youtube.com/embed/${project.videoId}`}
            title={project.title}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}

      <div className="space-y-8 text-[15px]">
        {project.sections.map((s, i) => (
          <section key={i}>
            {s.heading && <h2 className="font-medium mb-2">{s.heading}</h2>}
            <div className="space-y-4">
              {s.text.map((t, j) => <p key={j}>{t}</p>)}
            </div>
          </section>
        ))}
      </div>
    </PageShell>
  );
};

export default Project;
