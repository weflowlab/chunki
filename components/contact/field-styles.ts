/** 입력칸 스타일. 서버 화면(관리자 검색칸 등)에서도 쓰므로 클라이언트 파일과 분리했다. */
const control =
  "block w-full border border-[#8a91a6] bg-white px-4 text-base text-ink placeholder:text-[#6b7186] aria-invalid:border-[#c62828]";
export const inputClass = `${control} h-13`;
export const textareaClass = `${control} py-3 leading-relaxed`;
