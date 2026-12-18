import {createContext, useContext, useState, type ReactNode } from "react";


interface AuthContextType {
    userId: string | null;
    login: (userId: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);


interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider =({children} : AuthProviderProps) => {
    const [userId , setUserId] = useState<string | null>(() => {
        return localStorage.getItem("userId");
    })

    const login = (userId: string) => {
        localStorage.setItem("userId" , userId);
        setUserId(userId);
    }

    const logout = () => {
        localStorage.removeItem("userId");
        setUserId(null);
    }

    return (
        <AuthContext.Provider value={{userId, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}


export const useAuth = () => {
    const context = useContext(AuthContext);

    if(!context) throw new Error("useAuth는 AuthProvider 내부에서 사용해야 합니다.");

    return context;
}