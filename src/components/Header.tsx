import {Link} from "react-router";

const routes = [
  {
    path: "/",
    text: "Home"
  },
];

const Header = () => {
  return (
    <header className={"h-20 bg-gray-400 content-center absolute top-0 w-screen"}>
      <nav className={"text-center"}>
        { routes.map((route) =>
          <Link
            className={"text-3xl text-gray-800 border-y-2 border-gray-800 hover:text-gray-950 hover:border-gray-950"}
            to={route.path}
          >
            { route.text }
          </Link>) }
      </nav>
    </header>
  );
};

export default Header;