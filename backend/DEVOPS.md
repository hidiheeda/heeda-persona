# 백엔드 실행·검사·배포

## 로컬 실행 (http://127.0.0.1:8081)

```powershell
cd backend
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python -m uvicorn main:app --reload --port 8081
```

Python 3.11 이상이 필요합니다. CI는 3.12로 검사합니다.

## 검사

서버를 켠 채로 다른 터미널(Git Bash)에서 실행합니다. 모두 `OK`면 정상입니다.

```bash
cd backend
bash scripts/smoke_test.sh
```

`backend/`를 바꾼 PR과 `main` 푸시마다 GitHub Actions(`.github/workflows/backend-ci.yml`)가 같은 검사를 합니다.

## 환경변수

| 이름 | 필요한 곳 | 설명 |
|---|---|---|
| `ALLOWED_ORIGINS` | 배포 | 배포한 프론트엔드 주소. 여러 개면 쉼표로 구분 |
| `KASI_API_KEY` | 로컬 | 음력 달력 데이터를 새로 받을 때만 |

값은 `backend/.env`나 Vercel 환경변수에만 넣고 git에 올리지 않습니다. DB 접속 정보도 같은 방법으로 추가합니다.

## 배포 (Vercel)

1. Vercel에서 이 저장소로 프로젝트를 만들고 Root Directory를 `backend`로 정합니다.
2. 환경변수 `ALLOWED_ORIGINS`에 프론트엔드 배포 주소를 넣고 배포합니다.
3. 퍼블리셔에게 백엔드 주소를 알려 줍니다. 프론트엔드 배포 환경변수 `NEXT_PUBLIC_API_URL`에 이 주소를 넣고 다시 배포하면 됩니다. 주소 끝에 `/api`는 붙이지 않습니다.
4. 배포한 주소를 검사합니다.

```bash
bash scripts/smoke_test.sh https://백엔드주소 https://프론트엔드주소
```

문제가 생기면 Vercel의 Deployments에서 직전 정상 배포를 골라 Instant Rollback으로 되돌립니다.
