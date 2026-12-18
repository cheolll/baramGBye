# Spec Hub

Google 계정으로 로그인하고, 사용자별 스펙을 등록·조회하는 공개형 스펙 공유 서비스입니다.

- **Frontend:** React + Vite
- **Frontend hosting:** Vercel
- **Backend:** Google Apps Script (GAS)
- **Data storage:** Google Sheets
- **Authentication:** Google Identity Services (GIS)

> 이 프로젝트는 별도의 Node.js 서버를 운영하지 않는 구성을 목표로 합니다. React 정적 파일은 Vercel에 배포하고, 데이터 처리와 Google Sheets 접근은 Google Apps Script가 담당합니다.

---

## 1. 주요 기능

### 로그인 및 회원 관리
- Google 계정으로 로그인
- 최초 로그인 사용자는 프로필 및 스펙 등록 화면으로 이동
- 기존 사용자는 공개 스펙 목록으로 이동
- 사용자 식별은 이메일 문자열만 신뢰하지 않고, 서버 측에서 검증된 Google ID 토큰의 `sub` 값을 기준으로 처리

### 스펙 관리
- 신규 스펙 등록
- 본인이 등록한 스펙 수정 및 삭제
- 전체 사용자의 공개 스펙 목록 조회
- 카테고리, 제목, 설명을 기준으로 스펙 표시 및 검색

### 공개 범위
- 기본 정책은 **전체 공개(Public)** 입니다.
- 공개 목록에는 사용자가 공개에 동의한 표시 이름, 프로필 이미지, 스펙 정보만 노출합니다.
- 이메일 주소, Google ID 토큰, 내부 식별 정보, 인증 관련 값은 공개 API 응답에 포함하지 않습니다.
- 사용자가 공개를 원하지 않는 정보는 스펙 입력 항목으로 수집하지 않는 것을 원칙으로 합니다.

---

## 2. 시스템 구성

```text
┌────────────────────────────────────┐
│             Browser                │
│                                    │
│  React + Vite                      │
│  - Google 로그인 UI                │
│  - 회원가입 / 스펙 등록             │
│  - 공개 스펙 리스트                │
│  - 내 스펙 관리                    │
└─────────────────┬──────────────────┘
                  │ HTTPS
                  ▼
┌────────────────────────────────────┐
│       Google Apps Script            │
│                                    │
│  - Google ID 토큰 검증              │
│  - 사용자 등록 및 조회              │
│  - 스펙 등록 / 수정 / 삭제          │
│  - 공개 스펙 조회                   │
│  - 사용자 권한 확인                 │
└─────────────────┬──────────────────┘
                  │ Google Sheets API
                  ▼
┌────────────────────────────────────┐
│          Google Sheets              │
│                                    │
│  Users 시트                         │
│  Specs 시트                         │
└────────────────────────────────────┘

React 정적 파일 ── 배포 ──> Vercel
```

### 서비스별 역할

| 구성 요소 | 담당 역할 |
|---|---|
| React + Vite | 사용자 인터페이스 및 페이지 이동 |
| Vercel | React 정적 파일 호스팅 및 배포 |
| Google Identity Services | Google 로그인 및 ID 토큰 발급 |
| Google Apps Script | 백엔드 로직 및 인증·인가 처리 |
| Google Sheets | 회원 및 스펙 데이터 저장 |

**중요한 통신 설계 메모**

Vercel에서 실행되는 브라우저 앱과 `script.google.com`의 GAS 웹 앱은 서로 다른 출처(origin)입니다. 따라서 일반적인 `fetch()` 호출이 CORS 및 리다이렉트 정책에 막힐 수 있습니다.

실제 API 구현 단계에서는 브라우저에서 사용할 통신 방식을 먼저 검증해야 합니다. CORS 우회 목적으로 `mode: "no-cors"`를 사용하면 응답 본문을 읽을 수 없으므로 정상적인 API 구현으로 간주하면 안 됩니다. 인증 토큰과 쓰기 요청을 URL 쿼리 문자열에 넣는 방식도 사용하지 않습니다.

