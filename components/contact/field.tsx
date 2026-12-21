"use client";

import { useState, type ComponentProps, type ReactNode } from "react";

import { inputClass, textareaClass } from "./field-styles";

type Props = { label: string; name: string; hint?: string; error?: string[]; optional?: boolean; className?: string };

/**
 * 제출 후 받은 오류를, 그 칸을 고치기 시작하면 감춘다. 다시 제출해 새 오류가 오면 다시 보인다.
 * 클라이언트 컴포넌트(폼) 안에서만 쓴다.
 */
export function useLiveError(error?: string[]) {
  const [shown, setShown] = useState(error);
  const [seen, setSeen] = useState(error);
  if (error !== seen) {
    setSeen(error);
    setShown(error);
  }
  return [shown, () => setShown(undefined)] as const;
}

/** 이름표, 도움말, 오류를 입력칸과 연결한다. */
export function Field({
  label, name, hint, error, optional, className = "", children,
}: Props & { children: (a11y: { id: string; name: string; "aria-invalid"?: true; "aria-describedby"?: string; "aria-required"?: true }) => ReactNode }) {
  const id = `field-${name}`;
  const [shownError, clearError] = useLiveError(error);
  error = shownError;
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[15px] font-semibold">
        {label}
        {!optional && <span aria-hidden="true" className="ml-0.5 text-[#d32f2f]">*</span>}
      </label>
      <div onInput={clearError} onChange={clearError}>
        {children({ id, name, "aria-invalid": error ? true : undefined, "aria-describedby": described, "aria-required": optional ? undefined : true })}
      </div>
      {hint && <p id={`${id}-hint`} className="mt-2 text-sm text-muted">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-2 text-sm font-medium text-[#c62828]">{error[0]}</p>}
    </div>
  );
}

export function TextField({ label, name, hint, error, optional, className, ...input }: Props & Omit<ComponentProps<"input">, keyof Props>) {
  return (
    <Field {...{ label, name, hint, error, optional, className }}>
      {(a11y) => <input type="text" {...input} {...a11y} className={inputClass} />}
    </Field>
  );
}

/** 기본 화살표 대신 남색 꺾쇠를 쓰는 선택칸(시공실적 연도 선택과 같은 모양). */
export function Select({ className = "", children, ...select }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select {...select} className={`${inputClass} cursor-pointer appearance-none pr-11 transition-colors hover:border-navy focus:border-navy ${className}`}>
        {children}
      </select>
      <svg viewBox="0 0 16 16" aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 fill-none stroke-current stroke-[1.75] text-navy [stroke-linecap:round] [stroke-linejoin:round]"><path d="m4 6 4 4 4-4" /></svg>
    </div>
  );
}

export function TextArea({ label, name, hint, error, optional, className, ...input }: Props & Omit<ComponentProps<"textarea">, keyof Props>) {
  return (
    <Field {...{ label, name, hint, error, optional, className }}>
      {(a11y) => <textarea {...input} {...a11y} className={textareaClass} />}
    </Field>
  );
}

export function FormError({ children }: { children?: ReactNode }) {
  if (!children) return null;
  return (
    <p role="alert" tabIndex={-1} className="border-l-4 border-[#c62828] bg-[#fdf1f1] px-5 py-4 text-[15px] leading-relaxed text-[#8e1c1c]">
      {children}
    </p>
  );
}
