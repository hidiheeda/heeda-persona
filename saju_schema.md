# 사주 스키마 (출생 정보 입력)

사주 API가 주고받는 JSON의 모양입니다. 코드는 `backend/spokes/guest/persona/adapter/inbound/api/v1/schema/saju_schema.py`에 있습니다.

| API | 하는 일 | 요청 | 응답 |
|---|---|---|---|
| `POST /api/saju/birth-profile` | 출생 정보 검사 (아직 저장하지 않음) | `SajuRequest` | `SajuResponse` |
| `POST /api/saju/calculate` | 사주 계산 | `SajuRequest` | `SajuOutputDto` |

## 요청: `SajuRequest`

| 필드 | 타입 | 필수 | null | 형식 | 설명 |
|---|---|---|---|---|---|
| `name` | string | O | X | | 이름 |
| `birth_date` | string | O | X | `YYYY-MM-DD` | 생년월일. 음력이면 음력 날짜 그대로 |
| `birth_time` | string | O | O | `HH:MM` | 태어난 시간. 모르면 `null` |
| `calendar_type` | string | O | X | `SOLAR`, `LUNAR` | 양력, 음력 |
| `is_leap_month` | boolean | O | X | `true`, `false` | 음력 윤달인지. 양력이면 `false` |
| `gender` | string | O | X | `M`, `F` | 남, 여 |

```json
{
  "name": "홍길동",
  "birth_date": "1995-03-15",
  "birth_time": "14:30",
  "calendar_type": "LUNAR",
  "is_leap_month": false,
  "gender": "M"
}
```

`birth_time`은 시간을 몰라도 빼지 말고 `null`로 보내야 합니다.

## 응답: `SajuResponse`

요청의 6개 필드에 아래 2개가 더해집니다. 저장하기 전에는 둘 다 `null`입니다.

| 필드 | 타입 | null | 설명 |
|---|---|---|---|
| `profile_id` | integer | O | 출생 정보 번호 |
| `created_at` | string (ISO 8601 날짜·시각) | O | 저장한 시각 |

```json
{
  "name": "홍길동",
  "birth_date": "1995-03-15",
  "birth_time": null,
  "calendar_type": "LUNAR",
  "is_leap_month": false,
  "gender": "M",
  "profile_id": null,
  "created_at": null
}
```

## 사주 계산 응답: `SajuOutputDto`

코드는 `backend/spokes/guest/persona/saju/use_cases/dtos/saju_output_dto.py`에 있습니다.

```json
{
  "pillars": {
    "year": { "korean": "을해", "hanja": "乙亥", "stem_ten_god": "비견", "branch_ten_god": "정인" },
    "month": { "korean": "경진", "hanja": "庚辰", "stem_ten_god": "정관", "branch_ten_god": "정재" },
    "day": { "korean": "을해", "hanja": "乙亥", "stem_ten_god": "일간", "branch_ten_god": "정인" },
    "hour": { "korean": "계미", "hanja": "癸未", "stem_ten_god": "편인", "branch_ten_god": "편재" }
  },
  "element_counts": { "wood": 2, "fire": 0, "earth": 2, "metal": 1, "water": 3 },
  "is_noon_assumed": false
}
```

- `year`, `month`, `day`, `hour`는 연주, 월주, 일주, 시주입니다. `birth_time`이 `null`이면 `hour`도 `null`입니다.
- `stem_ten_god`, `branch_ten_god`은 천간과 지지의 십신입니다. 일주의 천간은 기준이 되는 자신이라 `일간`입니다.
- `element_counts`는 오행별 글자 수로, 합계는 8입니다(`hour`가 `null`이면 6).
- 날짜는 자정에 바뀝니다. 밤 11시 이후 출생도 그날 날짜로 계산합니다.
- `is_noon_assumed`가 `true`면 낮 12시로 가정한 결과라 실제와 다를 수 있습니다. 화면에 안내 문구를 보여 주세요. 태어난 시간을 모르는데 절기가 바뀌는 날이나 서머타임 기간(1948~51, 1955~60, 1987~88년)에 태어난 경우입니다. 이때도 `hour`는 `null`입니다.
- 실제로 없는 음력 날짜처럼 계산할 수 없는 입력은 422와 안내 문구(`detail`)를 돌려줍니다.

## 어디서 무엇을 검사하나

| 검사 | 하는 곳 | 틀리면 |
|---|---|---|
| 필드가 빠짐, 타입이나 형식이 다름 | 스키마 | HTTP 422 |
| 실제로 없는 날짜, 미래의 양력 날짜, 1900년 이전, 양력인데 윤달, `24:00`, 이름이 비었거나 50자 초과 | VO | `ValueError` (라우터에서 422로 바꿔야 함) |

그래서 `1995-02-30`이나 `24:00`은 스키마를 통과하고 VO에서 걸립니다.

## 코드 구조

`SajuRequest`는 `CreateBirthProfileRequest`를, `SajuResponse`는 `BirthProfileResponse`를 이어받습니다. 필드를 바꾸려면 `use_cases/dtos/`의 DTO를 고치면 됩니다.

## 주의

이름과 생년월일을 로그나 오류 메시지에 남기지 않기로 했습니다. FastAPI의 기본 422 응답에는 입력값(`input`)이 들어가니 라우터에서 빼 주세요.
