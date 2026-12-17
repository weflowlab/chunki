# 천기산업개발 홈페이지

체육시설 바닥재 시공사이자 테니스장 운영사인 천기산업개발의 홈페이지입니다. Next.js(App Router), Tailwind CSS, Neon(PostgreSQL), Drizzle ORM으로 만들었고 Vercel에 배포합니다.

## 설치

Node.js 20.9 이상이 필요합니다.

```bash
npm install
cp .env.example .env.local
npm run dev
```

http://localhost:3000 에서 확인합니다. `DATABASE_URL`이 비어 있으면 시공실적과 테니스장은 `data/`의 초기 데이터로 표시되고, 문의 접수와 관리자 저장은 동작하지 않습니다.

## 환경변수

`.env.local`에 입력합니다. 비밀번호와 키가 들어 있으므로 Git에 올리지 않습니다.

| 이름 | 설명 |
| --- | --- |
| `DATABASE_URL` | Neon 연결 문자열 |
| `ADMIN_PASSWORD` | 관리자 비밀번호, 12자 이상 |
| `SESSION_SECRET` | 로그인 서명 키, 32자 이상. `openssl rand -base64 32`로 생성 |
| `CRON_SECRET` | 처리완료 후 1년이 지난 문의를 매일 자동 삭제할 때 쓰는 키. `openssl rand -hex 32`로 생성 |
| `AWS_ENDPOINT_URL_S3`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION` | 관리자 사진 저장소(Neon Object Storage) 접속 정보. Neon 콘솔 Connect → Storage → Parameters only |
| `NEON_BUCKET` | 사진 버킷 이름. 버킷은 `public_read`로 만들어야 하며 나중에 바꿀 수 없습니다 |
| `NEXT_PUBLIC_SITE_URL` | 실제 서비스 주소. 사이트맵과 검색엔진용 주소에 사용 |

## 데이터베이스 연결

1. Neon에서 프로젝트를 만들거나 Vercel 프로젝트의 Storage에서 Neon을 연결합니다.
2. 연결 문자열을 `.env.local`의 `DATABASE_URL`에 넣습니다.
3. 표를 만들고 초기 데이터를 넣습니다.

```bash
npm run db:migrate
npm run db:seed
```

`db:seed`는 시공실적을 넣으며, 이미 데이터가 있으면 건너뜁니다. 두 명령은 `.env.local`의 `DATABASE_URL`에 바로 적용되므로 실행 전에 어느 데이터베이스인지 확인하세요.

표 구조를 바꿀 때는 `lib/db/schema.ts`를 고친 뒤 `npm run db:generate`로 마이그레이션을 만들고 `npm run db:migrate`를 실행합니다.

## Vercel 배포

1. Git 저장소를 Vercel 프로젝트로 가져옵니다.
2. Storage에서 Neon을 연결합니다. `DATABASE_URL`과 `AWS_*` 네 항목이 입력됐는지 확인합니다.
3. `ADMIN_PASSWORD`, `SESSION_SECRET`, `CRON_SECRET`, `NEON_BUCKET`, `NEXT_PUBLIC_SITE_URL`을 직접 등록합니다.
4. 운영 데이터베이스에 `npm run db:migrate`와 `npm run db:seed`를 한 번 실행합니다. 배포할 때 자동으로 실행되지 않습니다.
5. 배포합니다. 환경변수를 바꾸면 다시 배포해야 적용됩니다.

## 관리자 사용법

`/admin`에 접속해 `ADMIN_PASSWORD`로 로그인합니다. 로그인은 12시간 동안 유지되고, 비밀번호를 바꾸면 기존 로그인은 모두 풀립니다.

- 문의: 접수된 내용을 확인하고 처리완료로 바꾸거나 삭제합니다.
- 공지사항: 등록, 수정, 삭제하며 상단 고정과 공개 여부를 정합니다.
- 시공실적: 공사 정보와 사진을 등록, 수정, 삭제합니다.

공지사항과 시공실적은 저장하면 홈페이지에 바로 반영됩니다. 제품과 테니스장 정보는 관리자에서 바꿀 수 없으며 `data/products.ts`, `data/courts.ts`를 수정해 다시 배포합니다.

## 명령어

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 |
| `npm run build` | 배포용 빌드 |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint` | 코드 검사 |
| `npm run typecheck` | 타입 검사 |
| `npm run db:generate` | 마이그레이션 생성 |
| `npm run db:migrate` | 마이그레이션 적용 |
| `npm run db:seed` | 초기 데이터 입력 |
