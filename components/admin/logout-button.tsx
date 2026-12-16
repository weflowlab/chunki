"use client";

import { useTransition } from "react";
import { logout } from "@/lib/actions/session";
import { useNotify } from "./notify";

export function LogoutButton() {
  const [pending, start] = useTransition();
  const notify = useNotify();
  return (
    <button
      type="button"
      disabled={pending}
      className="min-h-11 px-3 text-sm font-semibold hover:underline"
      onClick={() =>
        start(async () => {
          try {
            await logout();
            // 화면에 남아 있는 문의 정보까지 지우도록 새로 불러온다.
            window.location.replace("/admin/login");
          } catch {
            notify({ ok: false, message: "로그아웃하지 못했습니다. 다시 시도해 주세요." });
          }
        })
      }
    >
      로그아웃
    </button>
  );
}
