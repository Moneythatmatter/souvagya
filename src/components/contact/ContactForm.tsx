"use client";

import { useState } from "react";

const inputClass =
  "w-full border border-[#d0d0d0] bg-white px-4 py-3 text-[15px] text-[#222] outline-none transition-colors placeholder:text-[#bbb] focus:border-[#cc5500]";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm bg-white p-6 shadow-[0_12px_40px_rgba(0,0,0,0.08)] sm:p-8"
    >
      <div className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[#444]">Name</span>
          <input
            type="text"
            name="name"
            autoComplete="given-name"
            placeholder="Enter your first name"
            className={inputClass}
            required
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[#444]">Surname</span>
          <input
            type="text"
            name="surname"
            autoComplete="family-name"
            placeholder="Enter your last name"
            className={inputClass}
            required
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[#444]">Email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Enter your email"
            className={inputClass}
            required
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[#444]">Message</span>
          <textarea
            name="message"
            rows={5}
            placeholder="Write a message"
            className={`${inputClass} resize-y min-h-[120px]`}
            required
          />
        </label>
      </div>
      <button
        type="submit"
        className="mt-6 w-full bg-[#2a2a2a] px-6 py-3.5 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
      >
        {submitted ? "Thank you" : "Submit"}
      </button>
    </form>
  );
}