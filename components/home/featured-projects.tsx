import Image from "next/image";
import type { PublicProject } from "@/lib/data";

/** 대표로 보여줄 실적과 사용할 사진 순서. 삭제된 실적은 사진이 있는 최신 실적으로 채운다. */
const PICKS = [
  { id: 485, photo: 1 },
  { id: 416, photo: 1 },
  { id: 484, photo: 0 },
  { id: 470, photo: 0 },
];

function pickProjects(projects: PublicProject[]) {
  const used = new Set(PICKS.map((p) => p.id));
  const spare = projects.filter((p) => p.images.length > 0 && !used.has(p.id));
  return PICKS.flatMap(({ id, photo }) => {
    const found = projects.find((p) => p.id === id && p.images.length > 0);
    const project = found ?? spare.shift();
    return project ? [{ project, src: (found && project.images[photo]) || project.images[0] }] : [];
  });
}

export function FeaturedProjects({ projects }: { projects: PublicProject[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-10 md:grid-cols-12 md:gap-y-14">
      {pickProjects(projects).map(({ project, src }, i) => {
        const wide = i % 4 === 0 || i % 4 === 3;
        const meta = [project.client, project.year && `${project.year}년`].filter(Boolean).join(" · ");
        return (
          <li key={project.id} className={wide ? "md:col-span-7" : "md:col-span-5"}>
            <div className="relative aspect-4/3 overflow-hidden bg-mist md:aspect-auto md:h-[320px] lg:h-[440px]">
              <Image src={src} alt={`${project.title} 현장`} fill sizes={wide ? "(min-width: 1360px) 750px, (min-width: 768px) 58vw, 100vw" : "(min-width: 1360px) 530px, (min-width: 768px) 42vw, 100vw"} className="object-cover" />
            </div>
            <h3 className="mt-4 text-lg leading-snug font-bold md:text-xl">{project.title}</h3>
            {meta && <p className="mt-1.5 text-[15px] text-muted">{meta}</p>}
          </li>
        );
      })}
    </ul>
  );
}
