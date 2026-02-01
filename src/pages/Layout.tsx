import Header from "../components/Header.tsx";
import {Outlet} from "react-router";
import Footer from "../components/Footer.tsx";

const Layout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;