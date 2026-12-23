import { NavbarCom } from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <NavbarCom></NavbarCom>
      <div className="container">
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </>
  )
}