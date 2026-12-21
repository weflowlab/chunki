"use client";

import { useState } from "react";
import { Field, Select, TextArea, TextField } from "@/components/contact/field";
import { saveDownload, saveNotice, saveProject } from "@/lib/actions/admin";
import type { Download, Notice, Project } from "@/lib/db/schema";
import { caretAfterDigits, formatPeriod, maskPeriod } from "@/lib/period";
import { PROJECT_CATEGORIES } from "@/lib/validation";
import { AdminForm, CheckField } from "./admin-form";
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
