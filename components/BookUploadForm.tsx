"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Image as ImageIcon, Upload, X } from "lucide-react"
import { useRef } from "react"
import { useForm } from "react-hook-form"

import LoadingOverlay from "@/components/LoadingOverlay"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { voiceCategories, voiceOptions } from "@/lib/constants"
import { UploadSchema } from "@/lib/zod"
import { cn } from "@/lib/utils"
import { BookUploadFormValues } from "@/types"

type BookUploadFormProps = {
  onSubmit?: (values: BookUploadFormValues) => Promise<void> | void
}

type VoiceKey = keyof typeof voiceOptions

const BookUploadForm = ({ onSubmit }: BookUploadFormProps) => {
  const form = useForm<BookUploadFormValues>({
    resolver: zodResolver(UploadSchema),
    defaultValues: {
      title: "",
      author: "",
      voice: "rachel",
      pdfFile: undefined as unknown as File,
      coverFile: undefined,
    },
  })

  const pdfInputRef = useRef<HTMLInputElement>(null)
  const coverInputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = async (values: BookUploadFormValues) => {
    await onSubmit?.(values)
  }

  return (
    <>
      {form.formState.isSubmitting && <LoadingOverlay />}
      <div className="new-book-wrapper">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="pdfFile"
              render={({ field }) => {
                const selected = field.value instanceof File

                return (
                  <FormItem>
                    <FormLabel className="form-label">PDF Upload</FormLabel>
                    <FormControl>
                      <div className="space-y-2">
                        <div
                          className={cn("upload-dropzone", selected && "upload-dropzone-uploaded")}
                          role="button"
                          tabIndex={0}
                          onClick={() => pdfInputRef.current?.click()}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault()
                              pdfInputRef.current?.click()
                            }
                          }}
                        >
                          <Upload className="upload-dropzone-icon" />
                          <p className="upload-dropzone-text">Click to upload PDF</p>
                          <p className="upload-dropzone-hint">PDF file (max 50MB)</p>
                        </div>
                        <input
                          ref={(node) => {
                            field.ref(node)
                            pdfInputRef.current = node
                          }}
                          type="file"
                          accept="application/pdf"
                          className="hidden"
                          onChange={(event) => {
                            const file = event.target.files?.[0]
                            field.onChange(file)
                          }}
                        />
                        {selected && (
                          <div className="flex items-center justify-between rounded-lg bg-[#f3e4c7] px-4 py-3">
                            <p className="truncate text-sm text-[var(--text-primary)]">{field.value?.name}</p>
                            <button
                              type="button"
                              onClick={() => {
                                field.onChange(undefined)
                                if (pdfInputRef.current) {
                                  pdfInputRef.current.value = ""
                                }
                              }}
                              className="upload-dropzone-remove"
                              aria-label="Remove PDF"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )
              }}
            />

            <FormField
              control={form.control}
              name="coverFile"
              render={({ field }) => {
                const selected = field.value instanceof File

                return (
                  <FormItem>
                    <FormLabel className="form-label">Cover Image Upload</FormLabel>
                    <FormControl>
                      <div className="space-y-2">
                        <div
                          className={cn("upload-dropzone", selected && "upload-dropzone-uploaded")}
                          role="button"
                          tabIndex={0}
                          onClick={() => coverInputRef.current?.click()}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault()
                              coverInputRef.current?.click()
                            }
                          }}
                        >
                          <ImageIcon className="upload-dropzone-icon" />
                          <p className="upload-dropzone-text">Click to upload cover image</p>
                          <p className="upload-dropzone-hint">Leave empty to auto-generate from PDF</p>
                        </div>
                        <input
                          ref={(node) => {
                            field.ref(node)
                            coverInputRef.current = node
                          }}
                          type="file"
                          accept="image/jpeg,image/jpg,image/png,image/webp"
                          className="hidden"
                          onChange={(event) => {
                            const file = event.target.files?.[0]
                            field.onChange(file ?? undefined)
                          }}
                        />
                        {selected && (
                          <div className="flex items-center justify-between rounded-lg bg-[#f3e4c7] px-4 py-3">
                            <p className="truncate text-sm text-[var(--text-primary)]">{field.value?.name}</p>
                            <button
                              type="button"
                              onClick={() => {
                                field.onChange(undefined)
                                if (coverInputRef.current) {
                                  coverInputRef.current.value = ""
                                }
                              }}
                              className="upload-dropzone-remove"
                              aria-label="Remove cover image"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )
              }}
            />

            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="form-label">Title</FormLabel>
                  <FormControl>
                    <Input
                      className="form-input"
                      placeholder="ex: Rich Dad Poor Dad"
                      autoComplete="off"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="author"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="form-label">Author Name</FormLabel>
                  <FormControl>
                    <Input
                      className="form-input"
                      placeholder="ex: Robert Kiyosaki"
                      autoComplete="off"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="voice"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="form-label">Choose Assistant Voice</FormLabel>
                  <FormControl>
                    <div className="space-y-4">
                      <div className="space-y-3">
                        <p className="text-sm font-semibold text-[var(--text-secondary)]">Male Voices</p>
                        <div className="grid gap-3 sm:grid-cols-3">
                          {(voiceCategories.male as VoiceKey[]).map((voiceKey) => {
                            const voice = voiceOptions[voiceKey]
                            const selected = field.value === voiceKey

                            return (
                              <label
                                key={voiceKey}
                                className={cn(
                                  "voice-selector-option",
                                  "items-start justify-start",
                                  selected
                                    ? "voice-selector-option-selected"
                                    : "voice-selector-option-default"
                                )}
                              >
                                <input
                                  type="radio"
                                  name={field.name}
                                  value={voiceKey}
                                  checked={selected}
                                  onChange={() => field.onChange(voiceKey)}
                                  className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-warm)]"
                                />
                                <div className="space-y-1">
                                  <p className="font-serif text-base font-bold text-[var(--text-primary)]">{voice.name}</p>
                                  <p className="text-sm text-[var(--text-secondary)]">{voice.description}</p>
                                </div>
                              </label>
                            )
                          })}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <p className="text-sm font-semibold text-[var(--text-secondary)]">Female Voices</p>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {(voiceCategories.female as VoiceKey[]).map((voiceKey) => {
                            const voice = voiceOptions[voiceKey]
                            const selected = field.value === voiceKey

                            return (
                              <label
                                key={voiceKey}
                                className={cn(
                                  "voice-selector-option",
                                  "items-start justify-start",
                                  selected
                                    ? "voice-selector-option-selected"
                                    : "voice-selector-option-default"
                                )}
                              >
                                <input
                                  type="radio"
                                  name={field.name}
                                  value={voiceKey}
                                  checked={selected}
                                  onChange={() => field.onChange(voiceKey)}
                                  className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-warm)]"
                                />
                                <div className="space-y-1">
                                  <p className="font-serif text-base font-bold text-[var(--text-primary)]">{voice.name}</p>
                                  <p className="text-sm text-[var(--text-secondary)]">{voice.description}</p>
                                </div>
                              </label>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="form-btn w-full" disabled={form.formState.isSubmitting}>
              Begin Synthesis
            </Button>
          </form>
        </Form>
      </div>
    </>
  )
}

export default BookUploadForm
