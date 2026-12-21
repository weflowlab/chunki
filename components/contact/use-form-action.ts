"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from "react";
import type { FormState } from "@/lib/validation";

/** 서버 액션을 폼에 연결한다. 실패하거나 통신이 끊겨도 입력한 내용은 화면에 그대로 남는다. */
export function useFormAction(
  action: (formData: FormData) => Promise<FormState>,
  { failMessage, onSuccess }: { failMessage: string; onSuccess?: (message: string) => void },
) {
  const form = useRef<HTMLFormElement>(null);
  const [state, dispatch, pending] = useActionState(
    async (_previous: FormState, formData: FormData): Promise<FormState> => {
      let next: FormState;
      try {
        next = await action(formData);
      } catch {
        next = { ok: false, message: failMessage };
      }
      if (next.ok) onSuccess?.(next.message);
      return next;
    },
    { ok: false, message: "" },
  );

  useEffect(() => {
    if (!state.ok && (state.message || state.errors)) {
      (form.current?.querySelector<HTMLElement>("[aria-invalid=true]") ?? form.current?.querySelector<HTMLElement>("[role=alert]"))?.focus();
    }
  }, [state]);

  // action만 쓰면 React가 제출 후 입력칸을 비우므로 직접 전송한다. action은 화면 준비 전 제출을 위한 것.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => dispatch(formData));
  };

  return { state, pending, formProps: { ref: form, action: dispatch, onSubmit, noValidate: true } };
}
