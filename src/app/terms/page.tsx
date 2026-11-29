import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InfoPage } from "@/features/content/components/InfoPage";
import { getInfoPage } from "@/features/content/content.service";

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Terms of Service · Bochke" };
}

export default async function TermsPage() {
  const page = await getInfoPage("terms");
  if (!page) notFound();
  return <InfoPage page={page} />;
}
