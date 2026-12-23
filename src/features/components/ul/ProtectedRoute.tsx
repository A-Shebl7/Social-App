import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({
    children,
}: {
    children: React.ReactNode;
}) {
    const isToken = localStorage.getItem(`userToken`);

    const returnedValue = isToken ? children : <Navigate to={`/`}></Navigate>;

    return returnedValue;
    // if(isToken)
    //     return children
    // else
    //     return <Navigate to={`/`}></Navigate>
}
