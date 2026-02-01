import {Link} from "react-router";
import config from "../config/config.ts"

const routes = [
  {
    path: "/",
    text: config.mainPageName
  },
];

const Header = () => {
  return (
    <header className={"h-20 bg content-center"}>
      <nav className={"mx-10"}>
        { routes.map((route, id) =>
          <Link
            className={"text-3xl border-y-2 link"}
            to={route.path}
            key={id}
          >
            { route.text }
          </Link>) }
      </nav>
    </header>
  );
};

export default Header;