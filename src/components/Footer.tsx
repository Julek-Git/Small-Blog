import config from "../config/config.ts";

const Footer = () => {
  return (
    <footer className={"h-20 bg content-center"}>
      <h1 className={"text-3xl text text-center"}>&copy; { config.creators.join(", ") }</h1>
    </footer>
  );
};

export default Footer;