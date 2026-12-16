"use client";

import { FormError, TextField } from "@/components/contact/field";
import { useFormAction } from "@/components/contact/use-form-action";
import { buttonClass } from "@/components/ui";
import { login } from "@/lib/actions/session";

export function LoginForm() {
  const { state, pending, formProps } = useFormAction(login, {
    failMessage: "로그인하지 못했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.",
    onSuccess: () => window.location.replace("/admin"),
  });
  const busy = pending || state.ok;
  return (
    <form {...formProps} className="space-y-6">
      <TextField label="비밀번호" name="password" type="password" autoComplete="current-password" maxLength={200} autoFocus />
      <FormError>{!busy && state.message}</FormError>
      <button type="submit" disabled={busy} className={buttonClass("primary", "w-full")}>{busy ? "확인 중" : "로그인"}</button>
    </form>
  );
}
