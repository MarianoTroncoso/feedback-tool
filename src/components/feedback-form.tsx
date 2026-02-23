"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { QuestionnairePayload } from "@/lib/types";
import RatingInput from "./rating-input";

interface FeedbackFormProps {
  payload: QuestionnairePayload;
  encodedData: string;
}

export default function FeedbackForm({
  payload,
  encodedData,
}: FeedbackFormProps) {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [answers, setAnswers] = useState<(number | string | null)[]>(
    payload.q.map(() => null)
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function updateAnswer(index: number, value: number | string) {
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  }

  const allAnswered =
    firstName.trim() &&
    lastName.trim() &&
    answers.every((a) => a !== null && a !== "");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!allAnswered) return;

    setSubmitting(true);
    setError("");

    const formattedAnswers = payload.q.map((q, i) => ({
      type: q.t === "r" ? ("rating" as const) : ("open-ended" as const),
      questionIndex: i,
      value: answers[i]!,
    }));

    try {
      const res = await fetch("/api/submit-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          encodedData,
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          answers: formattedAnswers,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong");
      }

      router.push("/thank-you");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="firstName"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            First name
          </label>
          <input
            id="firstName"
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
            maxLength={100}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label
            htmlFor="lastName"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Last name
          </label>
          <input
            id="lastName"
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
            maxLength={100}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <hr className="border-gray-200" />

      {payload.q.map((q, i) => (
        <div key={i} className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            {i + 1}. {q.x}
          </label>
          {q.t === "r" ? (
            <RatingInput
              id={`q-${i}`}
              value={answers[i] as number | null}
              onChange={(v) => updateAnswer(i, v)}
            />
          ) : (
            <textarea
              value={(answers[i] as string) ?? ""}
              onChange={(e) => updateAnswer(i, e.target.value)}
              rows={3}
              maxLength={2000}
              placeholder="Write your answer..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
            />
          )}
        </div>
      ))}

      {error && (
        <p className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={!allAnswered || submitting}
        className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {submitting ? "Submitting..." : "Submit Feedback"}
      </button>
    </form>
  );
}
