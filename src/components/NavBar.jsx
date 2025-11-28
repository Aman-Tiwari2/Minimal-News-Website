"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SearchButton from "../components/SearchButton";
import Sidebar from "../components/SideBar";
import { MdPhotoLibrary, MdVideoLibrary } from "react-icons/md";
import { FaNewspaper, FaUserCircle, FaBars } from "react-icons/fa";

export default function Navbar() {

    const [open, setOpen] = useState(false);

  return (
    <header className="w-full border-b border-gray-300">
      <nav className="w-full sm:px-10 p-3 lg:px-60 flex items-center justify-between gap-5 h-25">

        {/* LEFT: LOGO */}
        <Image
          src="https://www.htbrandstudio.com/wp-content/uploads/2017/09/LiveHindustan-logo-1024x293.png"
          alt="Logo"
          width={240}
          height={180}
          className="object-contain"
        />

        {/* CENTER NAV LINKS — HIDDEN ON MOBILE */}
        <div className="hidden lg:flex flex-row gap-8 items-center">

          {/* Photos */}
          <Link
            className="flex flex-row items-center gap-2 font-medium text-red-600"
            href="/"
          >
            <MdPhotoLibrary color="crimson" size={20} />
            Photos
          </Link>

          <div className="border-l h-6 border-gray-400"></div>

          {/* Videos */}
          <Link
            className="flex flex-row items-center gap-2 font-medium text-red-600"
            href="/"
          >
            <MdVideoLibrary color="crimson" size={20} />
            Videos
          </Link>

          <div className="border-l h-6 border-gray-400"></div>

          {/* E-paper */}
          <Link
            className="flex flex-row items-center gap-2 font-medium text-red-600"
            href="/"
          >
            <FaNewspaper color="crimson" size={20} />
            ePaper
          </Link>

          <div className="border-l h-6 border-gray-400"></div>

          {/* Sign In */}
          <Link
            className="flex flex-row items-center gap-2 font-medium text-red-600"
            href="/"
          >
            <FaUserCircle color="crimson" size={20} />
            SignIn
          </Link>
        </div>

        {/* RIGHT: SEARCH (VISIBLE FROM MD UPWARDS) */}
        <div className="hidden md:block">
          <SearchButton />
        </div>

        {/* MOBILE HAMBURGER BUTTON — ONLY ON SMALL SCREENS */}
        <button onClick={() => setOpen(true)}
            className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 lg:hidden"
            aria-label="Open menu">
          <FaBars />
        </button>
        <Sidebar open={open} onClose={() => setOpen(false)} />
      </nav>
    </header>
  );
}
