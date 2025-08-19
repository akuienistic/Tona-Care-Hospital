import { useState } from "react";
import { FaUserMd } from "react-icons/fa";
import {
  Bars3Icon,
  XMarkIcon,
  ArrowRightIcon,
  HomeIcon,
  UserGroupIcon,
  BriefcaseIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  const navItemClasses = "block rounded px-4 py-2 transition-colors md:px-2 md:py-1 hover:bg-slate-400";

  return (
    <header className="sticky top-0 z-50 bg-slate-700 text-white shadow-lg">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold hover:cursor">
            <a href="#home">Tona Care Hospital</a>
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hidden items-center md:justify-center gap-4 md:flex">
          <a href="#home" className={navItemClasses} onClick={closeMenu}>
            <span>
              <HomeIcon className="h-5 w-5 inline-block mr-1 " />
            </span>
            Home
          </a>
          <a href="#our-services" className={navItemClasses} onClick={closeMenu}>
            <span>
              <BriefcaseIcon className="h-5 w-5 inline-block mr-1" />
            </span>
            Our Services
          </a>
          <a href="#about-us" className={navItemClasses} onClick={closeMenu}>
            <span>
              <UserGroupIcon className="h-5 w-5 inline-block mr-1 " />
            </span>
            About Us
          </a>
          <a href="#med-team" className={navItemClasses} onClick={closeMenu}>
            <span>
              <FaUserMd className="h-5 w-5 inline-block mr-1" />
            </span>
            Our Medical Team
          </a>
          <a href="#contact-us" className={navItemClasses} onClick={closeMenu}>
            <span>
              <PhoneIcon className="h-5 w-5 inline-block mr-1 " />
            </span>
            Contact Us
          </a>
        </div>
        <div className="text-center">
          <a href="#booking">
            <button className="hidden md:block rounded-full text-black px-4 py-2 hover:cursor-pointer hover:bg-slate-300 bg-white transition-all duration-300 ease-in-out">
              Book appointment
              <span>
                <ArrowRightIcon className="h-5 w-5 inline-block" />
              </span>
            </button>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex items-center rounded md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={toggleMenu}
        >
          {isOpen ? <XMarkIcon className="h-7 w-7" /> : <Bars3Icon className="h-7 w-7" />}
        </button>
      </nav>

      {/* Mobile sheet */}
      <div
        id="mobile-menu"
        className={`${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden border-t border-white transition-all duration-300 ease-in-out md:hidden`}
      >
        <div className="flex flex-col justify-center items-start text-center gap-1 px-4 py-2">
          <a href="#home" className={navItemClasses} onClick={closeMenu}>
            <HomeIcon className="h-5 w-5 inline-block mr-1" />
            Home
          </a>
          <a href="#our-services" className={navItemClasses} onClick={closeMenu}>
            <BriefcaseIcon className="h-5 w-5 inline-block mr-1" />
            Our Services
          </a>
          <a href="#about-us" className={navItemClasses} onClick={closeMenu}>
            <UserGroupIcon className="h-5 w-5 inline-block mr-1" />
            About Us
          </a>
          <a href="#med-team" className={navItemClasses} onClick={closeMenu}>
            <FaUserMd className="h-5 w-5 inline-block mr-1" />
            Our Medical Team
          </a>
          <a href="#contact-us" className={navItemClasses} onClick={closeMenu}>
            <PhoneIcon className="h-5 w-5 inline-block mr-1" />
            Contact Us
          </a>
          <a href="#booking">
            <button className="text-center rounded-full my-5 w-max bg-white text-black px-4 py-2 hover:cursor-pointer transition-all duration-300 ease-in-out">
              Book appointment
              <span>
                <ArrowRightIcon className="h-5 w-5 inline-block" />
              </span>
            </button>
          </a>
        </div>
      </div>
    </header>
  );
}
export default Navbar;
