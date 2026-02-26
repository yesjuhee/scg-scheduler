# SCG 상주 시간표 관리 시스템

## 프로젝트 개요

SCG 동아리 운영진이 회원들의 상주 시간표를 편성하는 웹 애플리케이션.
모노레포 구조 (backend/ + frontend/)

## 기술 스택

- Backend: Java 17, Spring Boot 3.x, Spring Data JPA, MySQL 8
- Frontend: React 18, TypeScript, TailwindCSS, React Query (TanStack Query)
- 빌드: Gradle (BE), Vite (FE)

## 도메인 용어

| 용어      | 설명                                 |
| --------- | ------------------------------------ |
| SCG       | 성균관대 소프트웨어 개발 동아리      |
| 상주      | 동아리 공간(웍실)에서 활동           |
| 타임      | 하루 5개 시간대 (SLOT_1~5)           |
| 가용 시간 | 회원이 상주 가능 시간                |
| 선호 시간 | 가용 시간 중 선호 (isPreferred=true) |
| 배정      | 특정 타임에 회원 할당                |
| 기수      | 회원 가입 기수 (25~31기)             |

## 타임슬롯 정의

- SLOT_1: 09:00~10:15
- SLOT_2: 10:30~11:45
- SLOT_3: 13:30~14:45
- SLOT_4: 15:00~16:15
- SLOT_5: 16:30~17:45

## 엔티티 요약

- Member: id, name, cohort, isActive, createdAt
- Availability: id, member(FK), dayOfWeek, timeSlot, isPreferred, semester
- Assignment: id, member(FK), dayOfWeek, timeSlot, semester, isConfirmed

## 비즈니스 규칙

- 타임당 배정 인원: 1~3명
- 가용 시간 내에서만 배정 가능
- 타임 확정 시 타 회원 가용시간에서 비활성화 표시

## 코딩 컨벤션

### Backend

- 패키지: scg.backend.{도메인}
- 계층: Entity → Repository → Service → Controller
- DTO: {도메인}/dto/ 하위, Request/Response suffix
- 예외: GlobalExceptionHandler에서 통합 처리
- `final`: 로컬 변수, 메서드 파라미터에 기본 사용
- 생성자 선호: 정적 팩터리 메서드(`of`, `from`) 대신 생성자 사용 (필요한 경우 제외)
- Stream 스타일: `.stream()` 이후 각 메서드 체인을 한 줄씩 작성

### Frontend

- 컴포넌트: src/components/{도메인}/, PascalCase
- 훅: src/hooks/, use prefix
- API: src/api/{도메인}.ts
- 타입: src/types/{도메인}.ts

## 상세 문서

- 전체 기획서: docs/planning.md
- API 명세: docs/api-spec.md

## 현재 진행 상황

- [ ] Phase 0: 프로젝트 설정
- [ ] Phase 1: 회원 관리
- [ ] Phase 2: 가용시간 관리
- [ ] Phase 3: 시간표 편성
- [ ] Phase 4: 마무리
