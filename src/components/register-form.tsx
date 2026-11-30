"use client";

import { useState } from "react";
import { courses, site } from "@/lib/site";

const fields = {
  name: "",
  email: "",
  phone: "",
  gender: "Prefer not to say",
  course: courses[0].id,
  firstCourse: "yes",
  notes: "",
};

export function RegisterForm() {
  const [values, setValues] = useState(fields);
  const [sent, setSent] = useState(false);

  function update(key: keyof typeof fields, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const selected = courses.find((course) => course.id === values.course);
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone / WhatsApp: ${values.phone}`,
      `Lodging: ${values.gender}`,
      `Course: ${selected?.start} – ${selected?.end}`,
      `First ten-day course: ${values.firstCourse}`,
      `Notes: ${values.notes || "—"}`,
    ].join("\n");

    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent("Course registration")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-line bg-paper-3 p-6 sm:p-8">
        <p className="font-display text-2xl text-ink">Thank you. We have your request.</p>
        <p className="mt-3 max-w-xl text-ink-soft leading-7">
          Your email app should open with the details filled in. If it does not, write to{" "}
          <a className="text-sage underline decoration-sage/30 underline-offset-4" href={`mailto:${site.contact.email}`}>
            {site.contact.email}
          </a>
          . We reply within a few days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-paper-3 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm text-ink-soft">Full name</span>
          <input
            required
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-ink outline-none focus:border-sage"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-ink-soft">Email</span>
          <input
            required
            type="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-ink outline-none focus:border-sage"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-ink-soft">Phone / WhatsApp</span>
          <input
            required
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-ink outline-none focus:border-sage"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-ink-soft">Lodging</span>
          <select
            value={values.gender}
            onChange={(event) => update("gender", event.target.value)}
            className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-ink outline-none focus:border-sage"
          >
            <option>Women&apos;s wing</option>
            <option>Men&apos;s wing</option>
            <option>Prefer not to say</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-ink-soft">Course date</span>
          <select
            value={values.course}
            onChange={(event) => update("course", event.target.value)}
            className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-ink outline-none focus:border-sage"
          >
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.start} – {course.end} ({course.status})
              </option>
            ))}
          </select>
        </label>
        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-sm text-ink-soft">Is this your first ten-day course?</legend>
          <div className="flex flex-wrap gap-3">
            {[
              { value: "yes", label: "Yes" },
              { value: "no", label: "No, I have sat before" },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => update("firstCourse", option.value)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  values.firstCourse === option.value
                    ? "bg-sage text-paper-3"
                    : "bg-paper text-ink-soft"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm text-ink-soft">Health notes, language needs, or a question</span>
          <textarea
            rows={4}
            value={values.notes}
            onChange={(event) => update("notes", event.target.value)}
            className="w-full resize-y rounded-2xl border border-line bg-paper px-4 py-3 text-ink outline-none focus:border-sage"
          />
        </label>
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex rounded-full bg-sage px-6 py-3 text-sm font-medium text-paper-3 transition hover:bg-sage-deep"
      >
        Send registration
      </button>
    </form>
  );
}
