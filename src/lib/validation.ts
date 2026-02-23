import { z } from "zod";
import { MAX_QUESTIONS, MIN_QUESTIONS, MAX_QUESTION_TEXT_LENGTH } from "./constants";

export const compactQuestionSchema = z.object({
  t: z.enum(["r", "o"]),
  x: z.string().min(1).max(MAX_QUESTION_TEXT_LENGTH),
});

export const sendCodeSchema = z.object({
  email: z.string().email().max(254),
  name: z.string().min(1).max(100).trim(),
  questions: z
    .array(compactQuestionSchema)
    .min(MIN_QUESTIONS)
    .max(MAX_QUESTIONS),
});

export const verifyCodeSchema = z.object({
  session: z.string().length(32),
  code: z.string().length(6).regex(/^\d{6}$/),
});

export const feedbackAnswerSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("rating"),
    questionIndex: z.number().int().min(0),
    value: z.number().int().min(1).max(5),
  }),
  z.object({
    type: z.literal("open-ended"),
    questionIndex: z.number().int().min(0),
    value: z.string().min(1).max(2000),
  }),
]);

export const submitFeedbackSchema = z.object({
  encodedData: z.string().min(1).max(5000),
  firstName: z.string().min(1).max(100).trim(),
  lastName: z.string().min(1).max(100).trim(),
  answers: z.array(feedbackAnswerSchema).min(MIN_QUESTIONS).max(MAX_QUESTIONS),
});
