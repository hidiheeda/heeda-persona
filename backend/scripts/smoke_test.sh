#!/usr/bin/env bash
# 실행 중인 백엔드가 정상인지 확인합니다. 로컬, CI, 배포 주소에 똑같이 씁니다.
# 사용법: bash scripts/smoke_test.sh [백엔드 주소] [허용되어야 하는 프론트엔드 주소]
set -u
base_url="${1:-http://127.0.0.1:8081}"
base_url="${base_url%/}"
origin="${2:-http://localhost:5174}"
failed=0

check() { # 이름, 기대값, 실제값
  if [ "$2" = "$3" ]; then
    echo "OK    $1"
  else
    echo "FAIL  $1 (기대: $2, 실제: $3)"
    failed=1
  fi
}

post() { # 요청 JSON → 응답 본문과 마지막 줄의 상태 코드
  curl -s -m 20 -w '\n%{http_code}' -H 'Content-Type: application/json' -d "$1" "$base_url/api/saju/birth-profile"
}

# 실제 사람의 정보가 아닌 검사용 값입니다.
body() { # 생년월일
  printf '{"name":"SmokeTest","birth_date":"%s","birth_time":null,"calendar_type":"SOLAR","is_leap_month":false,"gender":"M"}' "$1"
}

# 서버가 켜질 때까지 최대 30초 기다립니다.
for _ in $(seq 1 30); do
  health="$(curl -s -m 5 "$base_url/api/saju/health")" && break
  sleep 1
done
check "서버 상태" '{"status":"ok"}' "$health"

check "정상 출생 정보는 200" 200 "$(post "$(body 1995-03-15)" | tail -n 1)"
check "없는 날짜는 422" 422 "$(post "$(body 1995-02-30)" | tail -n 1)"

invalid="$(post "$(body wrong-date)")"
check "잘못된 형식은 422" 422 "$(printf '%s' "$invalid" | tail -n 1)"
case "$invalid" in *wrong-date*) leaked=yes ;; *) leaked=no ;; esac
check "오류 응답에 입력값이 없음" no "$leaked"

saju="$(curl -s -m 20 -H 'Content-Type: application/json' -d "$(body 1995-03-15)" "$base_url/api/saju/calculate")"
case "$saju" in *'"day":{"korean":"을사"'*) day_pillar=을사 ;; *) day_pillar="$saju" ;; esac
# 을사는 천문연 달력(lunar_calendar_1970_2020.csv)의 일진입니다.
check "사주 계산(1995-03-15의 일주)" 을사 "$day_pillar"

cors_status() { # 프론트엔드 주소 → 브라우저 사전 요청(preflight)의 상태 코드
  curl -s -m 20 -o /dev/null -w '%{http_code}' -X OPTIONS -H "Origin: $1" \
    -H 'Access-Control-Request-Method: POST' -H 'Access-Control-Request-Headers: content-type' \
    "$base_url/api/saju/birth-profile"
}
check "프론트엔드 주소 허용(CORS)" 200 "$(cors_status "$origin")"
check "모르는 주소 차단(CORS)" 400 "$(cors_status https://not-allowed.example)"

exit "$failed"
