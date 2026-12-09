import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/button";
import { MiniAuditBooking } from "@/components/mini-audit-booking";

export const metadata = pageMetadata({
  title: "Request received",
  description:
    "We received your free mini-audit request. Pick a time for the free 45-minute review call with our founder.",
  path: "/book-audit",
  robots: { index: false, follow: true },
});

export default function BookAuditPage() {
  return (
    <>
      <PageHeader
        title="We received your request"
        intro="Now pick a time for the free 45-minute review call with our founder."
        crumbs={[{ name: "Request received", href: "/book-audit" }]}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 pb-24 md:px-8 lg:grid-cols-2">
        <div className="min-w-0 lg:col-span-2">
          <MiniAuditBooking />
        </div>
        <div>
          <h2 className="text-lg font-semibold">What happens next</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-relaxed text-muted md:text-[15px]">
            <li>Pick a time for the review call.</li>
            <li>Our founder walks you through the results.</li>
            <li>You decide what to do next, with no obligation.</li>
          </ol>
          <div className="mt-10">
            <Button href="/" variant="ghost" arrow>
              Back to the homepage
            </Button>
          </div>
        </div>
        <aside className="text-base leading-relaxed md:text-[15px]">
          <h2 className="text-lg font-semibold">Prefer to talk now?</h2>
          <p className="mt-3 text-muted">Call or email and we will pick it up from here.</p>
          <h2 className="mt-10 text-lg font-semibold">Phone</h2>
          <p className="mt-3">
            <a className="inline-flex min-h-11 items-center text-accent-text underline underline-offset-4" href={`tel:${SITE.phoneTel}`}>
              {SITE.phone}
            </a>
          </p>
          <h2 className="mt-10 text-lg font-semibold">Email</h2>
          <p className="mt-3">
            <a className="inline-flex min-h-11 items-center break-all text-accent-text underline underline-offset-4" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </p>
        </aside>
      </section>
    </>
  );
}
