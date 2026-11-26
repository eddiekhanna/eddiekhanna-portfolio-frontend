import PageShell from '../components/PageShell';

const work = [
  { company: 'HRC Labs', role: 'Co-Founder', period: 'Mar 2025 – Present' },
  { company: 'Oracle', role: 'Software Engineer Intern', period: 'May 2026 – Aug 2026' },
  { company: 'Advanced Health Academy', role: 'Software Engineer Intern', period: 'Apr 2025 – Aug 2025' },
];

const skills = [
  { group: 'Languages', items: ['Java', 'JavaScript', 'TypeScript', 'Python', 'C/C++', 'SQL'] },
  { group: 'Frameworks', items: ['React', 'React Native', 'Node.js', 'Next.js', 'Flask', 'TailwindCSS'] },
  { group: 'Data & tools', items: ['Git', 'PostgreSQL', 'Supabase', 'Mapbox GL', 'TensorFlow', 'Pandas', 'Scikit-learn', 'Jupyter'] },
];

const About = () => (
  <PageShell title="About">
    <section className="mb-14">
      <h2 className="label mb-4">Experience</h2>
      <ul className="divide-y divide-line">
        {work.map((job) => (
          <li key={job.company} className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
            <span>
              {job.role}, <span className="text-muted">{job.company}</span>
            </span>
            <span className="text-sm text-muted tabular-nums">{job.period}</span>
          </li>
        ))}
      </ul>
    </section>

    <section>
      <h2 className="label mb-4">Skills</h2>
      <dl className="space-y-3 text-[15px]">
        {skills.map((s) => (
          <div key={s.group} className="grid sm:grid-cols-[8rem_1fr] gap-1">
            <dt className="text-muted">{s.group}</dt>
            <dd>{s.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  </PageShell>
);

export default About;
