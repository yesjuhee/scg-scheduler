# SCG 상주 시간표 관리 시스템 — API 명세

> Base URL: `http://localhost:8080/api/v1`
> Content-Type: `application/json`

---

## Member (회원)

### 엔티티

| 필드      | 타입          | 설명                  |
| --------- | ------------- | --------------------- |
| id        | Long          | PK                    |
| name      | String        | 회원 이름             |
| cohort    | Integer       | 기수 (25~31)          |
| isActive  | Boolean       | 활동 회원 여부        |
| createdAt | LocalDateTime | 가입일시              |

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
    "id": 1,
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
  "id": 1,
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
| id       | Long | 회원 PK  |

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
  "id": 1,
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
| id       | Long | 회원 PK  |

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

---

## Availability (가용 시간)

### 엔티티

| 필드       | 타입    | 설명                              |
| ---------- | ------- | --------------------------------- |
| id         | Long    | PK                                |
| memberId   | Long    | FK → Member                       |
| dayOfWeek  | Enum    | MON, TUE, WED, THU, FRI          |
| timeSlot   | Enum    | SLOT_1, SLOT_2, SLOT_3, SLOT_4, SLOT_5 |
| isPreferred| Boolean | 선호 시간 여부                    |
| semester   | String  | 학기 (예: "2026-1")               |

### Enum 정의

**DayOfWeek**: `MON` `TUE` `WED` `THU` `FRI`

**TimeSlot**

| 값     | 시간          |
| ------ | ------------- |
| SLOT_1 | 09:00 ~ 10:15 |
| SLOT_2 | 10:30 ~ 11:45 |
| SLOT_3 | 13:30 ~ 14:45 |
| SLOT_4 | 15:00 ~ 16:15 |
| SLOT_5 | 16:30 ~ 17:45 |

### API 목록

| 메서드 | 경로                                        | 설명                              |
| ------ | ------------------------------------------- | --------------------------------- |
| GET    | /api/v1/availabilities                      | 학기별 전체 가용시간 조회 (히트맵용) |
| GET    | /api/v1/members/{memberId}/availabilities   | 회원별 가용시간 조회              |
| PUT    | /api/v1/members/{memberId}/availabilities   | 회원 가용시간 일괄 저장           |

> 그리드 UI 특성상 개별 생성/수정 대신 **일괄 저장(PUT)** 방식으로 설계. PUT 시 해당 회원+학기의 기존 데이터를 전부 교체한다.

---

### GET /api/v1/availabilities

학기 내 전체 회원의 가용시간을 조회한다. 히트맵 렌더링에 사용한다.

**Query Parameters**

| 파라미터 | 타입   | 필수 | 설명              |
| -------- | ------ | ---- | ----------------- |
| semester | String | Y    | 학기 (예: 2026-1) |

**Response 200**
```json
[
  {
    "id": 1,
    "memberId": 1,
    "memberName": "홍길동",
    "dayOfWeek": "MON",
    "timeSlot": "SLOT_1",
    "isPreferred": true,
    "semester": "2026-1"
  }
]
```

---

### GET /api/v1/members/{memberId}/availabilities

특정 회원의 가용시간을 조회한다. 그리드 편집기 초기 상태 로딩에 사용한다.

**Path Parameters**

| 파라미터 | 타입 | 설명     |
| -------- | ---- | -------- |
| memberId | Long | 회원 PK  |

**Query Parameters**

| 파라미터 | 타입   | 필수 | 설명              |
| -------- | ------ | ---- | ----------------- |
| semester | String | Y    | 학기 (예: 2026-1) |

**Response 200**
```json
[
  {
    "id": 1,
    "memberId": 1,
    "memberName": "홍길동",
    "dayOfWeek": "MON",
    "timeSlot": "SLOT_1",
    "isPreferred": true,
    "semester": "2026-1"
  }
]
```

---

### PUT /api/v1/members/{memberId}/availabilities

회원의 가용시간을 일괄 저장한다. 해당 회원+학기의 기존 데이터를 모두 삭제하고 새 데이터로 교체한다.

**Path Parameters**

| 파라미터 | 타입 | 설명     |
| -------- | ---- | -------- |
| memberId | Long | 회원 PK  |

**Request Body**
```json
{
  "semester": "2026-1",
  "slots": [
    { "dayOfWeek": "MON", "timeSlot": "SLOT_1", "isPreferred": true },
    { "dayOfWeek": "MON", "timeSlot": "SLOT_2", "isPreferred": false },
    { "dayOfWeek": "TUE", "timeSlot": "SLOT_3", "isPreferred": true }
  ]
}
```

