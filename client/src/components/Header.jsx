import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import countries from "./countries";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleArrowDown } from "@fortawesome/free-solid-svg-icons";

function Header() {
  const [active, setActive] = useState(false);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [theme, setTheme] = useState("light-theme");

  const categories = [
    "business",
    "entertainment",
    "general",
    "health",
    "science",
    "sports",
    "technology",
    "politics",
  ];

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) =>
      prev === "light-theme" ? "dark-theme" : "light-theme"
    );
  };

  return (
    <header>
      <nav className="fixed top-0 left-0 w-full bg-gray-800 backdrop-blur-md shadow-lg z-50 flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <h3 className="heading font-bold text-2xl">
         PULSE NEWS
        </h3>

        
        <ul
          className={
            active
              ? "nav-ul flex gap-8 items-center active"
              : "nav-ul flex gap-8 items-center"
          }
        >
        
          <li>
            <Link
              className="font-semibold hover:text-cyan-400 transition"
              to="/"
              onClick={() => setActive(false)}
            >
              All News
            </Link>
          </li>

          {/* Categories */}
          <li className="dropdown-li relative">
            <button
              className="font-semibold flex items-center gap-2 hover:text-cyan-400 transition"
              onClick={() => {
                setShowCategoryDropdown(!showCategoryDropdown);
                setShowCountryDropdown(false);
              }}
            >
              Top Headlines
              <FontAwesomeIcon
                icon={faCircleArrowDown}
                className={
                  showCategoryDropdown
                    ? "down-arrow-icon down-arrow-icon-active"
                    : "down-arrow-icon"
                }
              />
            </button>

            <ul
              className={
                showCategoryDropdown
                  ? "dropdown p-3 show-dropdown"
                  : "dropdown p-3"
              }
            >
              {categories.map((item, index) => (
                <li key={index}>
                  <Link
                    to={`/top-headlines/${item}`}
                    className="flex capitalize hover:text-cyan-500 transition"
                    onClick={() => {
                      setShowCategoryDropdown(false);
                      setActive(false);
                    }}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </li>

          {/* Countries */}
          <li className="dropdown-li relative">
            <button
              className="font-semibold flex items-center gap-2 hover:text-cyan-400 transition"
              onClick={() => {
                setShowCountryDropdown(!showCountryDropdown);
                setShowCategoryDropdown(false);
              }}
            >
              Country
              <FontAwesomeIcon
                icon={faCircleArrowDown}
                className={
                  showCountryDropdown
                    ? "down-arrow-icon down-arrow-icon-active"
                    : "down-arrow-icon"
                }
              />
            </button>

            <ul
              className={
                showCountryDropdown
                  ? "dropdown p-3 show-dropdown"
                  : "dropdown p-3"
              }
            >
              {countries.map((country, index) => (
                <li key={index}>
                  <Link
                    to={`/country/${country.iso_2_alpha}`}
                    className="flex items-center gap-3 hover:text-cyan-500 transition"
                    onClick={() => {
                      setShowCountryDropdown(false);
                      setActive(false);
                    }}
                  >
                    <img
                      src={country.png}
                      srcSet={`https://flagcdn.com/32x24/${country.iso_2_alpha.toLowerCase()}.png 2x`}
                      alt={country.countryName}
                      className="w-6 h-5 rounded"
                    />
                    <span>{country.countryName}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </li>

          {/* Theme Toggle */}
          <li>
            <div onClick={toggleTheme} className="cursor-pointer">
              <input
                type="checkbox"
                className="checkbox"
                id="checkbox"
                checked={theme === "dark-theme"}
                onChange={toggleTheme}
              />

              <label htmlFor="checkbox" className="checkbox-label">
                <i className="fas fa-moon"></i>
                <i className="fas fa-sun"></i>
                <span className="ball"></span>
              </label>
            </div>
          </li>
        </ul>

        {/* Hamburger */}
        <div
          className={active ? "ham-burger ham-open" : "ham-burger"}
          onClick={() => setActive(!active)}
        >
          <span className="lines line-1"></span>
          <span className="lines line-2"></span>
          <span className="lines line-3"></span>
        </div>

      </nav>
    </header>
  );
}

export default Header;