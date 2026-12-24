import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { navLinks } from "../constants";
import { letterD, menu, close } from "../assets";
import { styles } from "../styles";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);

  return (
    <nav
      aria-label="Main navigation"
      className={`${styles.paddingX} fixed inset-x-0 top-0 z-20 border-b border-white/10 bg-primary`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="site-header-row relative mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link
          to="/"
          className="flex min-h-11 items-center gap-2 font-bold text-white"
          onClick={() => {
            setOpen(false);
            window.scrollTo({ top: 0 });
          }}
        >
          <img src={letterD} alt="" width="36" height="36" className="h-9 w-9 object-contain invert" />
          <span>Xuan Dai <span className="hidden sm:inline">| AI Engineer</span></span>
        </Link>
        <button
          ref={menuButton}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-navigation-links"
          onClick={() => setOpen(!open)}
          className="grid h-11 w-11 place-items-center rounded-lg lg:hidden"
        >
          <img src={open ? close : menu} alt="" width="24" height="24" />
        </button>
        <ul
          id="main-navigation-links"
          className={`${open ? "flex" : "hidden"} site-navigation-links absolute right-0 top-full min-w-48 flex-col rounded-xl border border-white/10 bg-tertiary p-2 lg:static lg:flex lg:flex-row lg:gap-2 lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {navLinks.map(({ id, title }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-secondary hover:text-white">
                {title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
