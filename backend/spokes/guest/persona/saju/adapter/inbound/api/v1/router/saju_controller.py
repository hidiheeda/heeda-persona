from fastapi import APIRouter
from pydantic import BaseModel

from .......adapter.inbound.api.v1.schema.saju_schema import SajuRequest
from ......use_cases.dtos.saju_output_dto import SajuOutputDto
from ......use_cases.interactors.saju_interactor import SajuInteractor

router = APIRouter()


class HealthResponse(BaseModel):
    status: str


@router.get("/saju/health", response_model=HealthResponse)
async def saju_health():
    return {"status": "ok"}


@router.post("/saju/calculate", response_model=SajuOutputDto)
def calculate_saju(data: SajuRequest):
    return SajuInteractor.calculate(data)
