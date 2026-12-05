import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/button";

export const metadata: Metadata = {
  title: "Page not found",
  description: "That page is not on the map.",
  alternates: { canonical: null },
  openGraph: {
    title: "Page not found",
    description: "That page is not on the map.",
  },
  twitter: {
    card: "summary",
    title: "Page not found",
    description: "That page is not on the map.",
  },
};

export default function NotFound() {
  return (
    <PageHeader
      title="That page is not on the map"
      intro="The link may be old or mistyped."
    >
      <Button href="/" arrow>Back to home</Button>
    </PageHeader>
  );
}
