import { createContext, useState, type ReactNode } from 'react';

type  User = {
    email: string;
}

type AuthContextType = {
    user: User | null;
    login: (email:string) => void;
    logout: () => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);

type AuthProviderProps = {
    children: ReactNode;
};

export default function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser ] = useState<User | null>(null);

    const login = (email: string) => {
        setUser({ email });
    };

    const logout = () => {
        setUser(null);
    };

    return(
        <AuthContext.Provider
            value={{
                user,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}