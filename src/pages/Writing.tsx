import PageShell from '../components/PageShell';
import { writing } from '../content/writing';

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

const Writing = () => {
  const entries = [...writing].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <PageShell title="Writing">
      {entries.length === 0 ? (
        <p className="text-muted">Nothing here yet.</p>
      ) : (
        <div className="space-y-14">
          {entries.map((e) => (
            <article key={`${e.date}-${e.title ?? ''}`}>
              <time dateTime={e.date} className="text-sm text-muted">{formatDate(e.date)}</time>
              {e.title && <h2 className="mt-1 text-lg font-medium tracking-tight">{e.title}</h2>}
              <div className="mt-3 space-y-4 text-[15px]">
                {e.body.split(/\n\s*\n/).map((para, i) => (
                  <p key={i} className="whitespace-pre-line">{para.trim()}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </PageShell>
  );
};

export default Writing;
