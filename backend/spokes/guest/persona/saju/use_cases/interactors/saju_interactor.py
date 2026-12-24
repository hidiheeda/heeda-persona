from fastapi import HTTPException
from pysaju import InvalidInputError, ThreePillars, calculate_four_pillars, get_element_counts, lunar_to_solar

from ....domain.vos.birth_date import BirthDate
from ....domain.vos.calendar_type import CalendarType
from ....use_cases.dtos.create_birth_profile_request import CreateBirthProfileRequest
from ....use_cases.interactors.birth_profile_service import BirthProfileService
from ..dtos.saju_output_dto import ElementCountsDto, PillarDto, PillarsDto, SajuOutputDto


class SajuInteractor:

    # 날짜는 자정에 바뀌는 것으로 계산합니다(23시대 출생도 달력 날짜 그대로).
    @staticmethod
    def calculate(request: CreateBirthProfileRequest) -> SajuOutputDto:
        # 이름, 날짜, 시간의 업무 규칙을 검사합니다. 어긋나면 422입니다.
        BirthProfileService.create_birth_profile(request)

        year, month, day = SajuInteractor._to_solar(request)
        hour = minute = None
        if request.birth_time is not None:
            hour, minute = map(int, request.birth_time.split(":"))

        is_noon_assumed = False
        # pysaju의 오류 메시지에는 생년월일이 들어 있어서 그대로 내보내지 않습니다.
        try:
            try:
                saju = calculate_four_pillars(year, month, day, hour, minute)
            except InvalidInputError:
                if hour is not None:
                    raise
                # 절기가 바뀌는 날이나 서머타임 기간은 시간을 모르면 사주가 정해지지 않아 낮 12시로 가정합니다.
                saju = calculate_four_pillars(year, month, day, 12, 0)
                is_noon_assumed = True
        except InvalidInputError:
            raise HTTPException(status_code=422, detail="사주를 계산할 수 없는 출생 정보입니다.") from None
        return SajuInteractor._to_output(saju, is_noon_assumed)

    @staticmethod
    def _to_solar(request: CreateBirthProfileRequest) -> tuple[int, int, int]:
        year, month, day = map(int, request.birth_date.split("-"))
        if request.calendar_type == CalendarType.SOLAR:
            return year, month, day
        try:
            solar = lunar_to_solar(year, month, day, leap_month=request.is_leap_month)
        except InvalidInputError:
            raise HTTPException(status_code=422, detail="실제로 없는 음력 날짜입니다.") from None
        # 음력은 양력으로 바꾼 뒤에야 오늘 이후인지 알 수 있습니다.
        try:
            BirthDate(solar.year, solar.month, solar.day, CalendarType.SOLAR)
        except ValueError as error:
            raise HTTPException(status_code=422, detail=str(error)) from None
        return solar.year, solar.month, solar.day

    @staticmethod
    def _to_output(saju, is_noon_assumed: bool) -> SajuOutputDto:
        def to_pillar(position: str) -> PillarDto | None:
            pillar = getattr(saju, position)
            if pillar is None:
                return None
            ten_god = getattr(saju.ten_gods, position)
            return PillarDto(
                korean=pillar.korean,
                hanja=pillar.hanja,
                stem_ten_god=ten_god.stem,
                branch_ten_god=ten_god.branch,
            )

        # 낮 12시는 가정일 뿐이므로 시주는 보여 주지 않고, 오행도 연·월·일주의 여섯 글자만 셉니다.
        if is_noon_assumed:
            hour_pillar = None
            counts = get_element_counts(ThreePillars(saju.year, saju.month, saju.day))
        else:
            hour_pillar = to_pillar("hour")
            counts = saju.element_counts
        return SajuOutputDto(
            pillars=PillarsDto(
                year=to_pillar("year"), month=to_pillar("month"), day=to_pillar("day"), hour=hour_pillar
            ),
            element_counts=ElementCountsDto(
                wood=counts.wood, fire=counts.fire, earth=counts.earth, metal=counts.metal, water=counts.water
            ),
            is_noon_assumed=is_noon_assumed,
        )
