"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { toast } from "sonner"
import { ArrowUpRight, Loader2 } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { partner, type EnquiryType } from "@/content/site"
import { cn } from "@/lib/utils"

const fieldClass =
  "h-12 rounded-none border-0 border-b border-ink/20 bg-transparent px-0 text-base shadow-none transition-colors placeholder:text-ink/35 focus-visible:border-ink focus-visible:ring-0 md:text-base"

type Field = { name: string; label: string; type?: string; required?: boolean; placeholder?: string; options?: string[] }

const extraFields: Record<EnquiryType, Field[]> = {
  brand: [
    { name: "brand", label: "Brand name", required: true },
    { name: "format", label: "Format", options: ["Quick Service", "Casual Dining", "Café / Bakery", "Fine Dining", "Other"] },
    { name: "outlets", label: "Current number of outlets", type: "number" },
    { name: "locations", label: "Preferred locations", placeholder: "Highways, cities or regions" },
  ],
  landlord: [
    { name: "propertyLocation", label: "Property location", required: true },
    { name: "propertyType", label: "Property type", options: ["Highway land", "Commercial building", "Retail / mall space", "Other"] },
    { name: "area", label: "Approximate area (sq ft / acres)" },
  ],
  investor: [
    { name: "organisation", label: "Organisation", required: true },
    { name: "interest", label: "Area of interest", options: ["Investment", "Strategic partnership", "Joint development", "Other"] },
  ],
}

const labels: Record<EnquiryType, string> = {
  brand: "Restaurant Brand",
  landlord: "Property Owner",
  investor: "Investor / Strategic",
}

export function EnquiryForm({ initialType = "brand" }: { initialType?: EnquiryType }) {
  const [type, setType] = useState<EnquiryType>(initialType)
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setLoading(true)
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error ?? "Something went wrong")
      form.reset()
      setSent(true)
      toast.success("Thank you — our partnerships team will be in touch shortly.")
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not send your enquiry. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Tabs value={type} onValueChange={(v) => { setType(v as EnquiryType); setSent(false) }}>
        <TabsList variant="line" className="mb-10 flex h-auto! min-h-fit w-full flex-wrap items-center justify-start gap-2.5 bg-transparent p-0 sm:mb-12">
          {partner.audiences.map((a) => (
            <TabsTrigger
              key={a.key}
              value={a.key}
              className="h-11 flex-none rounded-full border border-ink/15 px-5 text-sm font-semibold text-ink/60 after:hidden data-active:border-ink data-active:bg-ink data-active:text-paper group-data-[variant=line]/tabs-list:data-active:bg-ink"
            >
              {labels[a.key]}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="border-t border-ink/15 py-16"
          >
            <p className="display fs-d3">
              Thank you. <span className="serif-accent text-brand">We&apos;ll be in touch.</span>
            </p>
            <button onClick={() => setSent(false)} className="link-underline mt-8 text-sm font-semibold">
              Send another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key={type}
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-x-8 gap-y-10 sm:grid-cols-2"
          >
            {/* honeypot */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <FormField field={{ name: "name", label: "Full name", required: true }} />
            <FormField field={{ name: "email", label: "Email", type: "email", required: true }} />
            <FormField field={{ name: "phone", label: "Phone", type: "tel", required: true }} />
            <FormField field={{ name: "city", label: "City" }} />
            {extraFields[type].map((f) => (
              <FormField key={f.name} field={f} />
            ))}

            <div className="sm:col-span-2">
              <Label htmlFor="message" className="eyebrow text-taupe">Message</Label>
              <Textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Tell us a little about your plans"
                className={cn(fieldClass, "mt-2 min-h-28 resize-none py-3")}
              />
            </div>

            <div className="flex flex-col items-start gap-5 sm:col-span-2 sm:flex-row-reverse sm:items-center sm:justify-end sm:gap-8">
              <p className="max-w-sm text-xs leading-relaxed text-taupe">
                By submitting, you agree to be contacted by Navigate Food Malls about your enquiry.
              </p>
              <button
                type="submit"
                disabled={loading}
                className="group inline-flex h-14 items-center gap-4 rounded-full bg-ink pr-2 pl-7 text-sm font-semibold text-paper transition-colors hover:bg-brand disabled:opacity-60"
              >
                {loading ? "Sending…" : "Send enquiry"}
                <span className="flex size-10 items-center justify-center rounded-full bg-paper/10">
                  {loading ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                  )}
                </span>
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

function FormField({ field }: { field: Field }) {
  const id = `f-${field.name}`
  return (
    <div>
      <Label htmlFor={id} className="eyebrow text-taupe">
        {field.label}
        {field.required && <span className="text-brand">*</span>}
      </Label>
      {field.options ? (
        <select id={id} name={field.name} defaultValue="" className={cn(fieldClass, "mt-2 w-full cursor-pointer appearance-none outline-none")}>
          <option value="" disabled>
            Select
          </option>
          {field.options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <Input
          id={id}
          name={field.name}
          type={field.type ?? "text"}
          required={field.required}
          placeholder={field.placeholder}
          className={cn(fieldClass, "mt-2")}
        />
      )}
    </div>
  )
}

/** Reads ?type=brand|landlord|investor so CTAs can open the right tab. */
export function EnquiryFormFromQuery() {
  const params = useSearchParams()
  const t = params.get("type")
  const initialType: EnquiryType = t === "landlord" || t === "investor" ? t : "brand"
  return <EnquiryForm key={initialType} initialType={initialType} />
}
