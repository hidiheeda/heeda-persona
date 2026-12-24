from dataclasses import dataclass, field
from datetime import date, datetime, timedelta, timezone

from .calendar_type import CalendarType

# 한국은 서머타임이 없어서 서울 시각은 늘 UTC+9입니다.
SEOUL = timezone(timedelta(hours=9), "Asia/Seoul")
MIN_YEAR = 1900


# 양력 또는 음력 생년월일입니다. 로그에 남지 않게 repr과 오류 메시지에 값을 넣지 않습니다.
# 음력은 2월 30일도 있을 수 있어서 date로 바꾸거나 검증하지 않습니다.
# 그해에 그 윤달이나 음력 30일이 실제로 있었는지는 만세력 변환 단계에서 검증합니다.
@dataclass(frozen=True)
class BirthDate:
    year: int = field(repr=False)
    month: int = field(repr=False)
    day: int = field(repr=False)
    calendar_type: CalendarType
    is_leap_month: bool = False

    def __post_init__(self):
        if self.year < MIN_YEAR:
            raise ValueError("태어난 해는 1900년 이상이어야 합니다.")
        if self.calendar_type == CalendarType.SOLAR:
            self._check_solar()
        else:
            self._check_lunar()

    def _check_solar(self) -> None:
        if self.is_leap_month:
            raise ValueError("양력에는 윤달이 없습니다.")
        try:
            solar_date = date(self.year, self.month, self.day)
        except ValueError:
            # 원래 오류에는 날짜 값이 들어 있을 수 있어서 이어 붙이지 않습니다.
            raise ValueError("실제로 없는 양력 날짜입니다.") from None
        if solar_date > datetime.now(SEOUL).date():
            raise ValueError("생년월일은 오늘 이후일 수 없습니다.")

    def _check_lunar(self) -> None:
        if not 1 <= self.month <= 12:
            raise ValueError("음력 월은 1~12여야 합니다.")
        if not 1 <= self.day <= 30:
            raise ValueError("음력 일은 1~30이어야 합니다.")
