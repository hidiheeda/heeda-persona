from pydantic import BaseModel


# 기둥 하나입니다. 십신은 일간 기준이고, 일주의 stem_ten_god은 자기 자신이라 "일간"입니다.
class PillarDto(BaseModel):
    korean: str
    hanja: str
    stem_ten_god: str
    branch_ten_god: str


# 태어난 시간을 모르면 hour가 null입니다.
class PillarsDto(BaseModel):
    year: PillarDto
    month: PillarDto
    day: PillarDto
    hour: PillarDto | None


# 오행별 글자 수입니다. 합계는 8이고, 태어난 시간을 모르면 6입니다.
class ElementCountsDto(BaseModel):
    wood: int
    fire: int
    earth: int
    metal: int
    water: int


class SajuOutputDto(BaseModel):
    pillars: PillarsDto
    element_counts: ElementCountsDto
    # 태어난 시간에 따라 사주가 달라지는 날인데 시간을 몰라서, 낮 12시로 가정해 계산했으면 true입니다.
    is_noon_assumed: bool
