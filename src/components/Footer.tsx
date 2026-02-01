import config from "../config/config.ts";

const Footer = () => {
  return (
    <footer className={"h-20 bg content-center"}>
      <p className={"text-3xl text text-center"}>&copy; { config.creators.join(", ") }</p>
    </footer>
  );
};

export default Footer;