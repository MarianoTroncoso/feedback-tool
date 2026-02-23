"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import CopyButton from "@/components/copy-button";

function SuccessContent() {
  const searchParams = useSearchParams();
  const link = searchParams.get("link") ?? "";
  const email = searchParams.get("email") ?? "";

  if (!link) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            No link found
          </h1>
          <p className="text-gray-600 mb-4">
            Please start from the beginning.
          </p>
          <a href="/" className="text-blue-600 hover:underline">
            Go back
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 12.75l6 6 9-13.5"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">
            Your link is ready!
          </h1>
          <p className="mt-2 text-gray-600">
            Share this link with your teammates to collect feedback.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-700 break-all font-mono">{link}</p>
          </div>

          <div className="flex justify-center">
            <CopyButton text={link} />
          </div>

          {email && (
            <p className="text-sm text-gray-500 text-center">
              We also emailed this link to <strong>{email}</strong>
            </p>
          )}
        </div>

        <div className="mt-6 text-center">
          <a href="/" className="text-sm text-blue-600 hover:underline">
            Create another questionnaire
          </a>
        </div>
      </div>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-gray-50 flex items-center justify-center">
          <p className="text-gray-500">Loading...</p>
        </main>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