GAS를 백엔드로 유지하면서 Vercel 프론트엔드에서 안정적인 요청·응답이 필요하다면, 배포 환경에서 검증된 통신 방식(예: 별도 프록시/서버리스 함수)을 추가할지 결정해야 합니다. 별도 서버를 전혀 두지 않는 것이 필수 조건이라면 이 제약을 먼저 확인한 후 구현을 진행합니다.

---

## 3. 화면 및 사용자 흐름

```text
[로그인 페이지]
       |
       | Google 로그인 성공
       v
[ID 토큰 서버 측 검증]
       |
       v
[Users 시트에서 사용자 확인]
       |
       +-----------------------+
       |                       |
    사용자 있음              사용자 없음
       |                       |
       v                       v
[공개 스펙 목록]          [최초 프로필/스펙 등록]
       |                       |
       |                       v
       |                  [Users 저장]
       |                  [Specs 저장]
       |                       |
       +-----------+-----------+
                   |
                   v
             [공개 스펙 목록]
```

### 페이지 목록

| 경로 | 페이지 | 설명 |
|---|---|---|
| `/login` | 로그인 | Google 계정 로그인 |
| `/register` | 최초 등록 | 신규 사용자의 프로필 및 첫 스펙 등록 |
| `/specs` | 공개 스펙 목록 | 모든 공개 스펙 조회 |
| `/my-page` | 마이페이지 | 내 스펙 확인 및 관리 |

로그인 여부에 따른 페이지 보호와 사용자별 수정 권한은 프론트엔드 표시만으로 처리하지 않습니다. 모든 쓰기 요청에서 GAS가 로그인 사용자와 데이터 소유자를 검증해야 합니다.

---

## 4. Google Sheets 데이터 구조

스프레드시트에 아래 두 개의 탭을 생성합니다.

### `Users` 시트

| 컬럼 | 설명 |
|---|---|
| `userId` | Google 계정의 검증된 고유 식별자(`sub`) |
| `email` | 계정 이메일(내부 관리용, 공개 금지) |
| `name` | 공개 표시 이름 |
| `picture` | 프로필 이미지 URL |
| `createdAt` | 최초 가입 일시 |

### `Specs` 시트

| 컬럼 | 설명 |
|---|---|
| `specId` | 스펙 고유 ID |
| `userId` | 등록 사용자 ID |
| `category` | 스펙 분류 |
| `title` | 스펙 제목 |
| `description` | 상세 설명 |
| `createdAt` | 등록 일시 |
| `updatedAt` | 수정 일시 |

예시 카테고리:
- 학력
- 경력
- 프로젝트
- 자격증
- 수상
- 기술
- 기타

### 데이터 관계

한 명의 사용자는 여러 개의 스펙을 등록할 수 있습니다.

```text
Users
  └── userId: user-001
        |
        +── Specs: spec-001
        +── Specs: spec-002
        └── Specs: spec-003
```

`Users.userId`와 `Specs.userId`를 연결 키로 사용합니다.

---

## 5. 권장 프로젝트 디렉터리

```text
spec-hub/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── GoogleLoginButton.jsx
│   │   │   ├── SpecCard.jsx
│   │   │   └── SpecForm.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── SpecListPage.jsx
│   │   │   └── MyPage.jsx
│   │   ├── services/
│   │   │   ├── auth.js
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles/
│   ├── .env.example
│   └── package.json
│
├── gas/
│   ├── Code.gs
│   ├── Auth.gs
│   ├── Users.gs
│   ├── Specs.gs
│   └── appsscript.json
│
├── .gitignore
└── README.md
```

---

## 6. 사전 준비

### 6-1. Google Cloud 프로젝트

