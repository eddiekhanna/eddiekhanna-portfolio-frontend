import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import { writing } from '../content/writing';

const Writing = () => (
  <PageShell title="Writing">
    {writing.length === 0 ? (
      <p>Nothing here yet.</p>
    ) : (
      <ul>
        {writing.map((w) => (
          <li key={w.slug}>
            <Link to={`/writing/${w.slug}`}>{w.title}</Link>
          </li>
        ))}
      </ul>
    )}
  </PageShell>
);

export default Writing;
