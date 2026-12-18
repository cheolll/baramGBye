# BaramGBYE

**바람의나라: 연 문파원 스펙 및 랭킹 관리 서비스**

BaramGBYE는 바람의나라: 연 게임의 문파원들이 자신의 캐릭터 스펙을 등록하고, 개인 및 파티 전투력 랭킹을 확인할 수 있는 웹 서비스입니다.

문파원들의 캐릭터 스펙을 한눈에 비교하고, 4인 파티의 환산타채 합계를 기준으로 파티 랭킹을 확인하는 것을 목표로 합니다.

---

## 1. 기술 스택

| 구분 | 기술 |
|---|---|
| Frontend | React, TypeScript |
| Build Tool | Vite |
| Routing | React Router |
| Server State | TanStack Query |
| Authentication | Google Identity Services (GIS) |
| Backend | Google Apps Script (GAS) |
| Database | Google Sheets |
| Hosting | GitHub Pages |
| CI/CD | GitHub Actions |

별도의 Node.js 백엔드 서버를 운영하지 않고, React 정적 파일은 GitHub Pages에 배포하며 데이터 처리와 Google Sheets 접근은 Google Apps Script가 담당합니다.

---

## 2. 주요 기능

### 2-1. 로그인

- Google 계정 로그인
- Google 계정의 고유 식별자(`sub`)를 사용자 식별에 활용
- 로그인 상태 유지
- 로그아웃

### 2-2. 캐릭터 관리

- 캐릭터 등록
- 등록한 캐릭터 스펙 조회
- 본인이 등록한 캐릭터 스펙 수정
- 서버 및 캐릭터 정보 관리

캐릭터 삭제 기능은 현재 MVP 범위에서 제외되어 있습니다.

### 2-3. 캐릭터 스펙

캐릭터별로 다음 정보를 관리합니다.

| 항목 | 설명 |
|---|---|
| 캐릭터명 | 게임 캐릭터 이름 |
| 서버 | 캐릭터가 속한 서버 |
| 피저관 | 피해 저항 관통 |
| 피저 | 피해 저항 |
| 타채 | 피저관 + 피저 |
| 대피퍼 | 대인 피해 퍼센트 |
| 대방퍼 | 대인 방어 퍼센트 |
| 환산타채 | 입력한 스펙을 기준으로 계산한 환산 전투력 |

타채와 환산타채는 서로 다른 값으로 관리하며, 화면에서도 별도로 표시합니다.

### 2-4. 개인 랭킹

- 전체 캐릭터의 환산타채 기준 랭킹
- 캐릭터별 상세 스펙 비교
- 상위 랭커 강조 표시

### 2-5. 파티 관리 및 랭킹

- 파티 생성
- 파티원 가입
- 파티별 소속 캐릭터 조회
- 파티원 환산타채 합계 계산
- 파티총합 기준 내림차순 랭킹

파티는 최대 4명의 캐릭터로 구성하며, 파티장의 캐릭터를 기준으로 파티를 관리합니다.

### 2-6. 파티 상세 정보

파티 랭킹에서 상세보기 기능을 통해 다음 정보를 확인할 수 있습니다.

- 파티명
- 파티장
- 파티총합
- 파티원별 캐릭터명 및 서버
- 피저관
- 피저
- 타채
- 대피퍼
- 대방퍼
- 환산타채

파티 상세 정보는 별도의 페이지 이동 없이 모달 형태로 표시합니다.

---

## 3. 랭킹 산정 기준

### 개인 랭킹

캐릭터의 `totalCombatPower` 값을 기준으로 내림차순 정렬합니다.

화면 표시 이름은 **환산타채**입니다.

### 타채 계산

타채는 다음과 같이 계산합니다.

```text
타채 = 피저관 + 피저
```

### 파티 랭킹

파티에 소속된 모든 캐릭터의 환산타채를 합산합니다.

```text
파티총합 = 파티원 1 환산타채
         + 파티원 2 환산타채
         + 파티원 3 환산타채
         + 파티원 4 환산타채
```

파티총합이 높은 순서대로 랭킹을 표시합니다.

---

## 4. 시스템 구성

```text
┌────────────────────────────────────┐
│             Browser                │
│                                    │
│         React + TypeScript         │
│                                    │
│  - Google 로그인                   │
│  - 캐릭터 스펙 등록 및 수정         │
│  - 개인 랭킹                       │
│  - 파티 랭킹                       │
│  - 파티 상세 모달                  │
└─────────────────┬──────────────────┘
                  │ HTTPS
                  ▼
┌────────────────────────────────────┐
│       Google Apps Script           │
│                                    │
│  - Google 로그인 처리              │
│  - 캐릭터 CRUD                     │
│  - 개인 랭킹 조회                  │
│  - 파티 생성 및 가입               │
│  - 파티 랭킹 계산                  │
│  - 파티 상세 정보 조회             │
└─────────────────┬──────────────────┘
                  │
                  ▼
┌────────────────────────────────────┐
│           Google Sheets            │
│                                    │
│  - Users                           │
│  - Characters                      │
│  - Parties                         │
└────────────────────────────────────┘

React 정적 파일
       │
       ▼
GitHub Pages

GitHub Repository
       │
       ▼
GitHub Actions
       │
       ▼
Vite Build 및 GitHub Pages 배포
```

