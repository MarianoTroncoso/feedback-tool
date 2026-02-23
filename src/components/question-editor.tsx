"use client";

import type { Question } from "@/lib/types";
import { MAX_QUESTIONS } from "@/lib/constants";
import QuestionItem from "./question-item";

interface QuestionEditorProps {
  questions: Question[];
  onChange: (questions: Question[]) => void;
}

let nextId = 100;

export default function QuestionEditor({
  questions,
  onChange,
}: QuestionEditorProps) {
  function handleChange(id: string, updates: Partial<Question>) {
    onChange(
      questions.map((q) => (q.id === id ? { ...q, ...updates } : q))
    );
  }

  function handleRemove(id: string) {
    onChange(questions.filter((q) => q.id !== id));
  }

  function handleAdd() {
    if (questions.length >= MAX_QUESTIONS) return;
    onChange([
      ...questions,
      {
        id: String(nextId++),
        type: "open-ended",
        text: "",
      },
    ]);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-gray-700">
          Questions ({questions.length}/{MAX_QUESTIONS})
        </label>
      </div>
      {questions.map((q, i) => (
        <QuestionItem
          key={q.id}
          question={q}
          index={i}
          onChange={handleChange}
          onRemove={handleRemove}
          canRemove={questions.length > 1}
        />
      ))}
      {questions.length < MAX_QUESTIONS && (
        <button
          type="button"
          onClick={handleAdd}
          className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-colors"
        >
          + Add Question
        </button>
      )}
    </div>
  );
}
