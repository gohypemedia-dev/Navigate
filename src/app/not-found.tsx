import { ArrowLink } from "@/components/ui-kit"

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] items-center bg-ink text-paper">
      <div className="container-x">
        <p className="eyebrow mb-8 text-paper/50">Error 404</p>
        <h1 className="display fs-d1">
          Off the <span className="serif-accent">map.</span>
        </h1>
        <p className="mt-8 max-w-md text-lg text-paper/70">The page you were looking for has moved or no longer exists.</p>
        <div className="mt-12">
          <ArrowLink href="/" variant="light">Back to home</ArrowLink>
        </div>
      </div>
    </section>
  )
}
