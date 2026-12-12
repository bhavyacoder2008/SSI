import { Link, NavLink } from "react-router-dom";
import logo from "/image.png";
import Icon from "./Icon";

export default function Navbar() {
  return (
    <header className="border-b border-line bg-white">
      <div className="frame flex flex-col items-center justify-between gap-1 py-3 sm:flex-row">
        <Link to="/" aria-label="Shine Scientific International home">
          <img src={logo} alt="Shine Scientific International" width="230" height="112"
            className="w-28 sm:w-36" />
        </Link>
        <nav aria-label="Main" className="flex w-full items-center justify-between text-sm font-medium sm:w-auto sm:gap-10 sm:text-base lg:gap-12">
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/product" className="nav-link">Products</NavLink>
          <NavLink to="/contact" className="button max-sm:min-h-10 max-sm:px-3 aria-[current=page]:underline underline-offset-4">
            <Icon name="mail" className="size-[18px]" />
            Contact us
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
