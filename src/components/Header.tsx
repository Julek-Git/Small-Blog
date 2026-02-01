import {Link} from "react-router";
import config from "../config/config.ts"

const links = [
  {
    path: "/",
    text: config.mainPageName
  },
];

const Header = () => {
  return (
    <header className={"h-20 bg content-center"}>
      <nav className={"mx-10"}>
        { links.map((link, id) =>
          <Link
            className={"text-3xl border-y-2 link"}
            to={link.path}
            key={id}
          >
            { link.text }
          </Link>) }
      </nav>
    </header>
  );
};

export default Header;