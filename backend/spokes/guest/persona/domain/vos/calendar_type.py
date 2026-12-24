from enum import StrEnum


# 생년월일이 양력인지 음력인지입니다.
class CalendarType(StrEnum):
    SOLAR = "SOLAR"
    LUNAR = "LUNAR"
