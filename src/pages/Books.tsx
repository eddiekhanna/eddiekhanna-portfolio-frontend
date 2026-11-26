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
  ['Notes from Underground', 'Fyodor Dostoevsky'],
];

const Books = () => (
  <PageShell title="Reading">
    <ul>
      {books.map(([title, author]) => (
        <li key={title}>
          {title} <span className="muted">by {author}</span>
        </li>
      ))}
    </ul>
  </PageShell>
);

export default Books;
