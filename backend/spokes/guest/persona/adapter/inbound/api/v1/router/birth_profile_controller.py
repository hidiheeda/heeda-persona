from fastapi import APIRouter

from ..schema.saju_schema import SajuRequest, SajuResponse
from ......use_cases.interactors.birth_profile_service import BirthProfileService

router = APIRouter()


@router.post("/saju/birth-profile", response_model=SajuResponse)
def create_birth_profile(data: SajuRequest):
    return BirthProfileService.create_birth_profile(data)
