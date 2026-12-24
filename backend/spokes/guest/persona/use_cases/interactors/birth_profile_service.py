from fastapi import HTTPException

from ...domain.entities.birth_profile import BirthProfile
from ...domain.vos.birth_date import BirthDate
from ...domain.vos.birth_time import BirthTime
from ...domain.vos.person_name import PersonName
from ..dtos.birth_profile_response import BirthProfileResponse
from ..dtos.create_birth_profile_request import CreateBirthProfileRequest


class BirthProfileService:

    # 아직 저장하지 않으므로 응답의 profile_id와 created_at은 null입니다.
    @staticmethod
    def create_birth_profile(request: CreateBirthProfileRequest) -> BirthProfileResponse:
        try:
            profile = BirthProfileService._to_entity(request)
        except ValueError as error:
            # VO의 오류 메시지에는 입력값이 없어서 그대로 돌려줘도 됩니다.
            raise HTTPException(status_code=422, detail=str(error)) from None
        return BirthProfileService._to_response(profile)

    @staticmethod
    def _to_entity(request: CreateBirthProfileRequest) -> BirthProfile:
        year, month, day = map(int, request.birth_date.split("-"))
        birth_time = None
        if request.birth_time is not None:
            hour, minute = map(int, request.birth_time.split(":"))
            birth_time = BirthTime(hour, minute)
        return BirthProfile(
            name=PersonName(request.name),
            birth_date=BirthDate(year, month, day, request.calendar_type, request.is_leap_month),
            birth_time=birth_time,
            gender=request.gender,
        )

    @staticmethod
    def _to_response(profile: BirthProfile) -> BirthProfileResponse:
        birth_date = profile.birth_date
        birth_time = profile.birth_time
        return BirthProfileResponse(
            name=profile.name.value,
            birth_date=f"{birth_date.year:04d}-{birth_date.month:02d}-{birth_date.day:02d}",
            birth_time=f"{birth_time.hour:02d}:{birth_time.minute:02d}" if birth_time else None,
            calendar_type=birth_date.calendar_type,
            is_leap_month=birth_date.is_leap_month,
            gender=profile.gender,
            profile_id=profile.profile_id,
            created_at=profile.created_at,
        )
