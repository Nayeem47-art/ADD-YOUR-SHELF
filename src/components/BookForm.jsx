import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Field from "@/components/Field";
import { STATUS_OPTIONS, emptyForm, toBook, validate } from "@/lib/book";

const selectClass =
  "h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive";

export default function BookForm({ onAdd }) {
  // Every input's value lives in this one state object (controlled inputs).
  const [values, setValues] = useState(emptyForm);
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [added, setAdded] = useState(null); // success state

  // Errors are DERIVED from values on each render, not stored in state,
  // so they can never go out of sync with what is typed.
  const errors = validate(values);
  const showError = (name) => (touched[name] || attempted ? errors[name] : undefined);

  const inputProps = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    "aria-invalid": Boolean(showError(name)),
    "aria-describedby": showError(name) ? `${name}-error` : undefined,
  });

  // One handler for all fields, keyed by the input's `name`.
  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value })); // new object, no mutation
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setAttempted(true); // reveals every field's error at once

    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      e.currentTarget.elements[firstInvalid]?.focus();
      return; // submission blocked while errors exist
    }

    const book = onAdd(toBook(values));
    setAdded(book);
    setValues(emptyForm);
    setTouched({});
    setAttempted(false);
  }

  // Effect with cleanup: auto-hide the success message, and cancel the timer
  // if the component unmounts or a new success replaces it.
  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(null), 6000);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <>
      {added && (
        <div
          role="status"
          className="mb-6 rounded-lg border border-primary/40 bg-primary/10 p-4 text-sm text-foreground"
        >
          <p className="font-medium">Saved “{added.title}” to your shelf.</p>
          <Link to="/" className="underline">
            View shelf
          </Link>
        </div>
      )}

      {/* noValidate turns off the browser's popups so our own messages show */}
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Field id="title" label="Title" error={showError("title")}>
          <Input {...inputProps("title")} placeholder="e.g. Dune" />
        </Field>

        <Field id="author" label="Author" error={showError("author")}>
          <Input {...inputProps("author")} placeholder="e.g. Frank Herbert" />
        </Field>

        <Field id="pages" label="Pages" error={showError("pages")}>
          <Input {...inputProps("pages")} type="number" min="1" max="5000" />
        </Field>

        <Field id="status" label="Status">
          <select {...inputProps("status")} className={selectClass}>
            {STATUS_OPTIONS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </Field>

        {values.status === "finished" && (
          <Field id="rating" label="Rating" error={showError("rating")}>
            <select {...inputProps("rating")} className={selectClass}>
              <option value="">Select a rating</option>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={String(n)}>
                  {n} / 5
                </option>
              ))}
            </select>
          </Field>
        )}

        <Field
          id="recommendedBy"
          label="Recommended by (email, optional)"
          error={showError("recommendedBy")}
        >
          <Input {...inputProps("recommendedBy")} type="email" placeholder="friend@example.com" />
        </Field>

        <Field
          id="notes"
          label="Notes (optional)"
          error={showError("notes")}
          hint={`${values.notes.length}/200`}
        >
          <Textarea {...inputProps("notes")} rows={3} />
        </Field>

        <Button type="submit">Add to shelf</Button>
      </form>
    </>
  );
}