| 필드              | 타입    | 필수 | 설명                    |
| ----------------- | ------- | ---- | ----------------------- |
| semester          | String  | Y    | 학기                    |
| slots             | Array   | Y    | 가용시간 목록 (비어있으면 전체 삭제) |
| slots[].dayOfWeek | Enum    | Y    | MON~FRI                 |
| slots[].timeSlot  | Enum    | Y    | SLOT_1~SLOT_5           |
| slots[].isPreferred| Boolean| Y    | 선호 시간 여부          |

**Response 200**
```json
[
  {
    "id": 1,
    "memberId": 1,
    "memberName": "홍길동",
    "dayOfWeek": "MON",
    "timeSlot": "SLOT_1",
    "isPreferred": true,
    "semester": "2026-1"
  }
]
```

---

### 에러 코드

| 코드                      | HTTP | 설명                           |
| ------------------------- | ---- | ------------------------------ |
| MEMBER_NOT_FOUND          | 404  | 해당 ID의 회원 없음            |
| INVALID_SEMESTER_FORMAT   | 400  | 학기 형식 오류 (예: "2026-1")  |

---

## Assignment (배정)

### 엔티티

| 필드        | 타입          | 설명                      |
| ----------- | ------------- | ------------------------- |
| id          | Long          | PK                        |
| memberId    | Long          | FK → Member               |
| memberName  | String        | 회원 이름                 |
| dayOfWeek   | Enum          | MON, TUE, WED, THU, FRI  |
| timeSlot    | Enum          | SLOT_1, SLOT_2, SLOT_3, SLOT_4, SLOT_5 |
| semester    | String        | 학기 (예: "2026-1")       |
| isConfirmed | Boolean       | 확정 여부                 |
| assignedAt  | LocalDateTime | 배정 일시                 |

### API 목록

| 메서드 | 경로                             | 설명             |
| ------ | -------------------------------- | ---------------- |
| GET    | /api/v1/assignments              | 학기별 배정 목록 |
| POST   | /api/v1/assignments              | 배정 생성        |
| DELETE | /api/v1/assignments/{id}         | 배정 취소        |
| PUT    | /api/v1/assignments/{id}/confirm | 배정 확정        |

---

### GET /api/v1/assignments

학기 내 전체 배정 목록을 조회한다. 히트맵 렌더링에 사용한다.

**Query Parameters**

| 파라미터 | 타입   | 필수 | 설명              |
| -------- | ------ | ---- | ----------------- |
| semester | String | Y    | 학기 (예: 2026-1) |

**Response 200**
```json
[
  {
    "id": 1,
    "memberId": 1,
    "memberName": "홍길동",
    "dayOfWeek": "MON",
    "timeSlot": "SLOT_1",
    "semester": "2026-1",
    "isConfirmed": false,
    "assignedAt": "2026-02-26T10:00:00"
  }
]
```

---

### POST /api/v1/assignments

회원을 특정 타임에 배정한다.

**Request Body**
```json
{
  "memberId": 1,
  "dayOfWeek": "MON",
  "timeSlot": "SLOT_1",
  "semester": "2026-1"
}
```

| 필드      | 타입   | 필수 | 설명      |
| --------- | ------ | ---- | --------- |
| memberId  | Long   | Y    | 회원 PK   |
| dayOfWeek | Enum   | Y    | MON~FRI   |
| timeSlot  | Enum   | Y    | SLOT_1~5  |
| semester  | String | Y    | 학기      |

**Response 201**
```json
{
  "id": 1,
  "memberId": 1,
  "memberName": "홍길동",
  "dayOfWeek": "MON",
  "timeSlot": "SLOT_1",
  "semester": "2026-1",
  "isConfirmed": false,
  "assignedAt": "2026-02-26T10:00:00"
}
```

---

### DELETE /api/v1/assignments/{id}

배정을 취소한다.

**Path Parameters**

| 파라미터 | 타입 | 설명     |
| -------- | ---- | -------- |
| id       | Long | 배정 PK  |

**Response 204** (No Content)

---

### PUT /api/v1/assignments/{id}/confirm

배정을 확정한다 (`isConfirmed = true`).

**Path Parameters**

| 파라미터 | 타입 | 설명     |
| -------- | ---- | -------- |
| id       | Long | 배정 PK  |

**Response 200**
```json
{
  "id": 1,
  "memberId": 1,
  "memberName": "홍길동",
  "dayOfWeek": "MON",
  "timeSlot": "SLOT_1",
  "semester": "2026-1",
  "isConfirmed": true,
  "assignedAt": "2026-02-26T10:00:00"
}
```

---

### 에러 코드

| 코드                 | HTTP | 설명                           |
| -------------------- | ---- | ------------------------------ |
| ASSIGNMENT_NOT_FOUND | 404  | 해당 ID의 배정 없음            |
| MEMBER_NOT_AVAILABLE | 400  | 해당 타임에 가용시간 없는 회원 |
| DUPLICATE_ASSIGNMENT | 400  | 이미 해당 타임에 배정된 회원   |
