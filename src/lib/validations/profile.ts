import { z } from "zod";

export const ACADEMIC_LEVELS = [
  "L1",
  "L2",
  "L3",
  "M1",
  "M2",
  "Autre",
] as const;

export const SPECIALTY_SUGGESTIONS = [
  "Informatique",
  "Génie Logiciel",
  "IA & Data Science",
  "Cybersécurité & Réseaux",
  "Systèmes d'Information",
] as const;

export const STUDENT_ID_REGEX = /^\d{8,14}$/;
export const STUDENT_ID_ERROR =
  "Student ID must contain digits only (8 to 14 numbers, e.g. 222038080922).";

export const studentIdSchema = z
  .string()
  .trim()
  .transform((val) => (val === "" ? null : val))
  .nullable()
  .optional()
  .refine(
    (val) => val === null || val === undefined || STUDENT_ID_REGEX.test(val),
    {
      message: STUDENT_ID_ERROR,
    }
  );

export const profileSchema = z.object({
  level: z.string().trim().min(1, "Academic level is required"),
  specialty: z.string().trim().min(2, "Specialty / Filière is required").max(100),
  studentId: studentIdSchema,
});
