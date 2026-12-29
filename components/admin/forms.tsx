"use client";

import { useState } from "react";
import { Field, Select, TextArea, TextField } from "@/components/contact/field";
import { saveCertificate, saveDownload, saveLicense, saveNotice, saveProject, saveSocialLinks } from "@/lib/actions/admin";
import type { Certificate, Download, License, Notice, Project } from "@/lib/db/schema";
import { SOCIAL_LINKS, type SocialLinks } from "@/lib/social";
import { caretAfterDigits, formatPeriod, maskPeriod } from "@/lib/period";
import { PROJECT_CATEGORIES } from "@/lib/validation";
import { AdminForm, CheckField } from "./admin-form";
import { CertificateImageField } from "./certificate-image-field";
import { FileField } from "./file-field";
import { PhotoField } from "./photo-field";

export function NoticeForm({ notice }: { notice?: Pick<Notice, "id" | "title" | "body" | "pinned" | "published"> }) {
  return (
    <AdminForm action={saveNotice} id={notice?.id} listHref="/admin/notices">
      {(errors) => (
        <>
          <TextField label="제목" name="title" maxLength={100} defaultValue={notice?.title} error={errors.title} />
          <TextArea label="내용" name="body" rows={14} maxLength={20_000} defaultValue={notice?.body} error={errors.body} hint="줄을 바꾸면 홈페이지에도 그대로 표시됩니다." />
          <div className="grid gap-5 sm:grid-cols-2">
            <CheckField name="published" label="홈페이지에 공개" hint="끄면 관리자 화면에서만 보입니다." defaultChecked={notice?.published ?? true} />
            <CheckField name="pinned" label="목록 맨 위에 고정" hint="중요한 공지에 사용하세요." defaultChecked={notice?.pinned ?? false} />
          </div>
        </>
      )}
    </AdminForm>
  );
}

export function ProjectForm({ project, canUpload }: { project?: Omit<Project, "createdAt">; canUpload: boolean }) {
  const [uploading, setUploading] = useState(false);
  const current = project?.category;
  const categories: string[] = [...PROJECT_CATEGORIES];
  if (current && !categories.includes(current)) categories.push(current);
  return (
    <AdminForm action={saveProject} id={project?.id} listHref="/admin/projects" busy={uploading}>
      {(errors) => (
        <>
          <TextField label="공사명" name="title" maxLength={150} defaultValue={project?.title} error={errors.title} />
          <div className="grid gap-7 sm:grid-cols-2">
            <TextField label="발주처" name="client" maxLength={100} optional defaultValue={project?.client} error={errors.client} />
            <Field label="분야" name="category" error={errors.category}>
              {(a11y) => (
                <Select {...a11y} defaultValue={current ?? PROJECT_CATEGORIES[0]}>
                  {categories.map((c) => <option key={c}>{c}</option>)}
                </Select>
              )}
            </Field>
            <TextField label="연도" name="year" inputMode="numeric" maxLength={4} placeholder="2024" optional defaultValue={project?.year ?? ""} error={errors.year} hint="홈페이지에서 최근 연도부터 표시됩니다." />
            <TextField
              label="공사기간" name="period" maxLength={23} inputMode="numeric" placeholder="2024.03.01 ~ 2024.04.30" optional
              defaultValue={project?.period && formatPeriod(project.period)} error={errors.period}
              onInput={(e) => {
                const input = e.currentTarget;
                const before = input.value.slice(0, input.selectionStart ?? input.value.length).replace(/\D/g, "").length;
                input.value = maskPeriod(input.value);
                const caret = caretAfterDigits(input.value, before);
                input.setSelectionRange(caret, caret);
              }}
            />
          </div>
          <PhotoField initial={project?.images ?? []} canUpload={canUpload} error={errors.images} onUploading={setUploading} />
        </>
      )}
    </AdminForm>
  );
}

export function DownloadForm({ item, canUpload }: { item?: Omit<Download, "createdAt">; canUpload: boolean }) {
  const [uploading, setUploading] = useState(false);
  return (
    <AdminForm action={saveDownload} id={item?.id} listHref="/admin/downloads" busy={uploading}>
      {(errors) => (
        <>
          <TextField label="제목" name="title" maxLength={100} defaultValue={item?.title} error={errors.title} />
          <TextArea label="설명" name="description" rows={3} maxLength={300} optional defaultValue={item?.description} error={errors.description} hint="자료실 목록에서 제목 아래에 표시됩니다." />
          <FileField initial={item && { url: item.url, fileName: item.fileName, size: item.size }} canUpload={canUpload} error={errors.url ?? errors.fileName ?? errors.size} onUploading={setUploading} />
          <div className="grid gap-7 sm:grid-cols-2">
            <TextField label="쪽수" name="pages" inputMode="numeric" maxLength={4} optional defaultValue={item?.pages ?? ""} error={errors.pages} hint="입력하면 파일 크기 옆에 표시됩니다." />
          </div>
          <CheckField name="published" label="홈페이지에 공개" hint="끄면 관리자 화면에서만 보입니다." defaultChecked={item?.published ?? true} />
        </>
      )}
    </AdminForm>
  );
}

