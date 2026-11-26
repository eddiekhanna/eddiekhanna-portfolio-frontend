// Your writing lives here. To add a post, copy an entry and edit it.
// Newest posts can go anywhere — the page sorts by date.
//
// date:  'YYYY-MM-DD'
// title: optional. Leave it out for a short note.
// body:  the text. Blank lines start a new paragraph.

export interface WritingEntry {
  date: string;
  title?: string;
  body: string;
}

export const writing: WritingEntry[] = [
  {
    date: '2026-11-26',
    title: 'A new, simpler site',
    body: `I rebuilt this site to be as small as possible: a short intro, my writing, and the books I'm reading.

Everything is now just text in the code. No database, no server.`,
  },
];
