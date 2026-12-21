"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui";
import { submitInquiry } from "@/lib/actions/inquiry";
import { SITE } from "@/lib/site";
import { INQUIRY_CATEGORIES } from "@/lib/validation";
import { Field, FormError, Select, TextArea, TextField, useLiveError } from "./field";
import { useFormAction } from "./use-form-action";

export function ContactForm({ category, message }: { category: string; message: string }) {
  const [sent, setSent] = useState(false);
  const { state, pending, formProps } = useFormAction(submitInquiry, {
    failMessage: `문의를 접수하지 못했습니다. 번거로우시겠지만 ${SITE.tel}로 전화해 주세요.`,
    onSuccess: () => setSent(true),
  });
  const [consentError, clearConsentError] = useLiveError(state.errors?.consent);
  if (sent) return <Sent onReset={() => setSent(false)} />;
  const errors = state.errors ?? {};

  return (
    <form {...formProps} className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <TextField label="이름" name="name" autoComplete="name" maxLength={50} error={errors.name} />
        <TextField label="연락처" name="phone" type="tel" autoComplete="tel" maxLength={20} placeholder="010-0000-0000" error={errors.phone} />
      </div>
      <Field label="문의 분야" name="category" error={errors.category}>
        {(a11y) => (
          <Select {...a11y} defaultValue={category}>
            <option value="" disabled>선택해 주세요</option>
            {INQUIRY_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </Select>
        )}
      </Field>
      <TextArea
        label="문의 내용" name="message" rows={8} maxLength={3000} optional defaultValue={message} error={errors.message}
        hint="시공 문의는 현장 위치, 면적이나 코트 수, 희망 시기를 함께 적어 주시면 상담이 빨라집니다."
      />

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>이 칸은 비워 두세요<input type="text" name="contact_url" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="border-t border-line pt-6">
        <dl className="grid grid-cols-[5.5rem_1fr] gap-y-1 text-sm leading-relaxed text-muted">
          <dt>수집 항목</dt><dd>이름, 연락처, 문의 분야, 문의 내용</dd>
          <dt>이용 목적</dt><dd>문의 확인, 상담, 답변 연락</dd>
          <dt>보유 기간</dt><dd>문의 처리 완료 후 1년</dd>
        </dl>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 leading-none">
          <label className="flex min-h-11 items-center gap-3 font-semibold">
            <input type="checkbox" name="consent" aria-required aria-invalid={consentError ? true : undefined} aria-describedby={consentError && "consent-error"} onChange={clearConsentError} className="size-5 shrink-0 accent-navy" />
            <span>개인정보 수집·이용에 동의합니다<span aria-hidden="true" className="ml-0.5 text-[#d32f2f]">*</span></span>
          </label>
          <Link href="/privacy" target="_blank" className="relative -top-px inline-flex min-h-11 items-center text-sm font-semibold text-court underline underline-offset-4">
            개인정보처리방침<span className="sr-only"> (새 창)</span>
          </Link>
        </div>
        {consentError && <p id="consent-error" className="text-sm font-medium text-[#c62828]">{consentError[0]}</p>}
      </div>

      <FormError>{!pending && !state.ok && state.message}</FormError>
      <button type="submit" disabled={pending} className={buttonClass("primary", "w-full sm:w-auto sm:min-w-52")}>
        {pending ? "보내는 중" : "문의 보내기"}
      </button>
    </form>
  );
}

function Sent({ onReset }: { onReset: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  return (
    <div className="border-t-2 border-navy py-10">
      <h3 ref={heading} tabIndex={-1} className="text-2xl font-bold outline-none">문의가 접수되었습니다</h3>
      <p className="mt-3 leading-relaxed text-muted">내용을 확인한 뒤 남겨주신 연락처로 연락드리겠습니다.</p>
      <button type="button" onClick={onReset} className={buttonClass("outline", "mt-8")}>다른 문의 남기기</button>
    </div>
  );
}
