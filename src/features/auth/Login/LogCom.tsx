import { Button, Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { MdAlternateEmail } from "react-icons/md";
import { PiKeyLight } from "react-icons/pi";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useState } from "react";
import { ImSpinner } from "react-icons/im";
import { toast } from "react-toastify";
import { LogScheme, type LogDataType } from "./scheme/Log.scheme";
import { signin } from "./api/Login.api";
import { useNavigate } from "react-router-dom";
import { authContext } from "../../../context/AuthContext";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
export default function LogCom() {
  const [isLoadin, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  // const [isLogin, setLogin] = useState<null|string>(null);
  const context = useContext(authContext);
  if (!context) throw new Error(``);
  const { isLogin, setLogin, setUser } = context;
  // console.log(isLogin);


  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LogDataType>({
    resolver: zodResolver(LogScheme),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: LogDataType) {
    // console.log(data);
    setLoading(true);

    try {
      // const payload = await signup(data);
      const payload = await signin(data);

      //  console.log(payload);

      if (payload.success) {
        toast.success(`Successful Login`);
        localStorage.setItem(`userToken`, payload.data.token)
        localStorage.setItem(`userData`, JSON.stringify(payload.data.user))
        setLogin(payload.data.token);
        navigate(`/feed`);
        setUser(payload.data.user)
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  // schema obj register

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full mx-auto flex-col gap-2 justify-center "
    >
      {/* the email section       */}

      <div>
        <div className=" block">
          <Label color="black" htmlFor="email">
            Email:
          </Label>
        </div>
        <TextInput
          placeholder="Email address"
          icon={MdAlternateEmail}
          {...register("email")}
          theme={{
            field: {
              input: { colors: { gray: `bg-slate-50!  text-gray-900!` } },
            },
          }}
          id="email"
          type="email"
          shadow
        />
        {errors.email && (
          <div
            className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
            role="alert"
          >
            <span className="font-medium">{errors.email?.message}</span>
          </div>
        )}
      </div>

      {/* the password section  */}

      <div>
        <div className=" block">
          <Label color="black" htmlFor="password">
            Password:
          </Label>
        </div>
        <div className="relative [&_input]:pe-10">
          <TextInput
            icon={PiKeyLight}
            placeholder="Password"
            theme={{
              field: {
                input: { colors: { gray: `bg-slate-50!  text-gray-900!` } },
              },
            }}
            id="password"
            {...register("password")}
            type={showPassword ? `text` : `password`}
            shadow
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-slate-500 hover:text-[#00298d]"
          >
            {showPassword ? <IoEyeOffOutline size={20} /> : <IoEyeOutline size={20} />}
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


      <Button
        className="bg-[#00298d]! my-3 cursor-pointer"
        type="submit"
        disabled={isLoadin}
      >
        {isLoadin ? <ImSpinner className="animate-spin" /> : `Login`}
      </Button>

      <button
        type="button"
        className="mx-auto cursor-pointer text-sm font-medium text-[#00298d] hover:underline"
      >
        Forgot password?
      </button>
    </form>
  );
}
