import PageShell from '../components/PageShell';

const books = [
  ["The Razor's Edge", 'W. Somerset Maugham'],
  ["Man's Search for Meaning", 'Viktor E. Frankl'],
  ['The Death of Ivan Ilyich', 'Leo Tolstoy'],
  ['From Blossoms', 'Li-Young Lee'],
  ['The Denial of Death', 'Ernest Becker'],
  ['On the Road', 'Jack Kerouac'],
  ['Wherever You Go, There You Are', 'Jon Kabat-Zinn'],
  ['Meditations', 'Marcus Aurelius'],
  ['Awareness', 'Anthony De Mello'],
];

const Books = () => (
  <PageShell title="Books">
    <ul className="divide-y divide-line">
      {books.map(([title, author]) => (
        <li key={title} className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
          <span>{title}</span>
          <span className="text-sm text-muted">{author}</span>
        </li>
      ))}
    </ul>
  </PageShell>
);

export default Books;
