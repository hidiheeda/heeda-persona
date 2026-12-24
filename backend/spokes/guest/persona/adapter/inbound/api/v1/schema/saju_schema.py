from ......use_cases.dtos.birth_profile_response import BirthProfileResponse
from ......use_cases.dtos.create_birth_profile_request import CreateBirthProfileRequest


# 필드를 바꾸려면 use_cases/dtos/의 DTO를 고칩니다. (saju_schema.md 참고)
class SajuRequest(CreateBirthProfileRequest):
    pass


class SajuResponse(BirthProfileResponse):
    pass
