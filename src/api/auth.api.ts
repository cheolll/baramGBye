
import type { ApiResponse } from "../types/api";
import type { LoginData } from "../types/auth";
import { gasRequest } from "./client";

export const googleLogin = async (
    credential: string
): Promise<ApiResponse<LoginData>> => {
    return gasRequest<LoginData>("googleLogin", {
        credential,
    });
};
