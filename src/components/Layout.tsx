import Header from "./Header.tsx";
import {Outlet} from "react-router";
import Footer from "./Footer.tsx";

const Layout = () => {
  return (
    <div className={"min-h-screen flex flex-col gap-10"}>
      <Header />
      <div className={"flex-grow mx-[15%]"}>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default Layout;