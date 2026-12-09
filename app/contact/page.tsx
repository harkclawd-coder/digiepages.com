import { AUDIT_NOTE, SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/page-header";
import { MiniAuditForm } from "@/components/mini-audit-form";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Request a free mini-audit from DigiePages, or call (604) 283-3919. A digital marketing agency in British Columbia.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Request a free mini-audit"
        intro={AUDIT_NOTE}
        crumbs={[{ name: "Contact", href: "/contact" }]}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 pb-24 md:px-8 lg:grid-cols-2">
        <div className="min-w-0 overflow-x-clip rounded-3xl border border-line bg-surface p-4 sm:p-6 md:p-10">
          <p className="mb-5 text-base leading-relaxed text-muted md:text-sm">
            Call{" "}
            <a className="font-medium text-ink underline underline-offset-4" href={`tel:${SITE.phoneTel}`}>
              {SITE.phone}
            </a>{" "}
            or email{" "}
            <a className="font-medium text-ink underline underline-offset-4" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>{" "}
            if you would rather not use the form.
          </p>
          <MiniAuditForm />
        </div>
        <aside className="text-[15px] leading-relaxed">
          <p className="text-muted">
            The form is for a free mini-audit. Call or email for anything else.
          </p>
          <h2 className="mt-10 text-lg font-semibold">Prefer email?</h2>
          <p className="mt-3">
            <a className="inline-flex min-h-11 items-center break-all text-accent-text underline underline-offset-4" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </p>
          <h2 className="mt-10 text-lg font-semibold">Prefer the phone?</h2>
          <p className="mt-3">
            <a className="inline-flex min-h-11 items-center text-accent-text underline underline-offset-4" href={`tel:${SITE.phoneTel}`}>
              {SITE.phone}
            </a>
          </p>
          <h2 className="mt-10 text-lg font-semibold">What happens next</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted">
            <li>Tell us about your business using the form.</li>
            <li>Our founder walks you through your results on a short call.</li>
            <li>You decide what to do next, with no obligation.</li>
          </ol>
        </aside>
      </section>
    </>
  );
}
