"use client";

import { createContext, use, useEffect, useState, type ReactNode } from "react";
import type { FormState } from "@/lib/validation";

type Message = Pick<FormState, "ok" | "message">;
const NotifyContext = createContext<(message: Message) => void>(() => {});
export const useNotify = () => use(NotifyContext);

/** 저장·삭제 결과를 화면 아래에 알린다. 화면을 옮겨도 유지된다. */
export function NotifyProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<Message | null>(null);
  useEffect(() => {
    if (!message?.ok) return;
    const timer = setTimeout(() => setMessage(null), 6000);
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <NotifyContext value={setMessage}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center p-4">
        {message && (
          <div className={`pointer-events-auto flex w-full max-w-xl items-center gap-4 py-2 pr-2 pl-5 text-white ${message.ok ? "bg-navy-deep" : "bg-[#a32020]"}`}>
            <p className="flex-1 py-2 text-[15px] leading-snug">{message.message}</p>
            <button type="button" onClick={() => setMessage(null)} className="min-h-11 shrink-0 px-3 text-sm font-semibold">닫기</button>
          </div>
        )}
      </div>
    </NotifyContext>
  );
}
