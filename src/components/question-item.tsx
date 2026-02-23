"use client";

import type { Question, QuestionType } from "@/lib/types";

interface QuestionItemProps {
  question: Question;
  index: number;
  onChange: (id: string, updates: Partial<Question>) => void;
  onRemove: (id: string) => void;
  canRemove: boolean;
}

export default function QuestionItem({
  question,
  index,
  onChange,
  onRemove,
  canRemove,
}: QuestionItemProps) {
  return (
    <div className="flex gap-3 items-start p-4 bg-gray-50 rounded-lg">
      <span className="text-sm font-medium text-gray-400 mt-2 min-w-[24px]">
        {index + 1}.
      </span>
      <div className="flex-1 space-y-2">
        <input
          type="text"
          value={question.text}
          onChange={(e) => onChange(question.id, { text: e.target.value })}
          placeholder="Enter your question..."
          maxLength={200}
          aria-label={`Question ${index + 1} text`}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={question.type}
          onChange={(e) =>
            onChange(question.id, { type: e.target.value as QuestionType })
          }
          aria-label={`Question ${index + 1} type`}
          className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="rating">Rating (1-5)</option>
          <option value="open-ended">Open-ended</option>
        </select>
      </div>
      {canRemove && (
        <button
          type="button"
          onClick={() => onRemove(question.id)}
          aria-label={`Remove question ${index + 1}`}
          className="mt-2 text-gray-400 hover:text-red-500 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
