// Your writing lives here.
//
// Each piece's text is a plain .txt file in the `writing/` folder next to this
// file. Paste your writing into it:
//   - A blank line starts a new paragraph.
//   - Single line breaks are kept (handy for poems).
//   - A line starting with "# " (e.g. "# Work") becomes a section heading.
//   - A line like ![short description](/images/writing/photo.jpg) shows a photo.
//     Put the photo file in public/images/writing/. The description is read
//     aloud by screen readers and shown if the photo can't load.
//   - Several photo lines in a row (no blank lines between them) become a
//     slideshow, shown one photo at a time with ← / → arrows:
//       ![The pond and its tree](/images/writing/fields/pond.jpg)
//       ![Sunset over the Temblor mountains](/images/writing/fields/sunset.jpg)
// Until a file has text in it, its page shows "Coming soon."
//
// To add a new piece:
//   1. Create writing/<slug>.txt (slug = the page address, e.g. my-new-piece).
//   2. Import it below and add an entry to the list.
// The Writing page lists pieces in the order they appear in `writing`.

import californiaWithoutACar from './writing/california-without-a-car.txt?raw';
import adultFreeTrial from './writing/adult-free-trial.txt?raw';
import theFieldsIUsedToKnow from './writing/the-fields-i-used-to-know.txt?raw';

export interface WritingEntry {
  slug: string; // the page address: /writing/<slug>
  title: string;
  date?: string; // optional, 'YYYY-MM-DD'; shown under the title
  body: string;
}

export const writing: WritingEntry[] = [
  { slug: 'california-without-a-car', title: 'California Without a Car', body: californiaWithoutACar },
  { slug: 'the-fields-i-used-to-know', title: 'The Fields I Used To Know', body: theFieldsIUsedToKnow },
  { slug: 'adult-free-trial', title: 'Adult Free Trial', body: adultFreeTrial },
];
