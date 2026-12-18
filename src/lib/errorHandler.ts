
type ErrorListener = (message: string) => void;

let errorListener: ErrorListener | null = null;

export const setErrorListener = (listener: ErrorListener) => {
    errorListener = listener;
};

export const showGlobalError = (message: string) => {
    errorListener?.(message);
};

export const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error) {
        return error.message;
    }

    return "알 수 없는 오류가 발생했습니다.";
};
