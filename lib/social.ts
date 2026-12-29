/** 푸터에 아이콘으로 보여 주는 SNS 계정. 주소는 관리자 화면(SNS 링크)에서 바꾸고, 비워 두면 아이콘을 숨긴다. */
export const SOCIAL_LINKS = [
  { key: "instagram", label: "인스타그램" },
  { key: "blog", label: "네이버 블로그" },
] as const;

export type SocialKey = (typeof SOCIAL_LINKS)[number]["key"];
export type SocialLinks = Record<SocialKey, string>;

/** DB가 없을 때 쓰는 주소이자 처음 넣어 둔 주소. 회사에서 계정을 만들면 관리자 화면에서 바꾼다. */
export const DEFAULT_SOCIAL_LINKS: SocialLinks = {
  instagram: "https://www.instagram.com/inhauni_tennis",
  blog: "https://section.blog.naver.com/BlogHome.naver?directoryNo=0&currentPage=1&groupId=0",
};
