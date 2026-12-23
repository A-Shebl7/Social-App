import React from "react";
import { Navigate } from "react-router-dom";

export default function MainRouting({
    children,
}: {
    children: React.ReactNode;
}) {
    const isToken = localStorage.getItem(`userToken`);

    const returnedValue = isToken ? <Navigate to={`/Feed`}></Navigate> : children
    return returnedValue;
    // if(isToken)
    //     return children
    // else
    //     return <Navigate to={`/`}></Navigate>
}
