
import { useEffect, useRef, useState } from "react";
import "./LoginPage.css";

import { useGoogleLogin } from "../hooks/queries/useGoogleLogin";
import { useAuth } from "../contexts/AuthContext";

const LoginPage = () => {
    const googleButtonRef = useRef<HTMLDivElement>(null);

    const { mutate: loginMutate } = useGoogleLogin();
    const { login } = useAuth();

    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    useEffect(() => {
        let timer: number | undefined;

        const initializeGoogleLogin = () => {
            if (!window.google || !googleButtonRef.current) return false;

            window.google.accounts.id.initialize({
                client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,

                callback: (response) => {
                    setErrorMessage(null);

                    loginMutate(response.credential, {
                        onSuccess: (result) => {
                            if (!result.data) {
                                setErrorMessage("사용자 정보가 없습니다.");
                                return;
                            }

                            const { userId, isNewUser } = result.data;

                            login(userId);

                            if (isNewUser) {
                            }
                        },

                        onError: (error) => {
                            console.error("Login error:", error);

                            setErrorMessage(
                                error instanceof Error
                                    ? error.message
                                    : "로그인 중 오류가 발생했습니다."
                            );
                        },
                    });
                },
            });

            window.google.accounts.id.renderButton(
                googleButtonRef.current,
                {
                    theme: "filled_black",
                    size: "large",
                    width: 320,
                    text: "signin_with",
                    shape: "pill",
                }
            );

            return true;
        };

        if (!initializeGoogleLogin()) {
            timer = window.setInterval(() => {
                if (initializeGoogleLogin()) {
                    if (timer !== undefined) {
                        window.clearInterval(timer);
                    }
                }
            }, 100);
        }

        return () => {
            if (timer !== undefined) {
                window.clearInterval(timer);
            }
        };
    }, [loginMutate, login]);

    return (
        <main className="login-page">
            <section className="login-card">
                <div className="login-logo">BaramGBYE</div>

                <p className="login-subtitle">
                    바람의나라: 연 샷 스펙
                </p>

                <h1>
                    문파원의 스펙을
                    <br />
                    한눈에 확인하세요.
                </h1>

                <p className="login-description">
                    구글 계정으로 로그인하고
                    <br />
                    나의 캐릭터 스펙을 등록해 보세요.
                </p>

                <div className="google-button">
                    <div ref={googleButtonRef} />
                </div>

                {errorMessage && (
                    <p className="login-error">
                        {errorMessage}
                    </p>
                )}

                <p className="login-footer">
                    로그인하면 서비스 이용약관 및 개인정보 처리방침에 동의한 것으로 간주됩니다.
                </p>
            </section>
        </main>
    );
};

export default LoginPage;
