import { useState } from "react";
import LogCom from "../auth/Login/LogCom";
import RegCom from "../auth/Register/RegCom";
import BrandSection from '../components/BrandSection/BrandSection';

type Tab = "login" | "register";

export default function Home() {
  const [tab, setTab] = useState<Tab>("login");

  const tabClass = (active: boolean) =>
  `flex-1 cursor-pointer rounded-xl py-2.5 text-sm font-bold outline-none transition ${
    active
      ? "bg-white text-[#00298d] shadow-md"
      : "bg-transparent text-slate-600 hover:text-[#00298d]"
  }`;

  return (
    <div className="container min-h-screen flex flex-wrap items-center gap-y-8">
      <div className="md:w-2/3 w-full md:pe-16">
        <BrandSection />
      </div>

      <div className="md:w-1/3 w-full">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <div className="flex gap-1 rounded-2xl bg-slate-100 p-1.5">
            <button type="button" className={tabClass(tab === "login")} onClick={() => setTab("login")}>
              Login
            </button>
            <button type="button" className={tabClass(tab === "register")} onClick={() => setTab("register")}>
              Register
            </button>
          </div>


          <h2 className="mt-6 text-2xl font-bold text-slate-900">
            {tab === "register" ? "Create a new account" : "Log in to Route Posts"}
          </h2>
          <p className="mb-4 text-sm text-slate-500">
            {tab === "register" ? "It is quick and easy." : "Log in and continue your social journey."}
          </p>

          {tab === "register" ? (
            <RegCom onSuccess={() => setTab("login")} />
          ) : (
            <LogCom />
          )}
        </div>
      </div>
    </div>
  );
}