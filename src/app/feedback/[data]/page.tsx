import { decodePayload } from "@/lib/codec";
import FeedbackForm from "@/components/feedback-form";

interface FeedbackPageProps {
  params: Promise<{ data: string }>;
}

export default async function FeedbackPage({ params }: FeedbackPageProps) {
  const { data } = await params;

  // Decode on the server so pako isn't shipped to the client bundle
  let payload;
  try {
    payload = decodePayload(decodeURIComponent(data));
  } catch {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Invalid link
          </h1>
          <p className="text-gray-600">
            This questionnaire link appears to be corrupted or incomplete. Please
            ask the person who shared it to send it again.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Feedback for {payload.n}
          </h1>
          <p className="mt-2 text-gray-600">
            Please take a moment to share your honest feedback.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <FeedbackForm payload={payload} encodedData={data} />
        </div>
      </div>
    </main>
  );
}
