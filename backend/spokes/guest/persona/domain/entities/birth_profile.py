from dataclasses import dataclass
from datetime import datetime

from ..vos.birth_date import BirthDate
from ..vos.birth_time import BirthTime
from ..vos.gender import Gender
from ..vos.person_name import PersonName


# 사주를 볼 사람의 출생 정보입니다. profile_id와 created_at은 저장하기 전에는 None입니다.
@dataclass(eq=False)
class BirthProfile:
    name: PersonName
    birth_date: BirthDate
    birth_time: BirthTime | None
    gender: Gender
    profile_id: int | None = None
    created_at: datetime | None = None

    # 값이 달라도 profile_id가 같으면 같은 출생 정보입니다. 저장하기 전에는 자기 자신하고만 같습니다.
    def __eq__(self, other: object) -> bool:
        if not isinstance(other, BirthProfile):
            return NotImplemented
        if self.profile_id is None:
            return self is other
        return self.profile_id == other.profile_id

    # 저장하면서 profile_id가 생기면 해시가 바뀌므로 set이나 dict의 키로 쓰지 못하게 합니다.
    __hash__ = None
