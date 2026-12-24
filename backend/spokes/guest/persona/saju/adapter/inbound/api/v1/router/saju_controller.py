from fastapi import APIRouter, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.routing import APIRoute
from pydantic import BaseModel

from .......adapter.inbound.api.v1.schema.saju_schema import SajuRequest, SajuResponse
from ......use_cases.interactors.saju_service import SajuService


# FastAPI의 기본 422 응답에는 입력값이 들어 있어서, 이름과 생년월일이 나가지 않게 안내 문구로 바꿉니다.
class PrivateValidationRoute(APIRoute):
    def get_route_handler(self):
        handler = super().get_route_handler()

        async def private_handler(request: Request):
            try:
                return await handler(request)
            except RequestValidationError:
                raise HTTPException(status_code=422, detail="입력 형식이 올바르지 않습니다.") from None

        return private_handler


router = APIRouter(route_class=PrivateValidationRoute)


class HealthResponse(BaseModel):
    status: str


@router.get("/saju/health", response_model=HealthResponse)
async def saju_health():
    return {"status": "ok"}


@router.post("/saju", response_model=SajuResponse)
def create_saju(data: SajuRequest):
    try:
        return SajuService.create_birth_profile(data)
    except ValueError as error:
        raise HTTPException(status_code=422, detail=str(error)) from None
