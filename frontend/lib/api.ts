import type { HeediColor, HeediFace, HeediHand, HeediHat, HeediMood, HeediNeck } from "@/lib/heedi"
import type { ForestRole } from "@/lib/forest-roles"
import type { PersonaId } from "@/lib/personas"

// 백엔드(FastAPI) 주소입니다. 비어 있으면 같은 도메인의 /api 를 사용합니다(로컬 개발).
export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "")

// 관리자의 구글 로그인을 시작하는 백엔드 주소입니다. 화면을 이동해야 하므로 api()로 부르지 않습니다.
export const GOOGLE_LOGIN_URL = `${API_BASE_URL}/api/admin/google`

// 게스트의 구글 로그인·가입 신청을 시작하는 백엔드 주소입니다. 가입 신청이면 ?signup=true를 붙입니다.
export const GUEST_GOOGLE_LOGIN_URL = `${API_BASE_URL}/api/auth/google`

// 백엔드가 실패 응답(4xx/5xx)을 보냈을 때 던지는 에러입니다.
export class ApiError extends Error {
    constructor(public readonly status: number, message: string) {
        super(message)
    }
}

// 모든 백엔드 요청은 이 함수를 거칩니다. body가 있으면 POST, 없으면 GET으로 보냅니다.
// body가 파일(Blob)이면 JSON으로 바꾸지 않고 파일 그대로 보냅니다.
// path 예: "/mail" → `${API_BASE_URL}/api/mail`
export async function api<T>(path: string, body?: unknown): Promise<T> {
    const isFile = body instanceof Blob
    let response: Response

    try {
        response = await fetch(`${API_BASE_URL}/api${path}`, {
            method: body === undefined ? "GET" : "POST",
            // 배포에서는 백엔드 주소가 달라서, 로그인 쿠키를 함께 보내려면 필요합니다.
            credentials: "include",
            headers:
                body === undefined
                    ? undefined
                    : { "Content-Type": isFile ? "application/octet-stream" : "application/json" },
            body: body === undefined ? undefined : isFile ? body : JSON.stringify(body),
        })
    } catch {
        throw new Error("백엔드에 연결할 수 없습니다.")
    }   

    if (!response.ok) {
        const errorBody: { detail?: unknown } | null = await response.json().catch(() => null)
        const detail =
            typeof errorBody?.detail === "string"
                ? errorBody.detail
                : response.status >= 500
                    ? "백엔드에 연결할 수 없습니다. 서버가 실행 중인지 확인하세요."
                    : "요청에 실패했습니다."
        throw new ApiError(response.status, detail)
    }

    try {
        return (await response.json()) as T
    } catch {
        throw new Error("백엔드 응답을 읽을 수 없습니다. API 주소를 확인하세요.")
    }
}

// API 계약: 백엔드 Pydantic 모델(각 기능의 model 파일, 예: backend/auth/model/auth_model.py)과 같은 키를 씁니다.
// /login(게스트)과 /admin/login(관리자)의 요청·응답 모양이 같아서 함께 씁니다.
export type LoginRequest = { email: string; password: string }
// next_path는 로그인한 뒤 갈 페이지로, 백엔드가 정합니다(관리자는 /admin, 1팀은 /forest, 나머지는 /).
export type LoginResponse = { ok: boolean; email: string; is_admin: boolean; next_path: string }
export type MeResponse = { logged_in: boolean; email: string | null; is_admin: boolean }

export type SignupRequest = { name: string; email: string; password: string }
export type SignupResponse = { ok: boolean; needs_email_confirmation: boolean }

export type LogoutResponse = { ok: boolean }

export type PasswordChangeRequest = { current_password: string; new_password: string }
export type PasswordForgotRequest = { email: string }
export type PasswordResetRequest = { access_token: string; password: string }
export type PasswordResponse = { ok: boolean }

export type UserItem = {
    user_id: string
    email: string
    name: string
    status: "pending" | "approved" | "rejected"
    created_at: string
}
export type UserListResponse = { users: UserItem[] }
export type UserStatusRequest = { status: "approved" | "rejected" }
export type UserStatusResponse = { ok: boolean }

export type MailRequest = { email: string; subject: string; message: string }
export type MailResponse = { ok: boolean }
export type InquiryItem = { id: number; email: string; subject: string; message: string; created_at: string; source: "form" | "direct" }
export type InquiryListResponse = { inquiries: InquiryItem[]; total: number; page: number; page_size: number }
export type AdminMailRequest = { to_email: string; subject: string; message: string }
// role은 숲에서 고른 역할 명찰, created_at은 가입 시각, last_sign_in_at은 최근 로그인 시각(ISO)입니다.
export type ContactItem = {
    user_id: string
    email: string
    name: string
    team: string | null
    grade: string
    role: ForestRole | null
    created_at: string
    last_sign_in_at: string | null
}
export type ContactListResponse = { contacts: ContactItem[]; total: number }

