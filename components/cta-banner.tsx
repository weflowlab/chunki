import { ButtonLink, buttonClass } from "@/components/ui";
import { SITE } from "@/lib/site";

/**
 * 남색→파랑 그라데이션 문의 배너. [전화하기] [문의하기] 버튼을 같은 크기로 나란히 둔다.
 * shortLabel: 문의 버튼 글자가 길면 모바일에서 대신 보여줄 짧은 글자.
 */
export function CtaBanner({
  title,
  description,
  href = "/contact",
  label = "문의하기",
  shortLabel,
  className = "",
}: {
  title: string;
  description: string;
  href?: string;
  label?: string;
  shortLabel?: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-col justify-between gap-8 border-l-4 border-court-light bg-linear-to-r from-navy to-court px-6 py-10 text-white md:flex-row md:items-center md:px-12 md:py-14 ${className}`}>
      <div>
        <h2 className="text-2xl leading-tight font-bold tracking-tight md:text-[32px]">{title}</h2>
        <p className="mt-3 leading-relaxed text-white/85 md:text-lg">{description}</p>
      </div>
      <div className="grid shrink-0 grid-cols-2 gap-3 sm:w-fit">
        <a href={`tel:${SITE.tel}`} aria-label={`전화하기 ${SITE.tel}`} className={buttonClass("ghost")}>전화하기</a>
        <ButtonLink href={href} variant="white">
          {shortLabel ? (
            <>
              <span className="sm:hidden">{shortLabel}</span>
              <span className="hidden sm:inline">{label}</span>
            </>
          ) : (
            label
          )}
        </ButtonLink>
      </div>
    </div>
  );
}
