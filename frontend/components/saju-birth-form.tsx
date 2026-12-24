"use client";

import { useState, type CSSProperties, type ReactNode, type SubmitEvent } from "react";
import { Poor_Story } from "next/font/google";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import button from "@/assets/heeda/persona/saju/saju-button.webp";
import scroll from "@/assets/heeda/persona/saju/saju-scroll.webp";
import scrollDark from "@/assets/heeda/persona/saju/saju-scroll-dark.webp";
import taegeuk from "@/assets/heeda/persona/saju/saju-taegeuk.webp";
import taegeukDark from "@/assets/heeda/persona/saju/saju-taegeuk-dark.webp";
import { api, type SajuRequest, type SajuResponse } from "@/lib/api";
import { cn } from "@/lib/utils";

type FormValues = {
  name: string;
  year: string;
  month: string;
  day: string;
  calendar_type: SajuRequest["calendar_type"];
  is_leap_month: boolean;
  hour: string;
  minute: string;
  time_unknown: boolean;
  gender: SajuRequest["gender"] | "";
};
type FormErrors = Partial<Record<"name" | "birth_date" | "birth_time" | "gender", string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  year: "",
  month: "",
  day: "",
  calendar_type: "SOLAR",
  is_leap_month: false,
  hour: "",
  minute: "",
  time_unknown: false,
  gender: "",
};

const CALENDARS = [
  { calendar_type: "SOLAR", is_leap_month: false, label: "양력" },
  { calendar_type: "LUNAR", is_leap_month: false, label: "음력(평달)" },
  { calendar_type: "LUNAR", is_leap_month: true, label: "음력(윤달)" },
] as const;
const GENDERS = [
  { value: "M", label: "남성" },
  { value: "F", label: "여성" },
] as const;

const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, index) => String(start + index).padStart(2, "0"));
const MONTHS = range(1, 12);
const DAYS = range(1, 31);
const HOURS = range(0, 23);
const MINUTES = range(0, 59);

// 그림 속 글씨와 어울리는 붓글씨 느낌의 한글 글꼴입니다.
const poorStory = Poor_Story({ weight: "400", subsets: ["latin"] });

// 족자는 다크모드에서도 그림처럼 밝은 종이라서, 이 안에서만 밝은 색 토큰을 씁니다.
const PAPER_THEME = {
  "--background": "#fffdf6",
  "--foreground": "#1c1917",
  "--muted": "#efe6d6",
  "--muted-foreground": "#6b6157",
  "--input": "#776c60",
  "--primary": "#2c4a3e",
  "--primary-foreground": "#ffffff",
  "--destructive": "#b3261e",
  "--scroll": `url(${scroll.src})`,
  "--scroll-dark": `url(${scrollDark.src})`,
  "--button": `url(${button.src})`,
} as CSSProperties;

const FIELD_CLASS =
  "h-9 w-full min-w-0 rounded-md border-[1.5px] border-input bg-background/60 px-2.5 text-base outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive";

// 족자 오른쪽 아래 모서리에 걸친 태극입니다.
const TAEGEUK_CLASS =
  "pointer-events-none absolute right-[calc(20*var(--s))] bottom-[calc(-45*var(--s))] h-auto w-[calc(130*var(--s))] select-none";

const SELECT_CLASS =
  "cursor-pointer appearance-none bg-[url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2012%208%22%3E%3Cpath%20d=%22M0%200h12L6%208z%22%20fill=%22%23554b41%22/%3E%3C/svg%3E)] bg-[length:11px_8px] bg-[position:right_9px_center] bg-no-repeat pr-6";

function checkBirthDate({ year, month, day, calendar_type }: FormValues): string | undefined {
  if (!year || !month || !day) return "생년월일을 모두 입력해 주세요.";
  if (!/^\d{4}$/.test(year) || Number(year) < 1900) return "태어난 해는 1900년 이후 네 자리로 입력해 주세요.";

  // 오늘 날짜는 서울 시각(UTC+9) 기준입니다.
  const today = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
  if (calendar_type === "LUNAR") {
    // 음력은 2월 30일도 있을 수 있어서 양력 날짜로 바꿔 검사하지 않습니다.
    if (Number(day) > 30) return "음력 날짜는 30일까지 있습니다.";
    return year > today.slice(0, 4) ? "생년월일은 오늘 이후일 수 없습니다." : undefined;
  }
  const lastDay = new Date(Date.UTC(Number(year), Number(month), 0)).getUTCDate();
  if (Number(day) > lastDay) return "실제로 없는 날짜입니다.";
  return `${year}-${month}-${day}` > today ? "생년월일은 오늘 이후일 수 없습니다." : undefined;
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "이름을 입력해 주세요.";
  const birthDateError = checkBirthDate(values);
  if (birthDateError) errors.birth_date = birthDateError;
  if (!values.time_unknown && (!values.hour || !values.minute)) {
    errors.birth_time = "태어난 시간을 선택하거나 '시간 모름'을 체크해 주세요.";
  }
  if (!values.gender) errors.gender = "성별을 선택해 주세요.";
  return errors;
}

