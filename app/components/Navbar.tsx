
"use client";

import { useState } from "react";
import Link from "next/link";
import "./Navbar.css";

const WHATSAPP_NUMBER = "52XXXXXXXXXX";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappMessage = encodeURIComponent(
    "Hola, quisiera recibir orientación sobre un posible fraude de inversión."
  );

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="navbar-container">
        <Link href="/" className="navbar-brand" onClick={closeMenu}>
          <span className="navbar-brand-symbol">RC</span>

          <span className="navbar-brand-text">
            <strong>Recuperación de Capital</strong>
            <small>Orientación e investigación financiera</small>
          </span>
        </Link>

        <button
          className={`navbar-toggle ${menuOpen ? "active" : ""}`}
          type="button"
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar-menu ${menuOpen ? "open" : ""}`}>
          <Link href="/" onClick={closeMenu}>
            Inicio
          </Link>

          <Link href="/recuperacion" onClick={closeMenu}>
            Recuperación
          </Link>

          <Link href="/investigaciones" onClick={closeMenu}>
            Investigaciones
          </Link>

          <Link href="/prevencion" onClick={closeMenu}>
            Prevención
          </Link>

          <Link href="/contacto" onClick={closeMenu}>
            Contacto
          </Link>

          <a
            href={whatsappLink}
            className="navbar-whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.5-4.7a8.5 8.5 0 1 1 16-4.1Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8.5 8.5c.3-.5.6-.5.9-.5.2 0 .4 0 .6.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c.6 1.2 1.5 2.1 2.7 2.7l.7-.7c.2-.2.4-.3.7-.1l1.8.8c.4.2.4.4.4.6 0 .3 0 .6-.5.9-.5.4-1.1.5-1.7.4-2.8-.5-5.7-3.4-6.2-6.2-.1-.6 0-1.2.5-1.5Z"
                fill="currentColor"
              />
            </svg>
            Hablar por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
