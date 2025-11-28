"use client";
import React from "react";
import Link from "next/link";
import { FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* LOGO / ABOUT SECTION */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-3">NewsPortal</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted source for latest news in technology, sports, and world events.
              Stay informed. Stay updated.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-3">Quick Links</h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/news" className="hover:text-white">News</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* CATEGORIES */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-3">Categories</h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/category/technology" className="hover:text-white">Technology</Link></li>
              <li><Link href="/category/sports" className="hover:text-white">Sports</Link></li>
              <li><Link href="/category/india" className="hover:text-white">India</Link></li>
              <li><Link href="/category/world" className="hover:text-white">World</Link></li>
            </ul>
          </div>

          {/* SOCIALS */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-3">Follow Us</h2>
            <div className="flex space-x-4 text-xl">
              <a href="#" className="hover:text-white"><FaInstagram /></a>
              <a href="#" className="hover:text-white"><FaTwitter /></a>
              <a href="#" className="hover:text-white"><FaLinkedin /></a>
            </div>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} HindustanLive — All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
