// Class-wise curriculum shown on the Academics page.
//
// Edit this file once a year when the book list changes. Each class can carry:
//   subjects  the subjects taught (shown as a list)
//   books     optional, book title per subject; leave out until the school confirms them
//   note      optional, one short line shown under the subjects
//
// TODO(school): the subjects below follow the usual CBSE / NCERT scheme and are a starting
// point only. Confirm each class's subjects (and any third language or computer classes),
// then add books and term/exam structure.

export type ClassCurriculum = {
  id: string;
  label: string; // short label used on the class buttons
  name: string; // full name shown in the panel
  stage: string; // matches a stage on the timeline above
  subjects: string[];
  books?: Record<string, string>;
  note?: string;
  exam?: string; // the entrance exam usually sat this year, shown as a band on the card
};

const prePrimary = [
  "English",
  "Hindi",
  "Numbers",
  "General awareness",
  "Art and craft",
  "Rhymes and stories",
];

const primaryEarly = [
  "English",
  "Hindi",
  "Mathematics",
  "Art education",
  "Health and physical education",
];

const primaryLater = [
  "English",
  "Hindi",
  "Mathematics",
  "Environmental studies",
  "Art education",
  "Health and physical education",
];

const middle = [
  "English",
  "Hindi",
  "Mathematics",
  "Science",
  "Social science",
  "Art education",
  "Health and physical education",
];

export const curriculum: ClassCurriculum[] = [
  { id: "nursery", label: "Nursery", name: "Nursery", stage: "The early years", subjects: prePrimary },
  { id: "lkg", label: "LKG", name: "LKG", stage: "The early years", subjects: prePrimary },
  { id: "ukg", label: "UKG", name: "UKG", stage: "The early years", subjects: prePrimary },
  { id: "class-1", label: "1", name: "Class 1", stage: "First steps", subjects: primaryEarly },
  { id: "class-2", label: "2", name: "Class 2", stage: "First steps", subjects: primaryEarly },
  { id: "class-3", label: "3", name: "Class 3", stage: "First steps", subjects: primaryLater },
  { id: "class-4", label: "4", name: "Class 4", stage: "Building up", subjects: primaryLater },
  {
    id: "class-5",
    label: "5",
    name: "Class 5",
    stage: "Building up",
    subjects: primaryLater,
    exam: "Sainik School entrance year",
    note: "Children who hope to join a Sainik School in Class 6 usually sit its entrance exam this year.",
  },
  {
    id: "class-6",
    label: "6",
    name: "Class 6",
    stage: "The entrance years",
    subjects: middle,
  },
  {
    id: "class-7",
    label: "7",
    name: "Class 7",
    stage: "The entrance years",
    subjects: middle,
    exam: "RIMC entrance year",
    note: "Students who hope to join RIMC in Class 8 usually sit its entrance exam this year.",
  },
  {
    id: "class-8",
    label: "8",
    name: "Class 8",
    stage: "The entrance years",
    subjects: middle,
    exam: "Sainik School entrance year",
    note: "Students who hope to join a Sainik School in Class 9 usually sit its entrance exam this year.",
  },
];
