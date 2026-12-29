import { useState } from "react";
import { personalInfo } from "../data/portfolio";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="header">
      <a href="#home" className="logo">
        {personalInfo.name}
      </a>

      <button
        className="menu-icon"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        <i className={`fa ${isOpen ? "fa-times" : "fa-bars"}`}></i>
      </button>

      <nav className={`navbar ${isOpen ? "active" : ""}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#project" onClick={closeMenu}>Project</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>
    </header>
  );
}