import Header from "./Header.tsx";
import {Outlet} from "react-router";
import Footer from "./Footer.tsx";

const Layout = () => {
  return (
    <div className={"min-h-screen flex flex-col"}>
      <Header />
      <div className={"flex-grow my-10 mx-50"}>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default Layout;