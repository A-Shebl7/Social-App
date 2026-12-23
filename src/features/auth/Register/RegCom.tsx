import { Button, Label, TextInput, Select } from "flowbite-react";
import { useForm } from "react-hook-form";
import { IoEyeOffOutline, IoEyeOutline, IoPersonOutline } from "react-icons/io5"; import { MdAlternateEmail } from "react-icons/md";
import { PiKeyLight } from "react-icons/pi";
import { CiCalendar } from "react-icons/ci";
import { BsGenderAmbiguous } from "react-icons/bs";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerScheme, type registerDataType } from "./schema/Reg.scheme";
import { signup } from "./api/register.api";
import { useState } from "react";
import { ImSpinner } from "react-icons/im";
import { toast } from "react-toastify";

export default function RegCom({ onSuccess }: { onSuccess: () => void }) {
  const [isLoadin, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<registerDataType>({
    resolver: zodResolver(registerScheme),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      username: "",
    },
  });

  // type RegisterData = {
  //   name: string;
  //   email: string;
  //   password: string;
  //   rePassword: string;
  //   dateOfBirth: string;
  //   gender: "female" | "male";
  // };

  async function onSubmit(data: registerDataType) {
    // console.log(data);
    setLoading(true);

    try {
      const { username, ...rest } = data;
      const payload = await signup(username ? data : rest);

      //  console.log(payload);

      if (payload.success) {
        toast.success(`Account Created`);
        onSuccess();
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
      {/* the name section       */}

      <div>
        <div className=" block">
          <Label color="black" htmlFor="name">
            Name:
          </Label>
        </div>
        <TextInput
          icon={IoPersonOutline}
          theme={{
            field: {
              input: { colors: { gray: `bg-slate-50!  text-gray-900!` } },
            },
          }}
          id="name"
          {...register("name")}
          // ,{required:`name is required`,minLength:{value:3,message:`minimum 3 character`},maxLength:{value:24,message:`maximum 24 character`}}
          type="text"
          shadow
          placeholder="Full name"
        />

        {errors.name && (
          <div
            className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
            role="alert"
          >
            <span className="font-medium">{errors.name?.message}</span>
          </div>
        )}
      </div>

      {/* the username section */}
      <div>
        <div className="block">
          <Label color="black" htmlFor="username">
            Username:
          </Label>
        </div>
        <TextInput
          icon={MdAlternateEmail}
          theme={{
            field: {
              input: { colors: { gray: `bg-slate-50!  text-gray-900!` } },
            },
          }}
          id="username"
          {...register("username")}
          type="text"
          shadow
          placeholder="Username (optional)"
        />
      </div>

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

      {/* the date birth  */}

      <div>
        <div className=" block">
          <Label color="black" htmlFor="dateOfBirth">
            Date Of Birth
          </Label>
        </div>
        <TextInput
          icon={CiCalendar}
          theme={{
            field: {
              input: { colors: { gray: `bg-slate-50!  text-gray-900!` } },
            },
          }}
          id="dateOfBirth"
          {...register("dateOfBirth")}
          type="date"
          shadow
        />
        {errors.dateOfBirth && (
          <div
            className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
            role="alert"
          >
            <span className="font-medium">{errors.dateOfBirth?.message}</span>
          </div>
        )}
      </div>

      {/* the gender section */}

      <div>
        <div className=" block">
          <Label color="black" htmlFor="gender">
            Gender
          </Label>
        </div>
        <Select
          icon={BsGenderAmbiguous}
          id="gender"
          {...register("gender")}
          theme={{
            field: {
              select: { colors: { gray: `bg-slate-50!  text-gray-900!` } },
            },
          }}
        >
          <option value="">Select gender</option>
          <option value="male">male</option>
          <option value="female">female</option>
        </Select>
        {errors.gender && (
          <div
            className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
            role="alert"
          >
            <span className="font-medium">{errors.gender?.message}</span>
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
      {/* the rePassword section */}

      <div>
        <div className=" block">
          <Label color="black" htmlFor="repeat-password">
            Repassword:
          </Label>
        </div>
        <div className="relative [&_input]:pe-10">
          <TextInput
            icon={PiKeyLight}
            placeholder="RePassword"
            theme={{
              field: {
                input: { colors: { gray: `bg-slate-50!  text-gray-900!` } },
              },
            }}
            id="repeat-password"
            {...register("rePassword")}
            type={showRePassword ? `text` : `password`}
            shadow
          />
          <button
            type="button"
            onClick={() => setShowRePassword(!showRePassword)}
            className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-slate-500 hover:text-[#00298d]"
          >
            {showRePassword ? <IoEyeOffOutline size={20} /> : <IoEyeOutline size={20} />}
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
      </div>      <Button className="bg-[#00298d]! my-3 cursor-pointer" type="submit" disabled={isLoadin}>
        {isLoadin ? <ImSpinner className="animate-spin" /> : `Create New Account`}
      </Button>
    </form>
  );
}