1. Google Cloud Console에서 프로젝트를 생성합니다.
2. Google Identity Services 사용을 위한 OAuth 동의 화면을 설정합니다.
3. OAuth 클라이언트 ID를 생성하고 애플리케이션 유형을 **웹 애플리케이션**으로 선택합니다.
4. 승인된 JavaScript 원본에 로컬 개발 주소와 실제 Vercel 도메인을 등록합니다.
   - `http://localhost:5173`
   - `https://<your-project>.vercel.app`
5. 배포 후 사용하는 커스텀 도메인이 있다면 해당 도메인도 등록합니다.

Google 로그인에서 발급된 ID 토큰은 반드시 백엔드에서 검증해야 합니다. 클라이언트가 전달한 이메일이나 이름을 인증된 사용자 정보로 그대로 신뢰하지 않습니다.

### 6-2. Google Sheets

1. Google Sheets에서 새 스프레드시트를 생성합니다.
2. `Users`, `Specs` 탭을 만듭니다.
3. 각 탭의 첫 번째 행에 위 데이터 구조의 컬럼명을 입력합니다.
4. 스프레드시트 ID를 기록합니다.

### 6-3. Google Apps Script

1. Google Apps Script 프로젝트를 생성합니다.
2. 위 디렉터리 구조에 맞춰 `.gs` 파일을 구성합니다.
3. 스프레드시트 ID와 OAuth 클라이언트 ID 등 설정값을 안전하게 관리합니다.
4. GAS 웹 앱으로 배포하고 실행 권한 및 접근 권한을 검토합니다.
5. 배포된 웹 앱 URL을 기록합니다.

GAS 웹 앱을 소유자 권한으로 실행하도록 설정하면 호출 사용자가 스프레드시트에 직접 접근하지 않아도 되지만, 공개 엔드포인트가 악용되지 않도록 모든 요청에서 토큰 검증과 권한 검사를 해야 합니다.

---

## 7. 로컬 개발

### 프론트엔드 생성

```bash
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm install react-router-dom
npm run dev
```

기본 개발 주소:

```text
http://localhost:5173
```

### 환경 변수

`frontend/.env.example`:

```env
VITE_GOOGLE_CLIENT_ID=your-google-oauth-client-id
VITE_GAS_WEB_APP_URL=your-deployed-gas-web-app-url
```

실제 사용할 때 `.env.example`을 복사해 `.env.local`을 만들고 값을 입력합니다.

```bash
cp .env.example .env.local
```

`VITE_` 접두사가 붙은 값은 브라우저 번들에 포함되어 사용자에게 공개됩니다. 따라서 OAuth 클라이언트 ID와 GAS URL처럼 공개되어도 되는 설정만 넣습니다. 서비스 계정 키, 비밀번호, 개인 키, 세션 서명 비밀값 등은 절대 프론트엔드 환경 변수에 넣지 않습니다.

---

## 8. API 설계

아래는 프론트엔드와 GAS 사이에 구현할 논리적 API 계약입니다. 실제 배포 전에 요청·응답 통신 방식과 CORS 동작을 검증해야 합니다.

| 기능 | 메서드 | 논리적 경로 | 인증 |
|---|---|---|---|
| Google 로그인 검증 | POST | `/auth/google` | Google ID 토큰 |
| 현재 사용자 조회 | GET | `/auth/me` | 로그인 필요 |
| 로그아웃 | POST | `/auth/logout` | 로그인 필요 |
| 공개 스펙 조회 | GET | `/specs` | 공개 |
| 내 스펙 조회 | GET | `/specs/mine` | 로그인 필요 |
| 스펙 등록 | POST | `/specs` | 로그인 필요 |
| 스펙 수정 | PUT | `/specs/:specId` | 소유자만 |
| 스펙 삭제 | DELETE | `/specs/:specId` | 소유자만 |

이 경로는 API 설계 문서이며, GAS 웹 앱의 실제 URL 경로 라우팅이 자동으로 생성된다는 뜻은 아닙니다. GAS에서는 `doGet(e)`, `doPost(e)`와 요청 action 값 등을 이용해 라우팅 로직을 구현합니다.

