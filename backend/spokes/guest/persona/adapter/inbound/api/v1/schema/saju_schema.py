from ......use_cases.dtos.birth_profile_response import BirthProfileResponse
from ......use_cases.dtos.create_birth_profile_request import CreateBirthProfileRequest


# 사주 API의 요청과 응답입니다. 필드를 바꾸려면 use_cases/dtos의 DTO를 고칩니다.
class SajuRequest(CreateBirthProfileRequest):
    pass


class SajuResponse(BirthProfileResponse):
    pass
