import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('/');

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLinkClick = (href) => {
    setActiveLink(href);
  };

  return (
    <nav className="bg-white text-black p-4 fixed top-0 left-0 w-full z-50 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-black">MyPortfolio</h1>

        {/* Links */}
        <div className="hidden md:flex space-x-6">
          <Link href="/">
            <span
              className={`${
                activeLink === '/' ? 'bg-black text-white' : 'text-black'
              } hover:bg-black hover:text-white transition-all duration-300 px-4 py-2 rounded-lg`}
              onClick={() => handleLinkClick('/')}
            >
              Home
            </span>
          </Link>
          <Link href="/projects">
            <span
              className={`${
                activeLink === '/projects' ? 'bg-black text-white' : 'text-black'
              } hover:bg-black hover:text-white transition-all duration-300 px-4 py-2 rounded-lg`}
              onClick={() => handleLinkClick('/projects')}
            >
              Projects
            </span>
          </Link>
          <Link href="/contact">
            <span
              className={`${
                activeLink === '/contact' ? 'bg-black text-white' : 'text-black'
              } hover:bg-black hover:text-white transition-all duration-300 px-4 py-2 rounded-lg`}
              onClick={() => handleLinkClick('/contact')}
            >
              Contact
            </span>
          </Link>
        </div>

        {/* Hamburger Icon */}
        <div className="md:hidden">
          <button onClick={toggleMenu} aria-label="Toggle Menu">
            <span className="block w-8 h-0.5 bg-black mb-1"></span>
            <span className="block w-8 h-0.5 bg-black mb-1"></span>
            <span className="block w-8 h-0.5 bg-black"></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 'auto' }}
          className="md:hidden bg-white mt-4"
        >
          <div className="flex flex-col space-y-4 p-4">
            <Link href="/">
              <span
                className={`${
                  activeLink === '/' ? 'bg-black text-white' : 'text-black'
                } hover:bg-black hover:text-white transition-all duration-300 px-4 py-2 rounded-lg`}
                onClick={() => handleLinkClick('/')}
              >
                Home
              </span>
            </Link>
            <Link href="/projects">
              <span
                className={`${
                  activeLink === '/projects' ? 'bg-black text-white' : 'text-black'
                } hover:bg-black hover:text-white transition-all duration-300 px-4 py-2 rounded-lg`}
                onClick={() => handleLinkClick('/projects')}
              >
                Projects
              </span>
            </Link>
            <Link href="/contact">
              <span
                className={`${
                  activeLink === '/contact' ? 'bg-black text-white' : 'text-black'
                } hover:bg-black hover:text-white transition-all duration-300 px-4 py-2 rounded-lg`}
                onClick={() => handleLinkClick('/contact')}
              >
                Contact
              </span>
            </Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