---

## 9. 보안 및 개인정보 원칙

- Google ID 토큰은 서버 측에서 서명, 발급자, 대상 클라이언트 ID, 만료 여부를 검증합니다.
- 사용자 식별은 검증된 토큰의 `sub`를 기준으로 합니다.
- 이메일, 이름, 프로필 사진 등은 필요한 항목만 수집합니다.
- Google Sheets 접근 권한 및 비밀 키를 프론트엔드에 포함하지 않습니다.
- 스펙 수정·삭제 시 GAS에서 실제 소유자를 재검증합니다.
- 공개 목록 응답에 이메일이나 인증 토큰을 포함하지 않습니다.
- 입력값 검증, 길이 제한, 오류 처리, 요청 빈도 제한을 적용합니다.
- 신규 사용자에게 공개 범위와 개인정보 처리 방침을 명확히 안내합니다.
- Google Sheets를 공개 공유 설정으로 열어두지 않습니다. 데이터 접근은 GAS를 통해서만 제공하는 것을 원칙으로 합니다.

> 공개 스펙 서비스이므로 사용자가 공개해도 되는 정보만 입력하도록 안내하고, 삭제 요청 및 데이터 정정 절차를 마련해야 합니다.

---

## 10. Vercel 배포

1. 프로젝트를 GitHub 저장소에 push 합니다.
2. Vercel에서 GitHub 저장소를 Import 합니다.
3. Root Directory를 `frontend`로 지정합니다.
4. Build Command를 `npm run build`로 설정합니다.
5. Output Directory를 `dist`로 설정합니다.
6. 환경 변수에 다음 값을 등록합니다.
   - `VITE_GOOGLE_CLIENT_ID`
   - `VITE_GAS_WEB_APP_URL`
7. Deploy를 실행합니다.
8. 발급된 Vercel 도메인을 Google Cloud OAuth의 승인된 JavaScript 원본에 추가합니다.
9. GAS의 배포 접근 설정 및 실제 브라우저 API 통신을 확인합니다.

React Router의 경로를 직접 열거나 새로고침할 때 404가 발생하지 않도록 Vercel SPA rewrite 설정도 추가합니다.

`frontend/vercel.json` 예시:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## 11. 개발 진행 순서

- [ ] React + Vite 프로젝트 생성
- [ ] 모던 대시보드 UI 구성
- [ ] Google OAuth 클라이언트 설정
- [ ] Google Sheets 생성 및 컬럼 정의
- [ ] GAS 사용자 인증 로직 구현
- [ ] GAS 회원 조회 및 신규 등록 구현
- [ ] GAS 스펙 CRUD 구현
- [ ] 공개 스펙 목록 화면 구현
- [ ] 내 스펙 관리 화면 구현
- [ ] Vercel과 GAS 간 요청·응답 통신 검증
- [ ] Google OAuth 승인 도메인 등록
- [ ] Vercel 배포 및 실제 로그인 테스트
- [ ] 권한 및 개인정보 보호 테스트

---

## 12. 기술 및 운영상 참고

- Google Apps Script에는 실행 시간, 동시 실행, 일일 사용량 등의 제한이 있습니다.
- Google Sheets는 관계형 데이터베이스가 아니므로 데이터가 커지면 조회 성능과 동시 수정 문제를 고려해야 합니다.
- 여러 사용자가 동시에 데이터를 수정할 수 있으므로 GAS에서 `LockService` 등을 활용해 쓰기 충돌을 줄이는 방안을 검토합니다.
- 공개 서비스로 운영하기 전에는 스팸 등록 방지, 요청 제한, 백업, 개인정보 처리 방침을 준비합니다.
- GAS 웹 앱과 Vercel 프론트엔드 간 CORS 및 리다이렉트 동작은 배포 환경에서 반드시 검증합니다.

---

## License

프로젝트 목적에 맞게 라이선스를 선택해 추가합니다.
