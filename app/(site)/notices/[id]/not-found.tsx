import { ButtonLink, Container, PageHero } from "@/components/ui";

export default function NoticeNotFound() {
  return (
    <>
      <PageHero title="공지를 찾을 수 없습니다" image="/images/site/support-balls.webp" />
      <Container className="py-16 md:py-24">
        <p className="text-lg">삭제되었거나 주소가 잘못된 공지입니다.</p>
        <ButtonLink href="/notices" variant="outline" className="mt-8">공지사항 목록</ButtonLink>
      </Container>
    </>
  );
}
