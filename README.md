# Navigate Food Malls — Corporate Website

Premium corporate website for **Navigate Food Malls**, a Restaurant-as-a-Service platform.

**Stack:** Next.js 16 (App Router), Tailwind CSS v4, shadcn/ui, GSAP + ScrollTrigger, Lenis smooth scroll, Framer Motion.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Pages

| Route        | Page                                                    |
| ------------ | ------------------------------------------------------- |
| `/`          | Home                                                    |
| `/about`     | About Us: story, vision & mission, business model, why Navigate |
| `/solutions` | Our Solutions: the four service lines                   |
| `/network`   | Our Network: filterable existing & upcoming projects, brands |
| `/insights`  | Market / Industry Insights                              |
| `/partner`   | Partner With Us: separate brand / landlord / investor enquiry forms |

## Editing content

**All copy, figures, images and projects live in [`src/content/site.ts`](src/content/site.ts).**
Search that file for `TODO(client)` to find placeholders that still need real details:

- Project names, locations and photos (`projects`)
- Partner brand names and logos (`partnerBrands`). While it's empty, the site shows restaurant formats instead.
- Contact email, phone, address, social links
- Key highlight figures

Photos live in `public/images/`. They are royalty-free Unsplash placeholders; replace them with Navigate's own photography (keep the same file name, or update the path in `site.ts`).

## Environment variables

| Variable                      | Purpose                                             |
| ----------------------------- | --------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`        | Canonical URL for SEO, sitemap and Open Graph       |
| `NEXT_PUBLIC_GA_ID`           | Google Analytics 4 ID. GA loads only when set        |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number, digits with country code           |

## Enquiries

Forms post to `src/app/api/enquiry/route.ts`, which validates each submission (with a spam honeypot) and logs it.
To get enquiries by email or in a CRM, connect a provider such as Resend, SendGrid or SMTP at the `TODO` in that file.

## Motion system

- `components/providers/smooth-scroll.tsx`: Lenis, driven by the GSAP ticker and synced with ScrollTrigger
- `components/providers/page-transition.tsx`: curtain page transitions and the intro preloader (`TransitionLink` triggers them)
- `components/motion/scroll.tsx`: parallax images, scroll-scrubbed text, counters, velocity marquee
- `components/motion/reveal.tsx`: Framer Motion text and element reveals
- Home "How it works" section: GSAP pinned horizontal scroll (desktop)

All motion respects `prefers-reduced-motion`.
