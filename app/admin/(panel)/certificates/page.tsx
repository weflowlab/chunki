import Image from "next/image";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui";
import { listCertificatePage } from "@/components/admin/data";
import { DeleteButton, MoveButtons } from "@/components/admin/row-actions";
import { AdminHeading, Badge, editClass, Empty, Loaded, Loading, rowClass } from "@/components/admin/ui";
import { deleteCertificate, deleteLicense, moveCertificate, moveLicense } from "@/lib/actions/admin";

export default function AdminCertificatesPage() {
  return (
    <>
      <AdminHeading title="면허·인증" />
      <Suspense fallback={<Loading />}><Content /></Suspense>
    </>
  );
}

function SectionHead({ title, description, add }: { title: string; description: ReactNode; add: { label: string; href: string } }) {
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>
      <ButtonLink href={add.href} className="min-w-32">{add.label}</ButtonLink>
    </div>
  );
}

async function Content() {
  return (
    <Loaded result={await listCertificatePage()}>
      {({ licenses, groups }) => (
        <div className="space-y-14">
          <section>
            <SectionHead title="공사업 면허" description="홈페이지 면허·인증 페이지 맨 위 표에 이 순서대로 표시됩니다." add={{ label: "면허 추가", href: "/admin/certificates/licenses/new" }} />
            {licenses.length === 0 ? <Empty>등록된 면허가 없습니다.</Empty> : (
              <ul className="border border-line bg-white">
                {licenses.map((l, i) => (
                  <li key={l.id} className={rowClass}>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold">{l.name}</h3>
                      <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">
                        {!l.published && <Badge>비공개</Badge>}
                        <span>{[l.number, l.registeredOn, l.issuer].filter(Boolean).join(" · ") || "등록번호·등록일 없음"}</span>
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <MoveButtons action={moveLicense} id={l.id} name={l.name} first={i === 0} last={i === licenses.length - 1} />
                      <div className="ml-auto flex gap-2">
                        <Link href={`/admin/certificates/licenses/${l.id}`} className={editClass} aria-label={`${l.name} 수정`}>수정</Link>
                        <DeleteButton action={deleteLicense} id={l.id} name={l.name} />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <SectionHead title="인증·특허·시험 자료" description={<>분류별로 묶여 표시됩니다.<br className="sm:hidden" /> 화살표로 분류 안의 순서를 바꿀 수 있습니다.</>} add={{ label: "자료 추가", href: "/admin/certificates/docs/new" }} />
            {groups.length === 0 ? <Empty>등록된 자료가 없습니다.</Empty> : (
              <div className="space-y-8">
                {groups.map((group) => (
                  <div key={group.title}>
                    <h3 className="mb-2 text-[15px] font-bold text-navy">{group.title} <span className="font-normal text-muted">{group.docs.length}건</span></h3>
                    <ul className="border border-line bg-white">
                      {group.docs.map((d, i) => (
                        <li key={d.id} className={rowClass}>
                          <div className="flex min-w-0 flex-1 items-center gap-4">
                            <span className="w-14 shrink-0 border border-line bg-white p-0.5">
                              <Image src={d.image} alt="" width={d.width} height={d.height} unoptimized className="h-auto w-full" />
                            </span>
                            <div className="min-w-0">
                              <h4 className="font-bold">{d.title}</h4>
                              <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted">
                                {!d.published && <Badge>비공개</Badge>}
                                <span>{[d.subject, d.period].filter(Boolean).join(" · ")}</span>
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <MoveButtons action={moveCertificate} id={d.id} name={d.title} first={i === 0} last={i === group.docs.length - 1} />
                            <div className="ml-auto flex gap-2">
                              <Link href={`/admin/certificates/docs/${d.id}`} className={editClass} aria-label={`${d.title} 수정`}>수정</Link>
                              <DeleteButton action={deleteCertificate} id={d.id} name={d.title} />
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </Loaded>
  );
}
