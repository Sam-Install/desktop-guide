import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

        <div>
          <h1 className="text-2xl font-bold text-blue-500">
            Diani<span className="text-orange-500">Guide</span>
          </h1>
          <p className="mt-2 text-white">
            Your ultimate travel companion for discovering the best of Diani Beach.
          </p>
        </div>

        
        <div>
          <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-blue-500 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/explore" className="hover:text-blue-500 transition">
                Explore
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-blue-500 transition">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-blue-500 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* SOCIAL MEDIA */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-500 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-blue-500 transition">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-blue-500 transition">
              <FaInstagram />
            </a>
          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="bg-gray-800 text-gray-400 text-center py-4 mt-4">
        &copy; {new Date().getFullYear()} <h1 className="text-blue-500">DianiGuide. <span className="text-orange-500"> All rights reserved. </span> </h1>
      </div>
    </footer>
  );
};

export default Footer;
