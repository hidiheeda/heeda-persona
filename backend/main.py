# 페르소나 단독 실행용 서버입니다. heeda로 합칠 때는 가져가지 않습니다.
import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from spokes.guest.persona.adapter.inbound.api.v1.router.birth_profile_controller import router as birth_profile_router
from spokes.guest.persona.adapter.inbound.api.v1.router.persona_router import router as persona_router
from spokes.guest.persona.saju.adapter.inbound.api.v1.router.saju_controller import router as saju_router

load_dotenv(Path(__file__).with_name(".env"))

# 배포한 프론트엔드 주소는 ALLOWED_ORIGINS에 쉼표로 구분해 넣습니다. 로컬 주소는 늘 허용합니다.
allowed_origins = ["http://127.0.0.1:5174", "http://localhost:5174"]
for origin in os.getenv("ALLOWED_ORIGINS", "").split(","):
    if origin.strip():
        allowed_origins.append(origin.strip().rstrip("/"))

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["POST"],
    allow_headers=["Content-Type"],
    allow_credentials=True,
)


# 기본 422 응답에는 입력값(input)이 그대로 들어가므로, 이름과 생년월일이 나가지 않게 필요한 필드만 돌려줍니다.
@app.exception_handler(RequestValidationError)
def handle_validation_error(_request: Request, exc: RequestValidationError) -> JSONResponse:
    detail = [{key: error[key] for key in ("type", "loc", "msg")} for error in exc.errors()]
    return JSONResponse(status_code=422, content={"detail": detail})


router = APIRouter()
router.include_router(persona_router)
router.include_router(saju_router)
router.include_router(birth_profile_router)
app.include_router(router)
app.include_router(router, prefix="/api")
