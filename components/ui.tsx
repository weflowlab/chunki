import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1360px] px-5 md:px-10 ${className}`}>{children}</div>;
}

const buttonStyles = {
  primary: "bg-navy text-white hover:bg-navy-deep",
  court: "bg-court text-white hover:bg-court-light hover:text-navy-deep",
  white: "bg-white text-navy-deep hover:bg-mist",
  outline: "border border-navy text-navy hover:bg-navy hover:text-white",
  ghost: "border border-white/60 text-white hover:bg-white hover:text-navy-deep",
} as const;

export function buttonClass(variant: keyof typeof buttonStyles = "primary", className = "") {
  return `inline-flex min-h-12 items-center justify-center px-7 text-[15px] font-semibold transition-colors disabled:opacity-50 ${buttonStyles[variant]} ${className}`;
}

export function ButtonLink({ variant, className, ...props }: ComponentProps<typeof Link> & { variant?: keyof typeof buttonStyles; className?: string }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}

/** 하위 페이지 상단. h1은 페이지마다 여기서 한 번만 쓴다. */
/** muted: 색이 너무 강한 사진을 채도·밝기를 낮춰 차분하게 보이게 한다. */
export function PageHero({ title, description, image, imagePosition = "center", muted = false }: { title: string; description?: string; image: string; imagePosition?: string; muted?: boolean }) {
  return (
    <section className="relative flex min-h-[340px] items-end overflow-hidden bg-navy-deep text-white md:min-h-[460px]">
      <Image src={image} alt="" fill preload sizes="100vw" className={`object-cover ${muted ? "brightness-[.55] saturate-[.55]" : ""}`} style={{ objectPosition: imagePosition }} />
      <div className="absolute inset-0 bg-linear-to-t from-navy-deep/90 via-navy-deep/45 to-navy-deep/50" />
      <Container className="relative pt-32 pb-12 md:pb-16">
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-base leading-relaxed whitespace-pre-line text-white/85 md:text-lg">{description}</p>}
      </Container>
    </section>
  );
}

export function SectionTitle({ title, description, className = "" }: { title: string; description?: string; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-3xl leading-tight font-bold tracking-tight md:text-[44px]">{title}</h2>
      {description && <p className="mt-4 max-w-3xl text-base leading-relaxed whitespace-pre-line text-muted md:text-lg">{description}</p>}
    </div>
  );
}
