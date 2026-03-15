# SCG Schedule

SCG 동아리 운영진이 회원들의 상주 시간표를 편성하는 웹 애플리케이션입니다.

## 주요 기능

- **회원 관리** — 회원 등록/수정/삭제, 기수별 관리
- **가용시간 관리** — 회원별 상주 가능 시간 및 선호 시간 입력
- **시간표 편성** — 가용시간 기반 배정, 히트맵 시각화, 배정 확정
- **공통시간 찾기** — 선택한 회원들의 공통 가용시간 조회

## 기술 스택

| 영역 | 스택 |
|------|------|
| Backend | Java 17, Spring Boot 4.x, Spring Data JPA, MySQL 8, Docker |
| Frontend | React 19, TypeScript, TailwindCSS 4, TanStack Query, Vite |

## 프로젝트 구조

```
scg-schedule/
├── backend/          # Spring Boot API 서버
│   ├── Dockerfile
│   ├── compose.yaml  # Backend + MySQL 통합 실행
│   └── src/main/java/scg/backend/
│       ├── member/          # 회원 도메인
│       ├── availability/    # 가용시간 도메인
│       ├── assignment/      # 배정 도메인
│       └── global/          # 공유 설정, enum, 예외 처리
├── frontend/         # React SPA
│   └── src/
│       ├── api/             # API 호출 (Axios)
│       ├── components/      # 도메인별 컴포넌트
│       ├── hooks/           # React Query 훅
│       └── types/           # TypeScript 타입
└── docs/             # 기획서, API 명세
```

## 실행 방법

### Backend (Docker Compose)

```bash
cd backend
```

`.env` 파일을 생성합니다:

```env
MYSQL_ROOT_PASSWORD=root
MYSQL_DATABASE=scg_schedule
SPRING_DATASOURCE_URL=jdbc:mysql://db:3306/scg_schedule?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Seoul
SPRING_DATASOURCE_USERNAME=root
SPRING_DATASOURCE_PASSWORD=root
```

Docker Compose로 실행합니다:

```bash
docker compose up
```

MySQL과 API 서버(`http://localhost:8080`)가 함께 실행됩니다.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

개발 서버가 `http://localhost:5173`에서 실행됩니다. `/api` 경로는 백엔드로 프록시됩니다.
