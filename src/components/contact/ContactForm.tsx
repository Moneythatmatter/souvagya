"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

const TOPICS = [
  "Hospitality Advisory & Leadership",
  "Speaking & Industry Events",
  "Media & Interviews",
  "Partnerships & Collaboration",
  "General Inquiry",
] as const;

const fieldClass =
  "w-full rounded-[2px] border border-[#c5c3be] bg-white px-4 py-2.5 text-[15px] text-[#1c1a17] outline-none transition-colors placeholder:text-[#8c8983] focus:border-[#b34c18]";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form
      id="contact-form"
      onSubmit={handleSubmit}
      className="flex h-full flex-col rounded-[2px] border border-[#ebeae6] bg-white p-7 sm:p-10 lg:px-11 lg:py-10"
    >
      <h2
        data-gsap-reveal
        className="font-['Times_New_Roman',Times,serif] text-[30px] leading-[1.12] font-semibold tracking-[-0.015em] text-[#1c1a17] sm:text-[35px]"
      >
        Start a conversation
      </h2>

      <div className="mt-6 flex flex-1 flex-col gap-5">
        <label className="block">
          <span
            className="mb-1.5 block font-['Times_New_Roman',Times,serif] text-[15.5px] font-semibold text-[#1c1a17]"
          >
            Your name
          </span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Enter your name"
            className={fieldClass}
            onChange={() => submitted && setSubmitted(false)}
            required
          />
        </label>

        <label className="block">
          <span
            className="mb-1.5 block font-['Times_New_Roman',Times,serif] text-[15.5px] font-semibold text-[#1c1a17]"
          >
            Email address
          </span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Enter your email"
            className={fieldClass}
            onChange={() => submitted && setSubmitted(false)}
            required
          />
        </label>

        <label className="block">
          <span
            className="mb-1.5 block font-['Times_New_Roman',Times,serif] text-[15.5px] font-semibold text-[#1c1a17]"
          >
            I&apos;m reaching out about
          </span>
          <div className="relative">
            <select
              name="topic"
              defaultValue=""
              className={`${fieldClass} cursor-pointer appearance-none pr-10 invalid:text-[#8c8983]`}
              onChange={() => submitted && setSubmitted(false)}
              required
            >
              <option value="" disabled>
                Select a topic
              </option>
              {TOPICS.map((topic) => (
                <option key={topic} value={topic} className="text-[#1c1a17]">
                  {topic}
                </option>
              ))}
            </select>
            <ChevronDown
              size={18}
              strokeWidth={1.6}
              className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[#45423e]"
              aria-hidden="true"
            />
          </div>
        </label>

        <label className="flex flex-1 flex-col">
          <span
            className="mb-1.5 block font-['Times_New_Roman',Times,serif] text-[15.5px] font-semibold text-[#1c1a17]"
          >
            Message
          </span>
          <textarea
            name="message"
            rows={6}
            placeholder="Write a message"
            className={`${fieldClass} min-h-[152px] flex-1 resize-y`}
            onChange={() => submitted && setSubmitted(false)}
            required
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] bg-[#222220] px-6 py-3.5 font-['Times_New_Roman',Times,serif] text-[16.5px] font-medium text-white transition-colors hover:bg-[#141312]"
      >
        <span>{submitted ? "Message received" : "Send message"}</span>
        {!submitted ? (
          <span aria-hidden="true" className="text-[14px]">
            ↗
          </span>
        ) : null}
      </button>
    </form>
  );
}
