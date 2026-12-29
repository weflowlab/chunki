import { getSocialLinks } from "@/lib/data";
import { Footer } from "./footer";

/** 관리자 화면(SNS 링크)에 저장한 주소로 푸터를 그린다. 클라이언트 컴포넌트(오류 화면)에서는 Footer를 바로 쓴다. */
export async function SiteFooter() {
  return <Footer social={await getSocialLinks()} />;
}
