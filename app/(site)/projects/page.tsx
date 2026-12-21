import type { Metadata } from "next";
import { ContactBand } from "@/components/products/contact-band";
import { ProjectExplorer } from "@/components/projects/project-explorer";
import { toProjectItem } from "@/components/projects/types";
import { PageHero } from "@/components/ui";
import { getProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "시공실적",
  description: "천기산업개발이 시공한 테니스장, 다목적구장, 실내체육관, 인조잔디 등 체육시설 실적을 종류와 연도, 발주처로 찾아볼 수 있습니다.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHero title="시공실적" description={`전국의 학교, 공공기관, 기업과 함께한\n체육시설 공사 ${projects.length}건입니다.`} image="/images/site/courts-aerial.webp" muted />
      <ProjectExplorer projects={projects.map(toProjectItem)} />
      <ContactBand title="비슷한 현장을 준비 중이신가요?" description="장소와 면적, 원하는 용도를 알려주시면 알맞은 바닥재와 시공 방법을 안내해 드립니다." />
    </>
  );
}
