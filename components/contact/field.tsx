import type { ComponentProps, ReactNode } from "react";

const control =
  "block w-full border border-[#8a91a6] bg-white px-4 text-base text-ink placeholder:text-[#6b7186] aria-invalid:border-[#c62828]";
export const inputClass = `${control} h-13`;
export const textareaClass = `${control} py-3 leading-relaxed`;

type Props = { label: string; name: string; hint?: string; error?: string[]; optional?: boolean; className?: string };

/** 이름표, 도움말, 오류를 입력칸과 연결한다. */
export function Field({
  label, name, hint, error, optional, className = "", children,
}: Props & { children: (a11y: { id: string; name: string; "aria-invalid"?: true; "aria-describedby"?: string; "aria-required"?: true }) => ReactNode }) {
  const id = `field-${name}`;
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[15px] font-semibold">
        {label}{optional && <span className="font-normal text-muted"> (선택)</span>}
      </label>
      {children({ id, name, "aria-invalid": error ? true : undefined, "aria-describedby": described, "aria-required": optional ? undefined : true })}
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
