import { Button, Label, TextInput } from "flowbite-react";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IoEyeOffOutline, IoEyeOutline, IoKeyOutline } from "react-icons/io5";
import { ImSpinner } from "react-icons/im";
import { toast } from "react-toastify";
import { changePassword } from "./api/change-password.api";
import { changePassScheme, type ChangePassDataType } from "./schema/ChangePass.scheme";
import { authContext } from "../context/AuthContext";

export default function Settings() {
    const context = useContext(authContext)
    if (!context)
        throw new Error(`Settings must be provided in context`)
    const { setLogin } = context

    const [isLoadin, setLoading] = useState(false);
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showRe, setShowRe] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm<ChangePassDataType>({
        resolver: zodResolver(changePassScheme),
        mode: "onChange",
        defaultValues: {
            password: "",
            newPassword: "",
            rePassword: "",
        },
    });

    async function onSubmit(data: ChangePassDataType) {
        setLoading(true);

        try {
            const payload = await changePassword({
                password: data.password,
                newPassword: data.newPassword,
            });

            // the API returns a refreshed token, so keep the session alive with it
            const newToken = payload?.data?.token;
            if (newToken) {
                localStorage.setItem(`userToken`, newToken);
                setLogin(newToken);
            }

            toast.success(`Password updated successfully`);
            reset();
        } catch (error: any) {
            toast.error(error.response?.data?.message ?? "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    const inputTheme = {
        field: {
            input: { colors: { gray: `bg-slate-50!  text-gray-900!` } },
        },
    };

    return (
        <div className="mx-auto my-4 max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <IoKeyOutline size={20} />
                </span>
                <div>
                    <h1 className="text-xl font-extrabold text-slate-900">Change Password</h1>
                    <p className="text-sm text-slate-500">
                        Keep your account secure by using a strong password.
                    </p>
                </div>
            </div>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex w-full mx-auto flex-col gap-2 justify-center"
            >

                <div>
                    <div className="block">
                        <Label color="black" htmlFor="password">
                            Current password
                        </Label>
                    </div>
                    <div className="relative [&_input]:pe-10">
                        <TextInput
                            placeholder="Enter current password"
                            theme={inputTheme}
                            id="password"
                            {...register("password")}
                            type={showCurrent ? `text` : `password`}
                            shadow
                        />
                        <button
                            type="button"
                            onClick={() => setShowCurrent(!showCurrent)}
                            className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-slate-500 hover:text-[#00298d]"
                        >
                            {showCurrent ? <IoEyeOffOutline size={20} /> : <IoEyeOutline size={20} />}
                        </button>
                    </div>
                    {errors.password && (
                        <div
                            className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
                            role="alert"
                        >
                            <span className="font-medium">{errors.password?.message}</span>
                        </div>
                    )}
                </div>


                <div>
                    <div className="block">
                        <Label color="black" htmlFor="newPassword">
                            New password
                        </Label>
                    </div>
                    <div className="relative [&_input]:pe-10">
                        <TextInput
                            placeholder="Enter new password"
                            theme={inputTheme}
                            id="newPassword"
                            {...register("newPassword")}
                            type={showNew ? `text` : `password`}
                            shadow
                        />
                        <button
                            type="button"
                            onClick={() => setShowNew(!showNew)}
                            className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-slate-500 hover:text-[#00298d]"
                        >
                            {showNew ? <IoEyeOffOutline size={20} /> : <IoEyeOutline size={20} />}
                        </button>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                        At least 8 characters with uppercase, lowercase, number, and special character.
                    </p>
                    {errors.newPassword && (
                        <div
                            className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
                            role="alert"
                        >
                            <span className="font-medium">{errors.newPassword?.message}</span>
                        </div>
                    )}
                </div>


                <div>
                    <div className="block">
                        <Label color="black" htmlFor="rePassword">
                            Confirm new password
                        </Label>
                    </div>
                    <div className="relative [&_input]:pe-10">
                        <TextInput
                            placeholder="Re-enter new password"
                            theme={inputTheme}
                            id="rePassword"
                            {...register("rePassword")}
                            type={showRe ? `text` : `password`}
                            shadow
                        />
                        <button
                            type="button"
                            onClick={() => setShowRe(!showRe)}
                            className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-slate-500 hover:text-[#00298d]"
                        >
                            {showRe ? <IoEyeOffOutline size={20} /> : <IoEyeOutline size={20} />}
                        </button>
                    </div>
                    {errors.rePassword && (
                        <div
                            className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
                            role="alert"
                        >
                            <span className="font-medium">{errors.rePassword?.message}</span>
                        </div>
                    )}
                </div>

                <Button
                    className="bg-[#00298d]! my-3 cursor-pointer"
                    type="submit"
                    disabled={isLoadin || !isValid}
                >
                    {isLoadin ? <ImSpinner className="animate-spin" /> : `Update password`}
                </Button>
            </form>
        </div>
    );
}
