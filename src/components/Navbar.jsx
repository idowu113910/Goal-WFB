import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/Frame 1.png";
import profile from "../assets/Ellipse 2.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { to: "/ongoing", label: "Ongoing" },
    { to: "/complete", label: "Completed" },
    { to: "/allgoals", label: "All Goals" },
  ];

  return (
    <div className="relative border-b border-black/20 px-4 tablet-min:px-6 laptop-min:px-16 desktop:px-[100px]">
      <div className="flex items-center justify-between py-3 tablet-min:py-2 laptop-min:py-[7px]">
        <Link to="/" className="flex-shrink-0">
          <img
            src={logo}
            alt="Logo"
            className="h-7 w-auto tablet-min:h-8 laptop-min:h-9 desktop:h-auto"
          />
        </Link>

        {/* Nav links — visible from tablet-min upward */}
        <div className="hidden tablet-min:flex items-center justify-between gap-4 tablet-min:gap-6 desktop:w-[391px] desktop:gap-0">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="no-underline whitespace-nowrap font-montserrat font-semibold text-[15px] laptop-min:text-[16px] desktop:text-[20px] text-black cursor-pointer hover:text-gray-600 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <img
            src={profile}
            alt="Profile"
            className="h-8 w-8 tablet-min:h-9 tablet-min:w-9 laptop-min:h-10 laptop-min:w-10 desktop:h-auto desktop:w-auto rounded-full object-cover"
          />

          {/* Mobile menu toggle — hidden from tablet-min upward */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="tablet-min:hidden flex flex-col items-center justify-center gap-[5px] w-8 h-8 flex-shrink-0"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span
              className={`block h-[2px] w-6 bg-black transition-transform duration-300 ${
                menuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-6 bg-black transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block h-[2px] w-6 bg-black transition-transform duration-300 ${
                menuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu — only below tablet-min */}
      <div
        className={`tablet-min:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-60 pb-4" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-3 pt-2">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="no-underline font-montserrat font-semibold text-[16px] text-black cursor-pointer hover:text-gray-600 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
