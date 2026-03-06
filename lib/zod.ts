import { z } from "zod"

import {
  ACCEPTED_IMAGE_TYPES,
  ACCEPTED_PDF_TYPES,
  DEFAULT_VOICE,
  MAX_FILE_SIZE,
  MAX_IMAGE_SIZE,
  voiceOptions,
} from "@/lib/constants"

const voiceKeys = Object.keys(voiceOptions) as [keyof typeof voiceOptions, ...(keyof typeof voiceOptions)[]]

const fileTypeMessage = (label: string, allowed: string[]) =>
  `${label} must be one of: ${allowed.join(", ")}`

const isFile = (value: unknown): value is File => {
  if (typeof File === "undefined") {
    return false
  }

  return value instanceof File
}

export const UploadSchema = z.object({
  pdfFile: z
    .custom<File>((value) => isFile(value), { message: "Please upload a PDF file." })
    .refine((file) => ACCEPTED_PDF_TYPES.includes(file.type), {
      message: fileTypeMessage("PDF", ACCEPTED_PDF_TYPES),
    })
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: "PDF must be 50MB or smaller.",
    }),
  coverFile: z
    .custom<File>((value) => isFile(value), { message: "Cover image must be a valid image file." })
    .refine((file) => ACCEPTED_IMAGE_TYPES.includes(file.type), {
      message: fileTypeMessage("Cover image", ACCEPTED_IMAGE_TYPES),
    })
    .refine((file) => file.size <= MAX_IMAGE_SIZE, {
      message: "Cover image must be 10MB or smaller.",
    })
    .optional()
    .or(z.literal(undefined)),
  title: z.string().trim().min(1, "Title is required."),
  author: z.string().trim().min(1, "Author name is required."),
  voice: z.enum(voiceKeys, {
    message: "Please choose an assistant voice.",
  }).default(DEFAULT_VOICE as keyof typeof voiceOptions),
})