---

## 5. 프로젝트 디렉터리

```text
BaramGBYE/
├── public/
├── src/
│   ├── api/
│   │   ├── client.ts
│   │   ├── auth.api.ts
│   │   ├── character.api.ts
│   │   └── party.api.ts
│   │
│   ├── components/
│   │   ├── common/
│   │   └── party/
│   │       └── PartyDetailModal.tsx
│   │
│   ├── constants/
│   ├── contexts/
│   ├── hooks/
│   │   └── queries/
│   ├── layouts/
│   ├── pages/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── .env
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 6. Google Sheets 데이터 구조

Google Sheets를 데이터베이스로 사용하며, 다음 시트를 관리합니다.

### Users

Google 로그인 사용자 정보를 관리합니다.

### Characters

캐릭터의 기본 정보와 전투 스펙을 관리합니다.

주요 데이터:
- characterId
- userId
- characterName
- serverName
- totalCombatPower
- damageResistancePenetration
- damageResistance
- playerDamagePercent
- playerDefensePercent
- partyId

### Parties

파티 정보를 관리합니다.

주요 데이터:
- partyId
- partyName
- leaderCharacterId

파티원의 소속 정보는 Characters 시트의 `partyId`를 통해 연결합니다.

실제 시트 컬럼 순서는 GAS 코드의 인덱스와 일치해야 합니다.

---

## 7. 로컬 개발 환경

### 프로젝트 설치

```bash
git clone <repository-url>
cd BaramGBYE
npm install
```

### 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성합니다.

```env
VITE_GOOGLE_CLIENT_ID=your-google-client-id
VITE_GAS_WEB_APP_URL=your-gas-web-app-url
```

실제 환경 변수 파일은 GitHub에 커밋하지 않습니다.

### 개발 서버 실행

```bash
npm run dev
```

기본 개발 주소:

```text
http://localhost:5173
```

### 프로덕션 빌드

```bash
npm run build
```

빌드 결과는 `dist/` 디렉터리에 생성됩니다.

---

## 8. 배포

GitHub Pages를 통해 프론트엔드를 배포합니다.

### 배포 주소

```text
https://<github-username>.github.io/BaramGBYE/
```

### Vite 설정

GitHub 저장소 이름을 기준으로 base 경로를 설정합니다.

```ts
export default defineConfig({
  base: '/BaramGBYE/',
  // 기타 Vite 설정
})
```

### GitHub Actions

`.github/workflows/deploy.yml`을 통해 자동 배포합니다.

`main` 브랜치에 코드가 push되면 다음 과정이 실행됩니다.

1. GitHub 저장소 코드 가져오기
2. Node.js 환경 설정
3. npm 의존성 설치
4. Vite 프로덕션 빌드
5. GitHub Pages 배포

### GitHub Repository Variables

다음 환경 변수를 GitHub 저장소의 Actions Variables에 등록합니다.

| 변수명 | 설명 |
|---|---|
| `VITE_GOOGLE_CLIENT_ID` | Google OAuth Client ID |
| `VITE_GAS_WEB_APP_URL` | GAS 웹 앱 URL |

GitHub 저장소의 다음 메뉴에서 설정합니다.

`Settings → Secrets and variables → Actions → Variables`

---

## 9. 인증 및 보안 관련 참고

현재 MVP에서는 Google Identity Services를 통한 로그인을 사용하고, 사용자 식별자를 브라우저의 `localStorage`에 저장하는 방식으로 로그인 상태를 유지합니다.

현재 구현 상태에서는 브라우저에 저장된 `userId`를 사용하므로 사용자가 직접 값을 변경할 수 있습니다. 따라서 사용자 식별 및 데이터 소유권 검증 측면에서 완전한 서버 측 인증 구조는 아닙니다.

향후 서비스의 공개 범위가 확대되거나 데이터 보호가 중요해질 경우 다음 항목을 보완할 수 있습니다.

- GAS에서 Google ID Token 검증
- 검증된 토큰의 `sub`를 기준으로 사용자 식별
- 요청별 사용자 권한 및 데이터 소유권 확인
- 사용자별 데이터 접근 제한

Google Client ID와 GAS URL은 프론트엔드에 포함되는 공개 설정값이며, 비밀번호나 비밀 키를 저장하지 않습니다.

---

## 10. 향후 개선 사항

- [ ] GitHub Pages 최초 배포 및 운영 확인
- [ ] 실제 배포 환경에서 Google 로그인 테스트
- [ ] 모바일 화면 최적화
- [ ] 캐릭터 스펙 비교 UX 개선
- [ ] 파티 관리 기능 개선
- [ ] 스크린샷 기반 스펙 자동 인식 검토
- [ ] GAS 인증 및 사용자 권한 검증 보완
- [ ] 운영자 전용 캐릭터 삭제 기능 검토

---

## License

개인 프로젝트 및 문파원 스펙 관리 목적으로 개발 중인 프로젝트입니다.

게임 및 관련 콘텐츠의 권리는 해당 권리자에게 있습니다.