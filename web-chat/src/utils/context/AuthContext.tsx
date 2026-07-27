import { createContext } from "react";

type AuthContextType = {
    user?: any;
    updateAuthUser: (data: any) => void;
}

export const AuthContext = createContext<AuthContextType>({
    updateAuthUser: () => {}
})