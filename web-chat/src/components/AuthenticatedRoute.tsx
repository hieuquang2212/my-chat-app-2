import type React from "react";
import type { FC } from "react";
import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../utils/hooks/useAuth";

export const AuthenticatedRoute: FC<React.PropsWithChildren> = ({
    children
}) => {
    const location = useLocation();
    const { user, loading } = useAuth();
    
    if (loading) {
        return <div>Loading</div>
    }
    if (user) {
        return <>{children}</>
    }

    return <Navigate to="/login" state={{ from: location }} replace />;
}