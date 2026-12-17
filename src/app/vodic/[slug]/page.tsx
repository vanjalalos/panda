import GuideMain from "@/components/guide/GuideMain";
import Wrapper from "@/layout/DefaultWrapper";
import guides_data from "@/data/guides-data";
import { notFound } from "next/navigation";

interface PageProps {
  params: {
    slug: string;
  };
}

const GuidePage = ({ params }: PageProps) => {
  const guide = guides_data.find((g) => g.slug === params.slug);

  if (!guide) {
    notFound();
  }

  return (
    <>
      <Wrapper>
        <main>
          <GuideMain guide={guide} />
        </main>
      </Wrapper>
    </>
  );
};

export default GuidePage;

export async function generateStaticParams() {
  return guides_data.map((guide) => ({
    slug: guide.slug,
  }));
}
