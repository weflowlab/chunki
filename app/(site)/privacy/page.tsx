import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Container, PageHero } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "천기산업개발 홈페이지 문의 접수 과정에서 수집하는 개인정보의 항목, 목적, 보유기간과 이용자의 권리를 안내합니다.",
  alternates: { canonical: "/privacy" },
};

const mail = <a href={`mailto:${SITE.email}`} className="font-semibold text-court underline underline-offset-4">{SITE.email}</a>;
const tel = <a href={`tel:${SITE.tel}`} className="font-semibold text-court underline underline-offset-4">{SITE.tel}</a>;

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="개인정보처리방침" image="/images/site/net.webp" />
      <Container className="py-16 md:py-24">
        <div className="max-w-3xl space-y-12 text-[17px] leading-[1.8]">
          <p>{SITE.legalName}(이하 “회사”)는 개인정보 보호법에 따라 홈페이지 이용자의 개인정보를 보호하고, 관련 문의를 신속하게 처리하기 위해 다음과 같이 개인정보처리방침을 공개합니다.</p>

          <Article title="1. 수집하는 항목과 목적">
            <p>회사는 홈페이지의 문의하기를 통해서만 아래 정보를 수집하며, 문의 내용 확인과 상담, 답변 연락에 사용합니다. 다른 목적으로 사용하지 않습니다.</p>
            <Table rows={[["필수", "이름, 연락처, 문의 분야, 문의 내용"], ["선택", "이메일"]]} />
            <p>선택 항목은 입력하지 않아도 문의할 수 있습니다. 문의 내용에 주민등록번호 같은 민감한 정보는 적지 말아 주세요.</p>
            <p>짧은 시간에 요청이 지나치게 반복되는 것을 막기 위해 접속 IP 주소를 해시값으로 바꾸어 일시 저장합니다. IP 주소 원문은 이 용도로 저장하지 않으며, 24시간이 지난 기록은 이후 요청을 처리할 때 삭제합니다.</p>
          </Article>

          <Article title="2. 보유기간과 파기">
            <p>문의 정보는 문의 처리를 완료한 날부터 1년 동안 보관한 뒤 파기합니다. 다른 법령에 따라 보존해야 하는 경우에는 그 기간 동안 보관합니다.</p>
            <p>전자 파일은 복구할 수 없는 방법으로 삭제하고, 종이 문서는 분쇄하거나 소각합니다.</p>
          </Article>

          <Article title="3. 제3자 제공">
            <p>회사는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 이용자가 동의했거나 법령에 특별한 규정이 있는 경우는 예외로 합니다.</p>
          </Article>

          <Article title="4. 처리 위탁">
            <p>회사는 홈페이지 운영을 위해 다음 업체에 개인정보 처리 업무를 위탁합니다.</p>
            <Table rows={[["Vercel Inc.", "홈페이지 호스팅"], ["Neon", "문의 정보 데이터베이스 운영"]]} />
          </Article>

          <Article title="5. 이용자의 권리">
            <p>이용자는 언제든지 자신의 개인정보 열람, 정정, 삭제, 처리 정지를 요구하거나 동의를 철회할 수 있습니다. 아래 보호책임자에게 전화나 이메일로 요청하시면 본인 여부를 확인한 뒤 지체 없이 조치합니다. 법정대리인이나 위임을 받은 대리인을 통해서도 요청할 수 있습니다.</p>
            <p>개인정보 수집에 동의하지 않을 수 있으며, 이 경우 홈페이지 문의 접수가 제한됩니다. 전화 문의는 그대로 이용할 수 있습니다.</p>
          </Article>

          <Article title="6. 안전성 확보 조치">
            <ul className="list-disc space-y-1 pl-5">
              <li>문의 정보는 로그인한 관리자만 볼 수 있도록 접근을 제한합니다.</li>
              <li>홈페이지와 이용자 사이의 통신을 암호화합니다.</li>
              <li>로그인과 문의 접수의 반복 요청을 제한합니다.</li>
            </ul>
          </Article>

          <Article title="7. 개인정보 보호책임자">
            <Table rows={[["책임자", `대표 ${SITE.ceo}`], ["전화", tel], ["이메일", mail]]} />
          </Article>

          <Article title="8. 권익침해 구제 방법">
            <p>개인정보 침해에 대한 신고나 상담이 필요하면 아래 기관에 문의할 수 있습니다.</p>
            <Table rows={[["개인정보침해 신고센터", "국번 없이 118"], ["개인정보 분쟁조정위원회", "1833-6972"], ["경찰청", "국번 없이 182"]]} />
          </Article>

          <Article title="9. 방침의 변경">
            <p>내용이 바뀌면 시행 전에 홈페이지를 통해 알립니다.</p>
          </Article>
        </div>
      </Container>
    </>
  );
}

function Article({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-bold md:text-2xl">{title}</h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function Table({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="border-t border-ink">
      {rows.map(([label, value]) => (
        <div key={label} className="grid gap-x-6 border-b border-line py-3 sm:grid-cols-[200px_1fr]">
          <dt className="font-semibold">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
