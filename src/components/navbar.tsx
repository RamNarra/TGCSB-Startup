"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Menu, X, Terminal, Radio } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050505]/75 backdrop-blur-md border-b border-[#11ff3b]/10 shadow-[0_4px_30px_rgba(0,0,0,0.8)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative">
              <Shield className="h-8 w-8 text-[#11ff3b] filter drop-shadow-[0_0_8px_rgba(17,255,59,0.5)] transition-transform duration-300 group-hover:rotate-12" />
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#11ff3b] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#11ff3b]"></span>
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-sm sm:text-base font-bold tracking-wider text-white">
                AB CYBERSECURITY<span className="text-[#11ff3b]">.</span>
              </span>
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest -mt-1">
                Services Bureau
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href === "/services" && pathname === "/about");
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative px-3 py-2 text-sm font-mono tracking-wide text-zinc-400 hover:text-white transition-colors duration-200"
                >
                  <span className="relative z-10">{link.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-gradient-to-r from-[#11ff3b]/5 to-[#11ff3b]/10 border-b-2 border-[#11ff3b] rounded-t-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Call to Action Button */}
          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              className="relative inline-flex items-center justify-center p-0.5 mb-2 mr-2 overflow-hidden text-xs font-mono font-medium text-white rounded-lg group bg-gradient-to-br from-[#11ff3b] to-emerald-600 group-hover:from-[#11ff3b] group-hover:to-emerald-600 hover:text-white dark:text-white focus:ring-2 focus:outline-none focus:ring-[#11ff3b]/50 shadow-[0_0_15px_rgba(17,255,59,0.2)] hover:shadow-[0_0_25px_rgba(17,255,59,0.4)] transition-all duration-300"
            >
              <span className="relative px-4 py-2 transition-all ease-in duration-75 bg-[#050505] rounded-md group-hover:bg-opacity-0 flex items-center gap-1.5">
                <Radio className="h-3 w-3 text-[#11ff3b] group-hover:text-black animate-pulse" />
                <span>SECURE NETWORK</span>
              </span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-zinc-400 hover:text-[#11ff3b] hover:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-[#11ff3b] transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-b border-[#11ff3b]/10 bg-[#050505]/95 backdrop-blur-lg"
            id="mobile-menu"
          >
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 border-t border-zinc-950">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href === "/services" && pathname === "/about");
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-3 rounded-md text-base font-mono font-medium transition-colors ${
                      isActive
                        ? "text-[#11ff3b] bg-zinc-900/50 border-l-2 border-[#11ff3b]"
                        : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-4 pb-2 border-t border-zinc-900 px-3">
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center px-4 py-2.5 rounded-lg border border-[#11ff3b]/30 bg-[#11ff3b]/10 hover:bg-[#11ff3b]/20 text-[#11ff3b] font-mono text-sm tracking-wide transition-all shadow-[0_0_10px_rgba(17,255,59,0.1)]"
                >
                  <Terminal className="h-4 w-4 mr-2" />
                  INITIATE AUDIT
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
