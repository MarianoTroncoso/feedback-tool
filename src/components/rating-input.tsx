"use client";

interface RatingInputProps {
  value: number | null;
  onChange: (value: number) => void;
  id: string;
}

export default function RatingInput({ value, onChange, id }: RatingInputProps) {
  return (
    <fieldset className="flex gap-2" aria-label="Rating from 1 to 5">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          id={`${id}-${n}`}
          onClick={() => onChange(n)}
          aria-label={`${n} out of 5`}
          aria-pressed={value === n}
          className={`w-10 h-10 rounded-lg border-2 font-semibold text-sm transition-colors
            ${
              value === n
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-gray-300 bg-white text-gray-700 hover:border-blue-400"
            }`}
        >
          {n}
        </button>
      ))}
    </fieldset>
  );
}
