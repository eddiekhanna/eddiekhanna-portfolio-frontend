import PageShell from '../components/PageShell';

const work = [
  { company: 'Agricultural Family Fund', role: 'Co-Founder', period: 'Mar 2023 – Present' },
  { company: 'HRC Labs', role: 'Co-Founder', period: 'Mar 2026 – Nov 2026' },
  { company: 'Oracle', role: 'Software Engineer Intern', period: 'May 2026 – Aug 2026' },
  { company: 'Advanced Health Academy', role: 'Software Engineer Intern', period: 'Apr 2025 – Aug 2025' },
];

const About = () => (
  <PageShell title="Working">
    <ul>
      {work.map((job) => (
        <li key={job.company}>
          {job.role}, {job.company} <span className="muted">({job.period})</span>
        </li>
      ))}
    </ul>
  </PageShell>
);

export default About;
