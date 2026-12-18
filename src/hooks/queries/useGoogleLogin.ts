import { useMutation } from "@tanstack/react-query";
import { googleLogin } from "../../api/auth.api";



export function useGoogleLogin() {
    return useMutation({
        mutationFn: googleLogin,
        meta: {
            globalError: false,
        },
    })
}