# CargoGuard

Vision AI 기반 화물차 적재 안전 점검 서비스

## 프로젝트 소개

화물차 적재물이 제대로 고정되지 않으면 운송 중 낙하·이탈로 인한 사고로 이어질 수 있지만, 운송 전 점검은 대부분 사람의 눈에 의존합니다.
CargoGuard는 화물차 적재 상태 이미지를 Vision AI로 분석하여 적재물과 고정 장치를 탐지하고, 이미지에서 시각적으로 확인 가능한 위험 징후를 사용자에게 안내하는 것을 목표로 합니다.
이 서비스는 운송 전 안전 점검을 **보조**하는 도구이며, 분석 결과가 실제 안전을 보증하거나 사고를 완전히 예방하지는 않습니다. 최종 판단은 운전자와 점검 담당자가 내려야 합니다.

## 주요 기능 (개발 예정)

> 아래 기능은 현재 기획 단계이며 **아직 구현되지 않았습니다.**

- 화물차 적재 상태 이미지 업로드
- 적재물 및 고정 장치 객체 탐지
- 위험 징후 분석
- Bounding Box 기반 결과 시각화
- 점검 결과 안내

## 기술 스택

| 구분 | 현재 적용 | 도입 예정 / 검토 중 |
| --- | --- | --- |
| Frontend | React 19, TypeScript, Vite 8, Tailwind CSS v4, React Router, Axios, Lucide React, ESLint | - |
| Backend | Python, FastAPI, Uvicorn, Pydantic v2, pydantic-settings, pytest | 데이터베이스(PostgreSQL 검토 중, 미확정) |
| AI | - | Superb AI 기반 Vision AI (대회 시작 후 세부 연동 방식 확정 예정) |
| Collaboration | Git, GitHub (Monorepo), PR 템플릿 | 배포 환경 및 CI/CD (미확정) |

## 프로젝트 구조

```text
CargoGuard/
├── frontend/                 # React + TypeScript + Vite 웹 애플리케이션
│   ├── public/
│   ├── src/
│   │   ├── api/              # 백엔드 API 통신 (Axios 공통 클라이언트: client.ts)
│   │   ├── assets/           # 이미지 등 정적 리소스
│   │   ├── components/       # 재사용 UI 컴포넌트
│   │   ├── hooks/            # 커스텀 훅
│   │   ├── pages/            # 페이지 컴포넌트 (HomePage, NotFoundPage)
│   │   ├── types/            # TypeScript 타입 정의
│   │   ├── utils/            # 공통 유틸리티
│   │   ├── App.tsx           # 라우트 정의
│   │   └── main.tsx          # 진입점
│   ├── .env.example
│   ├── package.json
│   └── vite.config.ts
├── backend/                  # FastAPI REST API 서버
│   ├── app/
│   │   ├── api/              # 공통 라우터(router.py) 및 기능별 라우트(routes/)
│   │   ├── core/             # 환경변수 및 공통 설정(config.py)
│   │   ├── schemas/          # Pydantic 요청/응답 모델
│   │   ├── services/         # 비즈니스 로직
│   │   └── main.py           # FastAPI 앱 진입점
│   ├── tests/                # pytest 테스트
│   ├── .env.example
│   ├── pytest.ini
│   └── requirements.txt
├── ai/                       # Vision AI 개발 영역 (현재 빈 폴더)
│   ├── configs/              # 모델 설정
│   ├── inference/            # 추론 코드
│   └── notebooks/            # 실험용 노트북
├── docs/                     # 아키텍처, API 명세, AI 모델 문서 (작성 예정)
├── .github/
│   ├── workflows/            # GitHub Actions (현재 없음, 추후 도입 검토)
│   └── PULL_REQUEST_TEMPLATE.md
├── .gitignore
└── README.md
```

## 로컬 개발 환경 실행 방법

Windows 기준입니다. 아래 명령은 저장소 루트(`CargoGuard/`)에서 시작한다고 가정합니다.

### Frontend

1. Node.js와 npm을 설치합니다. (검증 환경: Node.js 24.17.0, npm 11.13.0)
2. 의존성을 설치하고 환경변수 파일을 만든 뒤 개발 서버를 실행합니다.

```bash
cd frontend
npm install
cp .env.example .env        # PowerShell: Copy-Item .env.example .env
npm run dev
```

기타 명령어:

```bash
npm run lint      # ESLint 검사
npm run build     # 타입 검사(tsc) + 프로덕션 빌드
npm run preview   # 빌드 결과 미리보기
```

### Backend

1. Python을 설치합니다. (권장: 3.12 이상, 검증 환경: Python 3.15.2)
2. 가상환경을 만들고 활성화합니다.

```bash
cd backend
python -m venv .venv
```

가상환경 활성화 명령은 터미널마다 다릅니다.

```bash
# Git Bash
source .venv/Scripts/activate

# PowerShell
.\.venv\Scripts\Activate.ps1
```

> PowerShell에서 스크립트 실행이 차단되면 `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`를 한 번 실행하거나,
> 활성화 없이 `.\.venv\Scripts\python.exe`를 직접 사용해도 됩니다.

3. 의존성을 설치하고 환경변수 파일을 만든 뒤 서버를 실행합니다.

