"use client";

import { useEffect } from "react";

/**
 * 주소의 #court-3 같은 값을 읽어 해당 구장으로 스크롤하고 잠시 강조한다.
 * 구장 목록은 data-court로 찾는다. 숨겨진 요소는 건너뛰고 화면에 보이는 것을 고른다.
 */
export function CourtFocus() {
  useEffect(() => {
    let clear: ReturnType<typeof setTimeout> | undefined;

    function focus() {
      const id = /^#court-(\d+)$/.exec(window.location.hash)?.[1];
      if (!id) return;
      const target = [...document.querySelectorAll<HTMLElement>(`[data-court="${id}"]`)].find((el) => el.offsetParent !== null);
      if (!target) return;
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ block: "center", behavior: smooth ? "smooth" : "auto" });
      target.setAttribute("data-highlight", "");
      clearTimeout(clear);
      clear = setTimeout(() => target.removeAttribute("data-highlight"), 2500);
    }

    // 페이지 이동 직후의 스크롤 복원이 끝난 다음에 움직인다.
    const start = setTimeout(focus, 100);
    window.addEventListener("hashchange", focus);
    return () => {
      clearTimeout(start);
      clearTimeout(clear);
      window.removeEventListener("hashchange", focus);
    };
  }, []);

  return null;
}
