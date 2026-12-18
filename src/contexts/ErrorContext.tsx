
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import { setErrorListener } from "../lib/errorHandler";


interface ErrorContextType {
    error: string | null;
    showError: (message: string) => void;
    clearError: () => void;
}

const ErrorContext = createContext<ErrorContextType | null>(null);

interface ErrorProviderProps {
    children: ReactNode;
}

export const ErrorProvider = ({ children }: ErrorProviderProps) => {
    const [error, setError] = useState<string | null>(null);

    const showError = (message: string) => {
        setError(message);
    };

    const clearError = () => {
        setError(null);
    };

    useEffect(() => {
        setErrorListener(showError);

        return () => {
            setErrorListener(() => {});
        };
    }, []);

    return (
        <ErrorContext.Provider value={{ error, showError, clearError }}>
            {children}
        </ErrorContext.Provider>
    );
};

export const useError = () => {
    const context = useContext(ErrorContext);

    if (!context) {
        throw new Error("useError는 ErrorProvider 내부에서 사용해야 합니다.");
    }

    return context;
};
