import React, {
    createContext,
    useState,
    type Dispatch,
    type SetStateAction,
} from "react";

type UserData = {
    _id: string;
    username: string;
    email: string;
    photo?: string;
};

type PageProps = {
    isLogin: null | string;
    setLogin: Dispatch<SetStateAction<string | null>>;
    setUser: Dispatch<SetStateAction<UserData | null>>;
    user: null | UserData;
};
export const authContext = createContext<PageProps | null>(null);

export default function AuthContextProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    // lazy inilazation
    const [isLogin, setLogin] = useState<string | null>(() =>
        localStorage.getItem(`userToken`),
    );
    const [user, setUser] = useState<null | UserData>(() => {
        const savedData = localStorage.getItem(`userData`)
        return savedData ? JSON.parse(savedData) : null
    });

    return (
        <authContext.Provider value={{ isLogin, setLogin, user, setUser }}>
            {children}
        </authContext.Provider>
    );
}