export function SocialForm({ links }: { links: SocialLinks }) {
  return (
    <AdminForm action={saveSocialLinks} listHref="/admin/social">
      {(errors) => (
        <>
          {SOCIAL_LINKS.map(({ key, label }) => (
            <TextField
              key={key} label={`${label} 주소`} name={key} type="url" inputMode="url" maxLength={500} optional
              placeholder="https://" defaultValue={links[key]} error={errors[key]}
              hint="비워 두면 홈페이지 하단에서 아이콘이 보이지 않습니다."
            />
          ))}
        </>
      )}
    </AdminForm>
  );
}

export function LicenseForm({ item }: { item?: Omit<License, "createdAt" | "sortOrder"> }) {
  return (
    <AdminForm action={saveLicense} id={item?.id} listHref="/admin/certificates">
      {(errors) => (
        <>
          <TextField label="업종" name="name" maxLength={50} placeholder="도장·습식·방수·석공사업" defaultValue={item?.name} error={errors.name} />
          <div className="grid gap-7 sm:grid-cols-2">
            <TextField label="등록번호" name="number" maxLength={50} placeholder="서초-98-05-05" optional defaultValue={item?.number} error={errors.number} />
            <TextField label="등록일" name="registeredOn" maxLength={30} placeholder="1998.02.06" optional defaultValue={item?.registeredOn} error={errors.registeredOn} />
            <TextField label="발급기관" name="issuer" maxLength={50} placeholder="경기도 광명시장" optional defaultValue={item?.issuer} error={errors.issuer} />
          </div>
          <CheckField name="published" label="홈페이지에 공개" hint="끄면 관리자 화면에서만 보입니다." defaultChecked={item?.published ?? true} />
        </>
      )}
    </AdminForm>
  );
}

export function CertificateForm({ item, groups, canUpload }: { item?: Omit<Certificate, "createdAt" | "sortOrder">; groups: string[]; canUpload: boolean }) {
  const [uploading, setUploading] = useState(false);
  return (
    <AdminForm action={saveCertificate} id={item?.id} listHref="/admin/certificates" busy={uploading}>
      {(errors) => (
        <>
          <div className="grid gap-7 sm:grid-cols-2">
            <TextField
              label="분류" name="groupName" maxLength={30} list="certificate-groups" placeholder="테니스 코트" defaultValue={item?.groupName} error={errors.groupName}
              hint="같은 분류끼리 묶여 표시됩니다. 새 이름을 적으면 새 분류가 생깁니다."
            />
            <TextField label="제목" name="title" maxLength={100} placeholder="코트 표면 등급 인증서" defaultValue={item?.title} error={errors.title} />
          </div>
          <datalist id="certificate-groups">{groups.map((g) => <option key={g} value={g} />)}</datalist>
          <TextField label="대상" name="subject" maxLength={200} placeholder="DecoTurf, 카테고리 2(중간 속도)" optional defaultValue={item?.subject} error={errors.subject} hint="인증·시험을 받은 제품이나 내용" />
          <div className="grid gap-7 sm:grid-cols-2">
            <TextField label="명의" name="holder" maxLength={100} placeholder="천기산업개발 주식회사" optional defaultValue={item?.holder} error={errors.holder} hint="제조사 명의면 '(제조사)'를 붙여 주세요." />
            <TextField label="발급" name="issuer" maxLength={100} placeholder="국제테니스연맹(ITF)" optional defaultValue={item?.issuer} error={errors.issuer} />
            <TextField label="번호" name="number" maxLength={100} placeholder="제2025-TS-001호" optional defaultValue={item?.number} error={errors.number} />
            <TextField label="일자·유효기간" name="period" maxLength={100} placeholder="2025.02.27 ~ 2027.02.26" optional defaultValue={item?.period} error={errors.period} />
          </div>
          <CertificateImageField initial={item && { image: item.image, width: item.width, height: item.height }} canUpload={canUpload} error={errors.image ?? errors.width ?? errors.height} onUploading={setUploading} />
          <CheckField name="published" label="홈페이지에 공개" hint="끄면 관리자 화면에서만 보입니다. 유효기간이 지난 자료는 꺼 두세요." defaultChecked={item?.published ?? true} />
        </>
      )}
    </AdminForm>
  );
}
