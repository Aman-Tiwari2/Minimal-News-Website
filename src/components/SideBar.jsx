"use client";
import { useEffect } from "react";
import Link from "next/link";
import { FaTimes } from "react-icons/fa";

export default function Sidebar({ open, onClose }) {
  // close on Escape
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => (document.body.style.overflow = "");
  }, [open]);

  return (
    <>
      {/* Overlay */}
      <div
        aria-hidden={!open}
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 z-30 transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Sidebar panel */}
      <aside
        aria-hidden={!open}
        className={`fixed top-0 left-0 z-60 h-full w-50 max-w-[85vw] bg-white shadow-lg transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <h2 className="text-lg font-semibold">Menu</h2>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="p-2 rounded hover:bg-gray-100"
          >
            <FaTimes size={18} />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          <Link href="/" onClick={onClose} className="block px-3 py-2 rounded hover:bg-gray-100">Home</Link>
          <Link href="/news/1" onClick={onClose} className="block px-3 py-2 rounded hover:bg-gray-100">Top</Link>
          <Link href="/category/sports" onClick={onClose} className="block px-3 py-2 rounded hover:bg-gray-100">Sports</Link>
          <Link href="/category/entertainment" onClick={onClose} className="block px-3 py-2 rounded hover:bg-gray-100">Entertainment</Link>
          <Link href="/epaper" onClick={onClose} className="block px-3 py-2 rounded hover:bg-gray-100">E-paper</Link>
          <Link href="/signin" onClick={onClose} className="block px-3 py-2 rounded hover:bg-gray-100">Sign In</Link>
        </nav>
      </aside>
    </>
  );
}
