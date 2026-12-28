"use client";

import { useRef, useTransition } from "react";
import { buttonClass } from "@/components/ui";
import { setInquiryStatus } from "@/lib/actions/admin";
import type { FormState } from "@/lib/validation";
import { useNotify } from "./notify";

const small = "inline-flex min-h-11 items-center justify-center border px-4 text-sm font-semibold disabled:opacity-50";

function useRowAction() {
  const notify = useNotify();
  const [pending, start] = useTransition();
  const run = (action: () => Promise<FormState>) =>
    start(async () => {
      try {
        notify(await action());
      } catch {
        notify({ ok: false, message: "처리하지 못했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요." });
      }
    });
  return { pending, run };
}

export function DeleteButton({ action, id, name }: { action: (id: number) => Promise<FormState>; id: number; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { pending, run } = useRowAction();
  return (
    <>
      <button type="button" disabled={pending} onClick={() => dialog.current?.showModal()} aria-label={`${name} 삭제`} className={`${small} border-[#c62828] bg-white text-[#b02222] hover:bg-[#fdf1f1]`}>
        {pending ? "삭제 중" : "삭제"}
      </button>
      <dialog ref={dialog} aria-labelledby={`delete-${id}`} className="m-auto w-[min(440px,calc(100vw-40px))] bg-white p-7 text-ink backdrop:bg-navy-deep/60">
        <h2 id={`delete-${id}`} className="text-xl font-bold">삭제할까요?</h2>
        <p className="mt-3 font-semibold">{name}</p>
        <p className="mt-2 text-[15px] text-muted">삭제하면 되돌릴 수 없습니다.</p>
        <div className="mt-7 grid grid-cols-2 gap-3">
          <button type="button" autoFocus onClick={() => dialog.current?.close()} className={buttonClass("outline", "px-3")}>취소</button>
          <button
            type="button"
            onClick={() => {
              dialog.current?.close();
              run(() => action(id));
            }}
            className="min-h-12 bg-[#b02222] px-3 text-[15px] font-semibold text-white hover:bg-[#8e1c1c]"
          >
            삭제
          </button>
        </div>
      </dialog>
    </>
  );
}

export function StatusButton({ id, status }: { id: number; status: "new" | "done" }) {
  const { pending, run } = useRowAction();
  const next = status === "new" ? "done" : "new";
  return (
    <button type="button" disabled={pending} onClick={() => run(() => setInquiryStatus(id, next))} className={`${small} ${next === "done" ? "border-navy bg-navy text-white hover:bg-navy-deep" : "border-[#8a91a6] bg-white hover:bg-mist"}`}>
      {pending ? "바꾸는 중" : next === "done" ? "처리 완료로 표시" : "새 문의로 되돌리기"}
    </button>
  );
}

/** 목록에서 바로 위·아래 항목과 순서를 맞바꾼다. */
export function MoveButtons({ action, id, name, first, last }: { action: (id: number, step: -1 | 1) => Promise<FormState>; id: number; name: string; first: boolean; last: boolean }) {
  const { pending, run } = useRowAction();
  // 공통 버튼(small)의 px-4가 px-0을 이겨 화살표가 눌리므로 따로 둔다.
  const move = "inline-flex min-h-11 w-11 items-center justify-center border border-[#8a91a6] bg-white hover:bg-mist disabled:opacity-30";
  const arrow = "size-[18px] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]";
  return (
    <div className="flex">
      <button type="button" disabled={pending || first} onClick={() => run(() => action(id, -1))} aria-label={`${name} 위로`} className={move}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className={arrow}><path d="m5 15.5 7-7 7 7" /></svg>
      </button>
      <button type="button" disabled={pending || last} onClick={() => run(() => action(id, 1))} aria-label={`${name} 아래로`} className={`${move} -ml-px`}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className={arrow}><path d="m5 8.5 7 7 7-7" /></svg>
      </button>
    </div>
  );
}
