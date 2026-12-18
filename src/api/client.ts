
import type { ApiResponse } from "../types/api";

const GAS_URL = import.meta.env.VITE_GAS_WEB_APP_URL;

export const gasRequest = async <T>(
    action: string,
    params: Record<string, string>
): Promise<ApiResponse<T>> => {
    if (!GAS_URL) {
        throw new Error("GAS URL이 설정되지 않았습니다.");
    }

    console.log("요청 action:", action);
    console.log("요청 params:", params);

    const response = await fetch(GAS_URL, {
        method: "POST",
        headers: {
            "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
            action,
            ...params,
        }),
    });

    if (!response.ok) {
        throw new Error(`서버 오류: ${response.status}`);
    }

    const result = await response.json() as ApiResponse<T>;

    if (!result.success) {
        throw new Error(result.message || "요청 처리에 실패했습니다.");
    }

    return result;
};