export type FeaturePreviewResponse = {
    row_count: number
    column_count: number
    columns: string[]
    preview_rows: string[][]
}
export type FeatureUploadResponse = { file_name: string; size: number; csv_file_name: string | null }

export type HealthResponse = { status: string }

// backend/spokes/workspace/game/adapter/inbound/api/v1/schema/game_schema.py
// 게임공작소의 '지난밤 개발 보고'입니다. report_date는 YYYY-MM-DD입니다.
export type DevReport = { report_date: string; title: string; body: string; created_at: string }
export type DevReportsResponse = { reports: DevReport[] }

// backend/spokes/workspace/forest/adapter/inbound/api/v1/schema/forest_schema.py
// 희디가 지내는 방식(산책, 내 방)입니다. null이면 놓은 자리 근처에서 놉니다.
export type ForestPlace = "wander" | "room"
export type ForestAvatar = {
    user_id: string
    name: string
    // 역할 명찰입니다. null이면 명찰을 달지 않습니다.
    role: ForestRole | null
    color: HeediColor
    // null이면 기분이 랜덤으로 바뀝니다.
    mood: HeediMood | null
    // 꾸미기 템입니다. null이면 그 부위에 아무것도 달지 않습니다.
    hat: HeediHat | null
    face: HeediFace | null
    hand: HeediHand | null
    neck: HeediNeck | null
    task: PersonaId | null
    place: ForestPlace | null
    x: number
    y: number
    // 지금 작은 숲을 열어 두었는지와 마지막 접속 시각(ISO)입니다.
    is_online: boolean
    last_seen_at: string | null
    is_mine: boolean
    // 팀장(관리자)의 아바타인지입니다. 매화숲 가운데 아키텍처방의 주인으로 나옵니다.
    is_lead: boolean
}
// '모두 부르기'를 하는 숲과 장소입니다. 백엔드 forest_schema.py의 ForestScene·ForestSpot과 같아야 합니다.
export type ForestScene = "forest" | "lounge"
export type ForestSpot = ForestTask | "lead" | ForestRole
// 지금 이어지고 있는 '모두 부르기'입니다. name은 부른 사람의 지금 닉네임입니다.
export type ForestCall = { scene: ForestScene; spot: ForestSpot; name: string; created_at: string }
export type ForestResponse = { needs_password_change: boolean; avatars: ForestAvatar[]; calls: ForestCall[] }
// spot이 없으면 그 숲의 '모두 부르기'를 끝냅니다.
export type ForestCallRequest = { scene: ForestScene; spot: ForestSpot | null }
// 페르소나 9개 방 모두 팀원이 맡을 수 있습니다.
export type ForestTask = PersonaId
export type ForestAvatarRequest = {
    // 숲에서 쓸 닉네임(1~12자)입니다. 보내지 않으면 지금 이름을 그대로 둡니다.
    name?: string | null
    role: ForestRole | null
    color: HeediColor
    mood: HeediMood | null
    hat: HeediHat | null
    face: HeediFace | null
    hand: HeediHand | null
    neck: HeediNeck | null
    task: ForestTask | null
    place: ForestPlace | null
}
export type ForestPositionRequest = { x: number; y: number }
export type ForestOkResponse = { ok: boolean }

// backend/seoul/model/allocation_request.py, allocation_result.py
export type AllocationStrategyName = "equal" | "proportional" | "weighted" | "greedy" | "integer_programming" | "genetic"
export type AllocationRequest = {
    year: number
    total_count: number
    min_per_district: number
    max_per_district: number
    strategy: AllocationStrategyName
}
export type DistrictAllocation = {
    district: string
    cctv_count: number
    added_count: number
    current_arrest_rate: number
    expected_arrest_rate: number
}
export type AllocationResponse = {
    year: number
    strategy: AllocationStrategyName
    total_count: number
    min_per_district: number
    max_per_district: number
    current_arrest_rate: number
    expected_arrest_rate: number
    districts: DistrictAllocation[]
}

// backend/spokes/guest/persona/adapter/inbound/api/v1/schema/saju_schema.py
// birth_date는 YYYY-MM-DD(음력이면 음력 날짜 그대로), birth_time은 HH:MM이고 모르면 null입니다.
export type SajuRequest = {
    name: string
    birth_date: string
    birth_time: string | null
    calendar_type: "SOLAR" | "LUNAR"
    // 음력 윤달인지입니다. 양력이면 false입니다.
    is_leap_month: boolean
    gender: "M" | "F"
}
// 저장하기 전에는 profile_id와 created_at이 둘 다 null입니다.
export type SajuResponse = SajuRequest & { profile_id: number | null; created_at: string | null }
