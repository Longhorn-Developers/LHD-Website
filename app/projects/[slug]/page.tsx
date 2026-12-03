import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SelectedWorkDetails } from "../../components/SelectedWorksModal";
import { WORKS, isWorkKey } from "../../works";

type Props = Readonly<{ params: Promise<{ slug: string }> }>;

export function generateStaticParams() {
  return Object.keys(WORKS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return isWorkKey(slug) ? { title: WORKS[slug].title } : {};
}

/** Full-page version, shown on direct visits and refreshes. */
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  if (!isWorkKey(slug)) notFound();
  return (
    <main className="mx-auto w-full max-w-[1260px] px-0 py-8 font-sans sm:px-4">
      <SelectedWorkDetails work={WORKS[slug]} />
    </main>
  );
}
