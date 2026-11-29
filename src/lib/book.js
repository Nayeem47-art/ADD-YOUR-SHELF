export const STATUS_OPTIONS = [
  { value: "to-read", label: "To read" },
  { value: "reading", label: "Reading" },
  { value: "finished", label: "Finished" },
];

export const STATUS_LABELS = Object.fromEntries(
  STATUS_OPTIONS.map((s) => [s.value, s.label])
);

// Spine colour for each status (also shown as a dot, so colour is never the only cue).
export const STATUS_COLORS = {
  "to-read": "#6c8ebf",
  reading: "#d4a24c",
  finished: "#7fb89a",
};

// Every field starts as ""(never undefined) so inputs are always controlled.
export const emptyForm = {
  title: "",
  author: "",
  pages: "",
  status: "to-read",
  rating: "",
  recommendedBy: "",
  notes: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Pure function: values in, errors out. Easy to test and easy to debug.
export function validate(v) {
  const errors = {};

  const title = v.title.trim();
  if (!title) errors.title = "Title is required.";
  else if (title.length < 2) errors.title = "Title must be at least 2 characters.";

  const author = v.author.trim();
  if (!author) errors.author = "Author is required.";
  else if (author.length < 2) errors.author = "Author must be at least 2 characters.";

  if (v.pages === "") {
    errors.pages = "Page count is required.";
  } else {
    // Number inputs still give us strings, so convert before comparing.
    const n = Number(v.pages);
    if (!Number.isInteger(n) || n < 1 || n > 5000) {
      errors.pages = "Enter a whole number between 1 and 5000.";
    }
  }

  // Cross-field rule: rating only matters once the book is finished.
  if (v.status === "finished" && !["1", "2", "3", "4", "5"].includes(v.rating)) {
    errors.rating = "Pick a rating from 1 to 5 for a finished book.";
  }

  const rec = v.recommendedBy.trim();
  if (rec && !EMAIL_RE.test(rec)) {
    errors.recommendedBy = "Enter a valid email address (or leave it blank).";
  }

  if (v.notes.length > 200) {
    errors.notes = "Notes must be 200 characters or fewer.";
  }

  return errors;
}

// Convert validated form strings into the shape we store.
export function toBook(v) {
  return {
    title: v.title.trim(),
    author: v.author.trim(),
    pages: Number(v.pages),
    status: v.status,
    rating: v.status === "finished" ? Number(v.rating) : null,
    recommendedBy: v.recommendedBy.trim(),
    notes: v.notes.trim(),
  };
}
