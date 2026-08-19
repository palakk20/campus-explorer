"use client";

import { useState } from "react";

const links = [
  { name: "Home", href: "#home" },
  { name: "Programmes", href: "#programmes" },
  { name: "Students", href: "#directory" },
  { name: "Gallery", href: "#gallery" },
  { name: "Campus Video", href: "#video" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          <a
            href="#home"
            className="text-xl font-bold text-campus-700"
          >
            🎓 CHRIST University
          </a>

          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-700 hover:text-campus-700 transition"
              >
                {link.name}
              </a>
            ))}
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-2xl text-gray-700"
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4 border-t border-gray-100">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-gray-700 hover:text-campus-700"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}