```bash
python -m pip install -r requirements.txt
cp .env.example .env        # PowerShell: Copy-Item .env.example .env
python -m uvicorn app.main:app --reload
```

테스트:

```bash
python -m pytest
```

### 기본 접속 주소

| 대상 | 주소 |
| --- | --- |
| Frontend | http://localhost:5173 |
| Backend | http://127.0.0.1:8000 |
| Health Check | http://127.0.0.1:8000/api/health |
| Swagger UI | http://127.0.0.1:8000/docs |
| OpenAPI JSON | http://127.0.0.1:8000/openapi.json |

> 5173 포트가 이미 사용 중이면 Vite가 다른 포트로 실행됩니다. 이 경우 백엔드 CORS 허용 목록(`CORS_ORIGINS`)에 해당 주소를 추가해야 프론트엔드에서 API를 호출할 수 있습니다.

## 환경변수

각 영역의 `.env.example`을 복사해 `.env`를 만들어 사용합니다. `.env`가 없어도 백엔드는 개발용 기본값으로 실행됩니다.

### `frontend/.env.example`

| 변수 | 예시값 | 설명 |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `http://localhost:8000` | Axios 공통 클라이언트(`src/api/client.ts`)의 baseURL |

### `backend/.env.example`

| 변수 | 예시값 | 설명 |
| --- | --- | --- |
| `APP_NAME` | `CargoGuard API` | 서비스 이름 (Swagger 제목, Health Check 응답) |
| `APP_ENV` | `development` | 실행 환경 (`development` / `staging` / `production`) |
| `DEBUG` | `true` | 디버그 모드 |
| `API_PREFIX` | `/api` | API 경로 prefix |
| `HOST` | `127.0.0.1` | `python -m app.main`으로 실행할 때의 호스트 |
| `PORT` | `8000` | `python -m app.main`으로 실행할 때의 포트 |
| `CORS_ORIGINS` | `["http://localhost:5173"]` | 허용할 프론트엔드 Origin 목록 (JSON 배열) |

### 주의사항

- `.env.example`에는 예시값만 작성합니다.
- 실제 API Key, 비밀번호, 인증서 등은 저장소에 올리지 않습니다. `.env` 파일은 `.gitignore`로 제외되어 있습니다.
- `VITE_`로 시작하는 변수는 브라우저 번들에 그대로 포함됩니다. Superb AI API Key, DB 비밀번호 같은 비밀값은 절대 프론트엔드 환경변수에 넣지 말고 백엔드에서만 관리합니다.

## GitHub 협업 규칙

`main` 브랜치에 직접 Push하지 않고, 모든 변경은 Pull Request를 통해 병합하는 것을 팀 원칙으로 합니다.
(GitHub Branch Protection 등 강제 설정 여부는 저장소 설정에서 별도로 확인이 필요합니다.)

### 작업 흐름

```bash
# 1. main 브랜치 최신화
git switch main
git pull origin main

# 2. 작업 브랜치 생성
git switch -c feat/image-upload

# 3. 기능 개발 후 Commit
git add .
git commit -m "feat: 이미지 업로드 UI 구현"

# 4. 작업 브랜치 Push
git push -u origin feat/image-upload
```

5. GitHub에서 Pull Request를 생성합니다. (PR 템플릿이 자동으로 표시됩니다.)
6. 팀원이 코드 리뷰를 진행합니다.
7. 승인 후 `main`에 Merge합니다.

### 브랜치 이름 규칙

| 접두사 | 용도 | 예시 |
| --- | --- | --- |
| `feat/` | 새로운 기능 | `feat/image-upload` |
| `fix/` | 버그 수정 | `fix/api-timeout` |
| `refactor/` | 리팩토링 | `refactor/api-client` |
| `docs/` | 문서 작업 | `docs/readme` |
| `chore/` | 환경 설정 및 기타 | `chore/project-setup` |

### PR 제목 규칙 (권장)

`[TYPE] 작업 내용` 형식을 권장합니다.

- `[FEAT] 이미지 업로드 UI 구현`
- `[FIX] API 요청 오류 수정`
- `[CHORE] FastAPI 초기 환경 설정`
- `[DOCS] README 업데이트`

## 개발 현황

### 초기 개발 환경 (완료)

- [x] Monorepo 폴더 구조
- [x] React + TypeScript + Vite + Tailwind CSS v4 개발 환경 (라우팅: 홈, 404 페이지)
- [x] FastAPI 개발 환경 (Health Check API, Swagger UI, CORS, pytest)
- [x] 환경변수 관리 (`.env.example`, `.gitignore`)
- [x] GitHub 협업 문서 (README, PR 템플릿)

### 향후 개발 예정

- [ ] Superb AI 프로젝트 설정
- [ ] AI 탐지 클래스 및 라벨링 기준 확정
- [ ] API 요청/응답 명세 확정
- [ ] 이미지 업로드 및 분석 기능
- [ ] AI 모델 연동
- [ ] 분석 결과 시각화

## 프로젝트 안내

현재 Vision AI 해커톤 참가를 준비하는 단계입니다. 대회 시작 후 세부 요구사항, AI 모델 개발 및 Superb AI 연동 방식, API 명세 등이 변경될 수 있습니다.