// 검사를 통과한 입력값을 확정된 요청 스키마(SajuRequest)로 만듭니다.
function toSajuRequest(values: FormValues, gender: SajuRequest["gender"]): SajuRequest {
  return {
    name: values.name.trim(),
    birth_date: `${values.year}-${values.month}-${values.day}`,
    birth_time: values.time_unknown ? null : `${values.hour}:${values.minute}`,
    calendar_type: values.calendar_type,
    is_leap_month: values.is_leap_month,
    gender,
  };
}

// 사주를 볼 사람의 출생 정보를 입력하는 카드입니다.
// 백엔드(POST /saju)가 입력값을 확인해 주는 데까지 됩니다. 저장과 사주 풀이는 아직 없습니다.
export function SajuBirthForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [profile, setProfile] = useState<SajuResponse | null>(null);
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // 값을 고치면 그 항목의 오류와 이전 안내를 지웁니다.
  function update(changes: Partial<FormValues>, field: keyof FormErrors) {
    setValues((current) => ({ ...current, ...changes }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setProfile(null);
    setSubmitError("");
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstField = (["name", "birth_date", "birth_time", "gender"] as const).find((field) => nextErrors[field]);
    setProfile(null);
    setSubmitError("");
    if (firstField || !values.gender) {
      event.currentTarget.querySelector<HTMLElement>(`[data-field="${firstField}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      setProfile(await api<SajuResponse>("/saju", toSajuRequest(values, values.gender)));
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "요청에 실패했습니다.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="saju-form-title"
      style={PAPER_THEME}
      className={cn(poorStory.className, "relative text-foreground scheme-light [-webkit-text-stroke:0.3px] [--s:0.5px] lg:[--s:calc(var(--u)*0.5)]")}
    >
      {/* 족자 그림을 9조각으로 나눠, 내용이 길어지면 막대와 모서리는 그대로 두고 종이만 늘립니다. --s는 족자 그림 1px의 길이입니다. */}
      <div className="border-solid border-transparent [border-width:round(calc(96*var(--s)),1px)_round(calc(98*var(--s)),1px)_round(calc(78*var(--s)),1px)] [border-image:var(--scroll)_96_98_78_fill] dark:[border-image-source:var(--scroll-dark)]">
        <div className="flex flex-col gap-2.5 py-1 lg:max-h-[calc(100cqh-174*var(--s))] lg:min-h-[calc(270*var(--u))] lg:justify-center lg:overflow-x-hidden lg:overflow-y-auto">
          <h1 id="saju-form-title" className="text-center text-4xl font-bold">
            사주팔자 정보
          </h1>

          {/* 보내는 동안에는 값을 고치거나 다시 보낼 수 없습니다. */}
          <fieldset disabled={submitting} className="contents">
            <Field legend="이름" id="saju-name" error={errors.name}>
              <input
                data-field="name"
                type="text"
                aria-labelledby="saju-name"
                aria-describedby="saju-name-error"
                aria-invalid={Boolean(errors.name)}
                placeholder="이름을 입력해 주세요"
                maxLength={50}
                value={values.name}
                onChange={(event) => update({ name: event.target.value }, "name")}
                className={FIELD_CLASS}
              />
            </Field>

            <Field legend="생년월일" id="saju-birth-date" error={errors.birth_date}>
              <div className="grid grid-cols-[1.3fr_1fr_1fr] gap-2">
                <input
                  data-field="birth_date"
                  type="text"
                  inputMode="numeric"
                  aria-label="태어난 해"
                  aria-describedby="saju-birth-date-error"
                  aria-invalid={Boolean(errors.birth_date)}
                  placeholder="YYYY"
                  maxLength={4}
                  value={values.year}
                  onChange={(event) => update({ year: event.target.value.replace(/\D/g, "") }, "birth_date")}
                  className={FIELD_CLASS}
                />
                <NumberSelect
                  label="태어난 월"
                  placeholder="MM"
                  options={MONTHS}
                  value={values.month}
                  invalid={Boolean(errors.birth_date)}
                  onChange={(month) => update({ month }, "birth_date")}
                />
                <NumberSelect
                  label="태어난 일"
                  placeholder="DD"
                  options={DAYS}
                  value={values.day}
                  invalid={Boolean(errors.birth_date)}
                  onChange={(day) => update({ day }, "birth_date")}
                />
              </div>
              <div role="radiogroup" aria-label="양력·음력" className="flex flex-wrap gap-x-3 gap-y-1.5">
                {CALENDARS.map(({ label, ...calendar }) => (
                  <label key={label} className="flex cursor-pointer items-center gap-1 text-base whitespace-nowrap">
                    <input
                      type="radio"
                      name="calendar"
                      checked={
                        values.calendar_type === calendar.calendar_type && values.is_leap_month === calendar.is_leap_month
                      }
                      onChange={() => update(calendar, "birth_date")}
                      className="size-4 accent-primary"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </Field>

            <Field legend="태어난 시간" id="saju-birth-time" error={errors.birth_time}>
              <div className="grid grid-cols-[1fr_1fr_auto] items-center gap-2">
                <NumberSelect
                  field="birth_time"
                  label="태어난 시"
                  placeholder="시"
                  options={HOURS}
                  value={values.hour}
                  invalid={Boolean(errors.birth_time)}
                  disabled={values.time_unknown}
                  onChange={(hour) => update({ hour }, "birth_time")}
                />
                <NumberSelect
                  label="태어난 분"
                  placeholder="분"
                  options={MINUTES}
                  value={values.minute}
                  invalid={Boolean(errors.birth_time)}
                  disabled={values.time_unknown}
                  onChange={(minute) => update({ minute }, "birth_time")}
                />
                <label className="flex w-fit cursor-pointer items-center gap-1 text-base whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={values.time_unknown}
                    onChange={(event) => update({ time_unknown: event.target.checked, hour: "", minute: "" }, "birth_time")}
                    className="size-4 accent-primary"
                  />
                  시간 모름
                </label>
              </div>
            </Field>

            <Field legend="성별" id="saju-gender" error={errors.gender}>
              <div
                role="radiogroup"
                aria-labelledby="saju-gender"
                aria-describedby="saju-gender-error"
                className={cn(
                  "grid grid-cols-2 overflow-hidden rounded-md border-[1.5px] bg-background/60",
                  errors.gender ? "border-destructive" : "border-input",
                )}
              >
                {GENDERS.map(({ value, label }, index) => (
                  <label
                    key={value}
                    className="flex h-9 cursor-pointer items-center justify-center text-base transition-colors not-first:border-l-[1.5px] not-first:border-input hover:bg-muted has-checked:bg-primary has-checked:font-semibold has-checked:text-primary-foreground has-focus-visible:ring-2 has-focus-visible:ring-primary/50 has-focus-visible:ring-inset"
                  >
                    <input
                      data-field={index === 0 ? "gender" : undefined}
                      type="radio"
                      name="gender"
                      checked={values.gender === value}
                      onChange={() => update({ gender: value }, "gender")}
                      className="sr-only"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </Field>

            <button
              type="submit"
              className="flex h-12 shrink-0 cursor-pointer items-center justify-center gap-1 border-x-[22px] border-y-0 border-solid border-transparent text-lg text-[#fbf3e2] transition outline-none [border-image:var(--button)_0_60_fill/0_42px] hover:scale-[1.02] hover:brightness-125 focus-visible:ring-3 focus-visible:ring-primary/50 motion-reduce:hover:scale-100"
            >
              사주 풀이 시작하기
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>
          </fieldset>
          <p role="status" className="text-center text-sm break-keep text-muted-foreground empty:hidden">
            {profile && `${profile.name}님의 정보를 확인했어요. 사주 풀이는 아직 준비 중입니다.`}
          </p>
          <p role="alert" className="text-center text-sm break-keep text-destructive empty:hidden">
            {submitError}
          </p>
        </div>
      </div>
      <Image src={taegeuk} alt="" className={cn(TAEGEUK_CLASS, "dark:hidden")} />
      <Image src={taegeukDark} alt="" className={cn(TAEGEUK_CLASS, "hidden drop-shadow-[0_0_10px_#7df0cf] dark:block")} />
    </form>
  );
}

function Field({ legend, id, error, children }: { legend: string; id: string; error?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span id={id} className="text-base leading-tight font-bold">
        {legend}
      </span>
      {children}
      <p id={`${id}-error`} role="alert" className="text-sm leading-tight break-keep text-destructive empty:hidden">
        {error}
      </p>
    </div>
  );
}

function NumberSelect({
  field,
  label,
  placeholder,
  options,
  value,
  invalid,
  disabled,
  onChange,
}: {
  field?: string;
  label: string;
  placeholder: string;
  options: string[];
  value: string;
  invalid: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <select
      data-field={field}
      aria-label={label}
      aria-invalid={invalid}
      disabled={disabled}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={cn(FIELD_CLASS, SELECT_CLASS, !value && "text-muted-foreground")}
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
