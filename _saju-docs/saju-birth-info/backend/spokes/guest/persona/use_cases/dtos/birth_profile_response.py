from datetime import datetime

from pydantic import Field

from .create_birth_profile_request import CreateBirthProfileRequest


# 출생 정보 응답입니다. 요청과 같은 6개 필드(birth_time은 HH:MM 또는 null)에 저장 정보를 더합니다.
# 아직 저장하지 않은 출생 정보면 profile_id와 created_at이 null입니다.
class BirthProfileResponse(CreateBirthProfileRequest):
    profile_id: int | None = Field(default=None)
    created_at: datetime | None = Field(default=None)
