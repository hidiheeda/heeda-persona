from typing import Annotated

from pydantic import BaseModel, ConfigDict, Field, StrictBool, StringConstraints

from ...domain.vos.calendar_type import CalendarType
from ...domain.vos.gender import Gender


# 출생 정보 입력 요청입니다. 여기서는 형식만 검사하고, 실제로 있는 날짜인지 같은 업무 규칙은 VO가 검사합니다.
# birth_time은 꼭 보내야 하고, 태어난 시간을 모르면 null입니다.
class CreateBirthProfileRequest(BaseModel):
    # 오류 메시지에 이름과 생년월일이 나오지 않게 합니다.
    model_config = ConfigDict(hide_input_in_errors=True)

    name: str = Field(repr=False)
    birth_date: Annotated[str, StringConstraints(pattern=r"^[0-9]{4}-[0-9]{2}-[0-9]{2}$")] = Field(repr=False)
    birth_time: Annotated[str, StringConstraints(pattern=r"^[0-9]{2}:[0-9]{2}$")] | None = Field(repr=False)
    calendar_type: CalendarType
    is_leap_month: StrictBool
    gender: Gender
