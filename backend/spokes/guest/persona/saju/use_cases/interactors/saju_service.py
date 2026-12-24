from ....domain.entities.birth_profile import BirthProfile
from ....domain.vos.birth_date import BirthDate
from ....domain.vos.birth_time import BirthTime
from ....domain.vos.person_name import PersonName
from ....use_cases.dtos.birth_profile_response import BirthProfileResponse
from ....use_cases.dtos.create_birth_profile_request import CreateBirthProfileRequest


class SajuService:

    # 출생 정보를 검사해 돌려줍니다. 규칙에 어긋나면 VO가 ValueError를 냅니다.
    # 아직 저장하지 않으므로 profile_id와 created_at은 None입니다.
    @staticmethod
    def create_birth_profile(request: CreateBirthProfileRequest) -> BirthProfileResponse:
        year, month, day = map(int, request.birth_date.split("-"))
        profile = BirthProfile(
            name=PersonName(request.name),
            birth_date=BirthDate(year, month, day, request.calendar_type, request.is_leap_month),
            birth_time=BirthTime(*map(int, request.birth_time.split(":"))) if request.birth_time else None,
            gender=request.gender,
        )
        return BirthProfileResponse(
            name=profile.name.value,
            birth_date=request.birth_date,
            birth_time=request.birth_time,
            calendar_type=profile.birth_date.calendar_type,
            is_leap_month=profile.birth_date.is_leap_month,
            gender=profile.gender,
            profile_id=profile.profile_id,
            created_at=profile.created_at,
        )
