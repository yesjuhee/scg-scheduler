# SCG 상주 시간표 관리 시스템 — API 명세

> Base URL: `http://localhost:8080/api/v1`
> Content-Type: `application/json`

---

## Member (회원)

### 엔티티

| 필드      | 타입             | 설명                  |
| --------- | ---------------- | --------------------- |
| id        | UUID             | PK                    |
| name      | String           | 회원 이름             |
| cohort    | Integer          | 기수 (25~31)          |
| isActive  | Boolean          | 활동 회원 여부        |
| createdAt | LocalDateTime    | 가입일시              |

### API 목록

| 메서드 | 경로                   | 설명            |
| ------ | ---------------------- | --------------- |
| GET    | /api/v1/members        | 회원 목록 조회  |
| POST   | /api/v1/members        | 회원 생성       |
| PUT    | /api/v1/members/{id}   | 회원 정보 수정  |
| DELETE | /api/v1/members/{id}   | 회원 비활성화   |

---

### GET /api/v1/members

활동 회원 또는 전체 회원 목록을 조회한다.

**Query Parameters**

| 파라미터   | 타입    | 필수 | 기본값 | 설명                              |
| ---------- | ------- | ---- | ------ | --------------------------------- |
| activeOnly | boolean | N    | true   | true: 활성 회원만 / false: 전체   |

**Response 200**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "홍길동",
    "cohort": 30,
    "isActive": true,
    "createdAt": "2026-02-26T10:00:00"
  }
]
```

---

### POST /api/v1/members

새 회원을 생성한다. 생성 시 `isActive`는 `true`로 초기화된다.

**Request Body**
```json
{
  "name": "홍길동",
  "cohort": 30
}
```

| 필드   | 타입    | 필수 | 설명          |
| ------ | ------- | ---- | ------------- |
| name   | String  | Y    | 회원 이름     |
| cohort | Integer | Y    | 기수 (25~31)  |

**Response 201**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "홍길동",
  "cohort": 30,
  "isActive": true,
  "createdAt": "2026-02-26T10:00:00"
}
```

---

### PUT /api/v1/members/{id}

회원의 이름과 기수를 수정한다.

**Path Parameters**

| 파라미터 | 타입 | 설명     |
| -------- | ---- | -------- |
| id       | UUID | 회원 PK  |

**Request Body**
```json
{
  "name": "홍길동",
  "cohort": 31
}
```

| 필드   | 타입    | 필수 | 설명          |
| ------ | ------- | ---- | ------------- |
| name   | String  | Y    | 회원 이름     |
| cohort | Integer | Y    | 기수 (25~31)  |

**Response 200**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "홍길동",
  "cohort": 31,
  "isActive": true,
  "createdAt": "2026-02-26T10:00:00"
}
```

---

### DELETE /api/v1/members/{id}

회원을 소프트 삭제한다 (`isActive = false`). 실제 DB 레코드는 유지된다.

**Path Parameters**

| 파라미터 | 타입 | 설명     |
| -------- | ---- | -------- |
| id       | UUID | 회원 PK  |

**Response 204** (No Content)

---

### 에러 코드

| 코드              | HTTP | 설명                    |
| ----------------- | ---- | ----------------------- |
| MEMBER_NOT_FOUND  | 404  | 해당 ID의 회원 없음     |

**에러 응답 형식**
```json
{
  "code": "MEMBER_NOT_FOUND",
  "message": "회원을 찾을 수 없습니다."
}
```
