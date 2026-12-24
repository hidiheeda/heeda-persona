from dataclasses import dataclass, field


# 앞뒤 공백을 뺀 1~50자의 이름입니다. 로그에 남지 않게 repr과 오류 메시지에 값을 넣지 않습니다.
@dataclass(frozen=True)
class PersonName:
    value: str = field(repr=False)

    def __post_init__(self):
        value = self.value.strip()
        if not 1 <= len(value) <= 50:
            raise ValueError("이름은 1~50자여야 합니다.")
        object.__setattr__(self, "value", value)
