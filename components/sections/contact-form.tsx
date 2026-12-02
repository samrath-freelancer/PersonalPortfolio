"use client"

import { useCallback, useState } from "react"
import { z } from "zod"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Subject is too short"),
  message: z.string().min(10, "Message is too short"),
})

type FormData = {
  name: string
  email: string
  subject: string
  message: string
  honeypot: string
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "pending" | "ok" | "error">(
    "idle",
  )
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  })
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const [serverError, setServerError] = useState("")

  const handleChange = useCallback(
    (key: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({ ...prev, [key]: e.target.value }))
      if (errors[key]) {
        setErrors((prev) => {
          const next = { ...prev }
          delete next[key]
          return next
        })
      }
    },
    [errors],
  )

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErrors({})
    setServerError("")

    const parsed = contactSchema.safeParse({
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
    })

    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors as Record<string, string[]>)
      setStatus("error")
      return
    }

    // Honeypot: if filled, likely a bot — fail silently
    if (formData.honeypot) {
      setStatus("error")
      setServerError("Something went wrong. Please try again.")
      return
    }

    setStatus("pending")
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || data.message || "Message could not be sent.")
      }
      setStatus("ok")
      setFormData({ name: "", email: "", subject: "", message: "", honeypot: "" })
    } catch (err) {
      setStatus("error")
      setServerError(err instanceof Error ? err.message : "Message could not be sent.")
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field — hidden from users */}
      <input
        type="text"
        name="honeypot"
        value={formData.honeypot}
        onChange={handleChange("honeypot")}
        tabIndex={-1}
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: "1px",
          height: "1px",
        }}
      />

      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange("name")}
          required
          error={!!errors.name}
          className={errors.name ? "border-red-500/60 focus:ring-red-500/60" : undefined}
        />
        {errors.name && <p className="mono text-xs text-red-400/90">{errors.name[0]}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange("email")}
          required
          error={!!errors.email}
          className={errors.email ? "border-red-500/60 focus:ring-red-500/60" : undefined}
        />
        {errors.email && <p className="mono text-xs text-red-400/90">{errors.email[0]}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="subject">Subject</Label>
        <Input
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange("subject")}
          required
          error={!!errors.subject}
          className={errors.subject ? "border-red-500/60 focus:ring-red-500/60" : undefined}
        />
        {errors.subject && <p className="mono text-xs text-red-400/90">{errors.subject[0]}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange("message")}
          required
          rows={6}
          error={!!errors.message}
          className={errors.message ? "border-red-500/60 focus:ring-red-500/60" : undefined}
        />
        {errors.message && <p className="mono text-xs text-red-400/90">{errors.message[0]}</p>}
      </div>

      {serverError && <p className="mono text-xs text-red-400/90">{serverError}</p>}

      <Button variant="primary" type="submit" disabled={status === "pending"} className="w-full sm:w-auto">
        {status === "pending" ? "Sending…" : "Send message"}
      </Button>

      {status === "ok" && (
        <div className="p-4 rounded-10 border border-[var(--green)]/30 bg-[var(--green)]/10 text-[var(--green)] text-sm mono">
          Thanks — your message was sent. I'll get back to you soon.
        </div>
      )}
    </form>
  )
}
