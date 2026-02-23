import type { Question } from "./types";

export const MAX_QUESTIONS = 10;
export const MIN_QUESTIONS = 1;
export const MAX_QUESTION_TEXT_LENGTH = 200;

/** Max encoded URL length before we warn the user */
export const MAX_ENCODED_LENGTH = 1800;

/** Default questions shown when the user first opens the form */
export const DEFAULT_QUESTIONS: Question[] = [
  {
    id: "1",
    type: "rating",
    text: "How would you rate this person's communication skills?",
  },
  {
    id: "2",
    type: "rating",
    text: "How would you rate this person's technical skills?",
  },
  {
    id: "3",
    type: "rating",
    text: "How would you rate this person's collaboration?",
  },
  {
    id: "4",
    type: "open-ended",
    text: "What does this person do well?",
  },
  {
    id: "5",
    type: "open-ended",
    text: "What could this person improve?",
  },
];
