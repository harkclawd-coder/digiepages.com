import { VALUE_POINTS } from "@/lib/site";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { CtaBand } from "@/components/cta-band";

export const metadata = pageMetadata({
  title: "About",
  description:
    "DigiePages helps lead-driven local service businesses in Canada get found, chosen, and trusted.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <PageHeader
        title="Marketing experience. Modern stack."
        intro="We started in local marketing and kept building for the businesses that depend on being found nearby."
        crumbs={[{ name: "About", href: "/about" }]}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 md:px-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed text-muted">
          <p>
            DigiePages builds and runs the digital infrastructure local
            businesses need to be found, chosen, and trusted: local SEO,
            Google Business Profile optimization, and ad products that drive
            real leads.
          </p>
          <p>
            We work with lead-driven local service businesses in Canada, such as
            home services, roofers, law firms, and immigration consultants. Our
            approach is simple: measure what matters and keep improving.
          </p>
        </div>
        <dl className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line">
          {VALUE_POINTS.map((s) => (
            <div key={s.title} className="bg-surface p-6">
              <dt className="text-lg font-semibold tracking-tight">{s.title}</dt>
              <dd className="mt-1 text-base leading-relaxed text-muted md:text-[15px]">{s.body}</dd>
            </div>
          ))}
        </dl>
      </section>
      <CtaBand title="Start with a free audit." />
    </>
  );
}
