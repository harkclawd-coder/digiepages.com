import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/button";

export const metadata = pageMetadata({
  title: "Request received",
  description:
    "We received your free mini-audit request. We will review it and go through the results with you on a short call with our founder.",
  path: "/book-audit",
  robots: { index: false, follow: true },
});

export default function BookAuditPage() {
  return (
    <>
      <PageHeader
        title="We received your request"
        intro="We will review it and go through the results with you on a short call with our founder."
        crumbs={[{ name: "Request received", href: "/book-audit" }]}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 md:px-8 lg:grid-cols-2">
        <div>
          <h2 className="text-lg font-semibold">What happens next</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-relaxed text-muted md:text-[15px]">
            <li>We review what you sent.</li>
            <li>Our founder walks you through the results on a short call.</li>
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
