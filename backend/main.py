# 페르소나 단독 실행용 서버입니다. heeda로 합칠 때는 가져가지 않습니다.
from pathlib import Path

from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI
from fastapi.middleware.cors import CORSMiddleware

from spokes.guest.persona.adapter.inbound.api.v1.router.persona_router import router as persona_router
from spokes.guest.persona.saju.adapter.inbound.api.v1.router.saju_controller import router as saju_router

load_dotenv(Path(__file__).with_name(".env"))

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5174", "http://localhost:5174"],
    allow_methods=["POST"],
    allow_headers=["Content-Type"],
    allow_credentials=True,
)

router = APIRouter()
router.include_router(persona_router)
router.include_router(saju_router)
app.include_router(router)
app.include_router(router, prefix="/api")
