"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { FormError } from "@/components/contact/field";
import { useFormAction } from "@/components/contact/use-form-action";
import { buttonClass } from "@/components/ui";
import type { FormState } from "@/lib/validation";
import { useNotify } from "./notify";

/** 관리자 입력 화면의 공통 틀. 저장에 성공하면 목록으로 돌아가고, 실패하면 입력을 유지한다. */
export function AdminForm({ action, id, listHref, busy = false, onSaved, children }: {
  action: (formData: FormData) => Promise<FormState>;
  id?: number;
  listHref: string;
  busy?: boolean;
  onSaved?: () => void;
  children: (errors: NonNullable<FormState["errors"]>) => ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const notify = useNotify();
  // 이동한 화면은 숨겨진 채 유지되므로, 저장한 뒤에는 입력칸을 새로 만들어 이전 내용이 남지 않게 한다.
  const [round, setRound] = useState(0);
  const { state, pending, formProps } = useFormAction(action, {
    failMessage: "저장하지 못했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.",
    onSuccess: (message) => {
      notify({ ok: true, message });
      setRound((n) => n + 1);
      onSaved?.();
      // 같은 화면(예: SNS 링크)에서 저장했으면 이동하지 않고 새로 받아온다. 이동하면 브라우저에 남은 이전 화면이 다시 보일 수 있다.
      if (pathname === listHref) router.refresh();
      else router.push(listHref);
    },
  });

  return (
    <form key={round} {...formProps} className="space-y-7 border border-line bg-white p-5 sm:p-8">
      {id && <input type="hidden" name="id" value={id} />}
      {children(state.errors ?? {})}
      <FormError>{!pending && !state.ok && state.message}</FormError>
      <div className="flex gap-3 border-t border-line pt-7 sm:justify-end">
        <Link href={listHref} className={buttonClass("outline", "flex-1 sm:flex-none sm:min-w-28")}>취소</Link>
        <button type="submit" disabled={pending || busy} className={buttonClass("primary", "flex-1 sm:flex-none sm:min-w-28")}>
          {pending ? "저장 중" : busy ? "파일 올리는 중" : "저장"}
        </button>
      </div>
    </form>
  );
}

export function CheckField({ name, label, hint, defaultChecked }: { name: string; label: string; hint: string; defaultChecked: boolean }) {
  return (
    <label className="flex min-h-11 items-start gap-3">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="mt-0.5 size-5 shrink-0 accent-navy" />
      <span><span className="block font-semibold">{label}</span><span className="block text-sm text-muted">{hint}</span></span>
    </label>
  );
}
