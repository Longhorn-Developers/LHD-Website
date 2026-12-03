import { notFound } from "next/navigation";
import SelectedWorksModal, { SelectedWorkDetails } from "../../../components/SelectedWorksModal";
import { WORKS, isWorkKey } from "../../../works";

export function generateStaticParams() {
  return Object.keys(WORKS).map((slug) => ({ slug }));
}

export default async function ProjectModal({
  params,
}: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = await params;
  if (!isWorkKey(slug)) notFound();
  return (
    <SelectedWorksModal>
      <SelectedWorkDetails work={WORKS[slug]} />
    </SelectedWorksModal>
  );
}
