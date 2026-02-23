// ─── Question Types ─────────────────────────────────────────────

export type QuestionType = "rating" | "open-ended";

/** A single question in the questionnaire (used in the editor UI) */
export interface Question {
  id: string;
  type: QuestionType;
  text: string;
}

// ─── Questionnaire Payload (what gets encoded in the URL) ───────
// Short keys minimize JSON size before compression.

export interface QuestionnairePayload {
  /** Requester's display name */
  n: string;
  /** Requester's email (where answers get sent) */
  e: string;
  /** Array of questions in compact format */
  q: CompactQuestion[];
}

export interface CompactQuestion {
  /** "r" = rating (1-5), "o" = open-ended */
  t: "r" | "o";
  /** Question text */
  x: string;
}

// ─── Form State (client-side) ───────────────────────────────────

export interface QuestionnaireFormState {
  requesterName: string;
  requesterEmail: string;
  questions: Question[];
}

// ─── Feedback Response (what the teammate submits) ──────────────

export interface FeedbackAnswer {
  questionIndex: number;
  /** For "rating": number 1-5. For "open-ended": string. */
  value: number | string;
}

export interface FeedbackSubmission {
  encodedData: string;
  firstName: string;
  lastName: string;
  answers: FeedbackAnswer[];
}

// ─── API Request/Response Types ─────────────────────────────────

export interface SendCodeRequest {
  email: string;
  name: string;
  questions: CompactQuestion[];
}

export interface SendCodeResponse {
  session: string;
}

export interface VerifyCodeRequest {
  session: string;
  code: string;
}

export interface VerifyCodeResponse {
  link: string;
}

export interface SubmitFeedbackRequest {
  encodedData: string;
  firstName: string;
  lastName: string;
  answers: FeedbackAnswer[];
}

// ─── Verification Store (server-side, in-memory) ────────────────

export interface VerificationEntry {
  code: string;
  email: string;
  name: string;
  questions: CompactQuestion[];
  attempts: number;
  createdAt: number;
  expiresAt: number;
}
