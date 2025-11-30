import React from "react";
import Sun from '../../assets/Sun.svg';
import Moon from '../../assets/Moon.svg';

import "./DarkMode.css";

export default function DarkMode({ theme, toggleTheme }) {
  return (
    <div className="dark_mode">
      <input
        className="dark_mode_input"
        type="checkbox"
        id="darkmode-toggle"
        checked={theme === "dark"}
        onChange={toggleTheme}
      />
      <label className="dark_mode_label" htmlFor="darkmode-toggle">
        <img src={Sun} alt="Sun" className="sun" />
        <img src={Moon} alt="Moon" className="moon" />
      </label>
    </div>
  );
}