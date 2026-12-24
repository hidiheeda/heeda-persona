# 희다 페르소나 (팀 개발용)

heeda의 페르소나를 따로 떼어 팀으로 개발하는 프로젝트입니다. 폴더 경로가 heeda와 같아서, 개발이 끝나면 같은 경로로 다시 합칩니다.

분리 기준: heeda 커밋 `4298082c` (2026-12-23)

## 실행

백엔드 (http://127.0.0.1:8081)

```powershell
cd backend
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python -m uvicorn main:app --reload --port 8081
```

프론트엔드 (http://127.0.0.1:5174, 다른 터미널에서)

```powershell
cd frontend
npm ci
npm run dev
```

## heeda로 합칠 파일

기능 개발은 아래 경로 안에서 합니다.

- `backend/spokes/guest/persona/`
- `frontend/app/persona/`, `frontend/app/saju/`, `frontend/app/admin/persona/`
- `frontend/assets/heeda/persona/`
- `frontend/components/persona-*.tsx`, `saju-birth-form.tsx`, `saju-scene.tsx`, `saju-status.tsx`, `yin-yang-icon.tsx`
- `frontend/lib/personas.ts`

새 기능의 화면·컴포넌트 파일을 추가하면 이 목록에도 적습니다.

## 합칠 때 덮어쓰면 안 되는 파일

- 단독 실행용: `backend/main.py`, `backend/requirements.txt`, `frontend/next.config.mjs`, `frontend/package.json`, `frontend/app/layout.tsx`, `frontend/app/page.tsx`, `frontend/components/nav-bar.tsx`
- **`frontend/components/admin-panel.tsx`**: 로그인 확인이 없는 대체 파일입니다. heeda에 덮어쓰면 관리자 보호가 사라집니다.
- heeda 공용 파일의 복사본: `frontend/lib/`의 나머지, `frontend/components/ui/`, `theme-toggle.tsx`, `globals.css`. 여기서 고쳤다면 바뀐 줄만 heeda에 옮깁니다. (API 타입을 추가하는 `lib/api.ts`가 주로 해당)

합친 뒤 heeda에서 할 일

- `backend/main.py`에 `persona_router`와 `saju_router`를 등록합니다. (분리 시점에는 heeda에 등록되어 있지 않았습니다.)
- 새로 쓴 패키지를 heeda의 `requirements.txt`·`package.json`에 추가합니다. `data_download_service.py`가 쓰는 `requests`도 heeda의 `requirements.txt`에 없습니다.
