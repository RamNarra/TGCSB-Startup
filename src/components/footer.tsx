"use client";

import React from "react";
import Link from "next/link";
import { Shield, Terminal, Check } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#11ff3b]/10 text-zinc-400 font-sans mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center space-x-2 group">
              <Shield className="h-6 w-6 text-[#11ff3b] filter drop-shadow-[0_0_6px_rgba(17,255,59,0.4)]" />
              <span className="font-mono text-sm font-bold tracking-wider text-white">
                AB CYBERSECURITY<span className="text-[#11ff3b]">.</span>
              </span>
            </Link>
            <p className="text-xs text-zinc-500 font-mono leading-relaxed">
              Cybersecurity from a Hacker&apos;s Perspective. Securing global systems, mapping digital vectors, and neutralizing vulnerabilities before exploitation.
            </p>
            <div className="flex space-x-4 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-500 hover:text-[#11ff3b] transition-colors duration-200"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-500 hover:text-[#11ff3b] transition-colors duration-200"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-500 hover:text-[#11ff3b] transition-colors duration-200"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Product links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold font-mono uppercase tracking-wider text-white border-b border-[#11ff3b]/10 pb-2">
              Threat Engine
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <span className="hover:text-white transition-colors duration-200 cursor-pointer flex items-center gap-1">
                  <Terminal className="h-3 w-3 text-[#11ff3b]/70" /> SentinX Agent
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors duration-200 cursor-pointer flex items-center gap-1">
                  <Terminal className="h-3 w-3 text-[#11ff3b]/70" /> Vigil Perimeter Scan
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors duration-200 cursor-pointer flex items-center gap-1">
                  <Terminal className="h-3 w-3 text-[#11ff3b]/70" /> Attack Vector Simulation
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors duration-200 cursor-pointer flex items-center gap-1">
                  <Terminal className="h-3 w-3 text-[#11ff3b]/70" /> Real-time Threat Map
                </span>
              </li>
            </ul>
          </div>

          {/* Company links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold font-mono uppercase tracking-wider text-white border-b border-[#11ff3b]/10 pb-2">
              Resources
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <Link href="/services" className="hover:text-white transition-colors duration-200">
                  Blue Team Ops
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors duration-200">
                  Red Team Ops
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors duration-200">
                  Submit Request
                </Link>
              </li>
              <li>
                <span className="hover:text-white transition-colors duration-200 cursor-pointer">
                  Security Advisory Feed
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter / System Status */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold font-mono uppercase tracking-wider text-white border-b border-[#11ff3b]/10 pb-2">
              System Console
            </h4>
            <div className="space-y-2">
              <div className="flex items-center text-xs font-mono gap-2 text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>All nodes operational</span>
              </div>
              <p className="text-[11px] text-zinc-500 font-mono leading-relaxed">
                Connect to our intelligence mailing network for vulnerability warnings.
              </p>
              <form onSubmit={(e) => e.preventDefault()} className="flex">
                <input
                  type="email"
                  placeholder="operator@domain.com"
                  className="bg-[#0c0c0c] border border-zinc-800 rounded-l-md px-3 py-1.5 text-xs text-zinc-300 focus:outline-none focus:border-[#11ff3b]/40 font-mono w-full"
                />
                <button
                  type="submit"
                  className="bg-[#11ff3b]/10 border border-[#11ff3b]/30 hover:bg-[#11ff3b]/20 text-[#11ff3b] rounded-r-md px-3 py-1.5 text-xs font-mono transition-all"
                >
                  <Check className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#11ff3b]/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-zinc-600">
          <p>&copy; {new Date().getFullYear()} AB Cybersecurity Services LLP. All rights reserved.</p>
          <div className="flex space-x-6">
            <span className="hover:text-zinc-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-zinc-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-zinc-400 cursor-pointer">Disclosure Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
