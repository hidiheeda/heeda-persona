from dataclasses import dataclass, field


# 태어난 시각(00:00~23:59)입니다. 시간을 모르면 이 VO를 만들지 않고 None을 씁니다.
@dataclass(frozen=True)
class BirthTime:
    hour: int = field(repr=False)
    minute: int = field(repr=False)

    def __post_init__(self):
        if not (0 <= self.hour <= 23 and 0 <= self.minute <= 59):
            raise ValueError("태어난 시간은 00:00~23:59여야 합니다.")
