"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Send, CheckCircle, Radio, Shield, HelpCircle, Server } from "lucide-react";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#050505] cyber-grid py-16 sm:py-24 flex items-center justify-center">
      <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        
        {/* Left Side: System info & instruction */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-[#090909]/90 border border-zinc-800 rounded-2xl p-6 sm:p-8">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#11ff3b]/10 border border-[#11ff3b]/20 text-xs font-mono text-[#11ff3b] w-fit">
              <Radio className="h-3 w-3 animate-pulse" />
              <span>SECURE ENDPOINT ACTIVE</span>
            </div>
            
            <div className="space-y-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold font-mono tracking-wide text-white">
                Initialize secure link
              </h1>
              <p className="text-xs sm:text-sm text-zinc-400 font-mono leading-relaxed">
                Have questions or need assistance? Reach out to our support team for guidance, assessments, and personalized architectural security designs.
              </p>
            </div>
          </div>

          <div className="space-y-4 border-t border-zinc-800/80 pt-6">
            <div className="flex items-center gap-3 font-mono text-xs text-zinc-500">
              <Shield className="h-4 w-4 text-[#11ff3b]/70" />
              <span>TLS 1.3 Encryption Enabled</span>
            </div>
            <div className="flex items-center gap-3 font-mono text-xs text-zinc-500">
              <Server className="h-4 w-4 text-[#11ff3b]/70" />
              <span>Recipient: info.abcsservices@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 font-mono text-xs text-zinc-500">
              <HelpCircle className="h-4 w-4 text-[#11ff3b]/70" />
              <span>Average response: &lt; 12 hours</span>
            </div>
          </div>
        </div>

        {/* Right Side: High-end Terminal Contact Form */}
        <div className="lg:col-span-7 bg-[#090909]/95 border border-[#11ff3b]/20 rounded-2xl p-6 sm:p-8 shadow-[0_0_50px_rgba(17,255,59,0.02)] flex flex-col justify-center">
          <form
            action="https://formsubmit.co/info.abcsservices@gmail.com"
            method="POST"
            className="space-y-5 sm:space-y-6 font-mono text-xs sm:text-sm"
          >
            {/* Formsubmit custom configs */}
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_next" value="https://tgcsb-startup.vercel.app" />
            
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-3 mb-2 text-zinc-400 uppercase tracking-widest text-[10px] font-bold">
              <Terminal className="h-4 w-4 text-[#11ff3b]" />
              <span>Secure Shell Communication</span>
            </div>

            {/* Name Input */}
            <div className="space-y-2">
              <label htmlFor="name" className="block text-zinc-400 font-bold uppercase tracking-wider text-[10px]">
                Name / Call Sign:
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="ENTER FULL NAME..."
                className="w-full bg-[#050505] border border-zinc-800 rounded-lg px-4 py-3 text-white placeholder-zinc-700 focus:outline-none focus:border-[#11ff3b] focus:ring-1 focus:ring-[#11ff3b] transition-all"
              />
            </div>

            {/* Email Input */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-zinc-400 font-bold uppercase tracking-wider text-[10px]">
                Email Address:
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="ENTER EMAIL ADDRESS..."
                className="w-full bg-[#050505] border border-zinc-800 rounded-lg px-4 py-3 text-white placeholder-zinc-700 focus:outline-none focus:border-[#11ff3b] focus:ring-1 focus:ring-[#11ff3b] transition-all"
              />
            </div>

            {/* Message Input */}
            <div className="space-y-2">
              <label htmlFor="message" className="block text-zinc-400 font-bold uppercase tracking-wider text-[10px]">
                Payload / Message:
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="INPUT YOUR SECURITY QUERY OR INQUIRY DETECTED..."
                className="w-full bg-[#050505] border border-zinc-800 rounded-lg px-4 py-3 text-white placeholder-zinc-700 focus:outline-none focus:border-[#11ff3b] focus:ring-1 focus:ring-[#11ff3b] transition-all resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-lg bg-[#11ff3b] hover:bg-emerald-400 text-black font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(17,255,59,0.2)] hover:shadow-[0_0_25px_rgba(17,255,59,0.4)] transition-all duration-300 cursor-pointer"
            >
              <span>Transmit Secure Frame</span>
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
