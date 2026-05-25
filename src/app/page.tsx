"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Terminal, Shield, ArrowRight, Zap, Target, Lock, Eye, AlertTriangle } from "lucide-react";
import MatrixRain from "@/components/matrix-rain";
import ThreatMap from "@/components/threat-map";

export default function HomePage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
  };

  const capabilities = [
    {
      icon: <Target className="h-6 w-6 text-[#11ff3b]" />,
      title: "Adversary Emulation",
      description:
        "Red Team attacks mimicking advanced persistent threats (APTs) to uncover structural vulnerability pathways before real actors exploit them.",
    },
    {
      icon: <Shield className="h-6 w-6 text-[#11ff3b]" />,
      title: "Tactical Defense System",
      description:
        "Blue Team architecture monitoring endpoint anomalies, hardening lateral movement pathways, and executing instantaneous threat mitigation.",
    },
    {
      icon: <Lock className="h-6 w-6 text-[#11ff3b]" />,
      title: "Vulnerability Scanning",
      description:
        "Continuous digital footprint analysis, external attack surface mapping, and vulnerability prioritization on an autonomous monitoring engine.",
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#050505] overflow-hidden cyber-grid flex flex-col justify-center">
      {/* Matrix Rain background overlay */}
      <MatrixRain />

      {/* Hero Section */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-28 z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Hero Left Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#11ff3b]/10 border border-[#11ff3b]/30 text-xs font-mono text-[#11ff3b] glow-green">
              <span className="h-2 w-2 rounded-full bg-[#11ff3b] animate-pulse"></span>
              <span>OPERATIONAL INTEL LEVEL 1</span>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-4xl sm:text-6xl font-extrabold font-mono tracking-tight text-white leading-tight">
                Cybersecurity from a{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#11ff3b] to-emerald-400 glow-text-green font-black">
                  Hacker&apos;s
                </span>{" "}
                Perspective.
              </h1>
              <p className="text-base sm:text-lg text-zinc-400 font-mono max-w-2xl leading-relaxed">
                1+ years of elite expertise in Cybersecurity, Cyber Intelligence & Investigations. 
                Securing digital infrastructure, corporate entities, and global networks.
              </p>
            </motion.div>

            {/* Quick terminal display */}
            <motion.div
              variants={itemVariants}
              className="bg-[#090909]/95 border border-zinc-800 rounded-lg p-4 font-mono text-xs text-zinc-400 max-w-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
            >
              <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-3">
                <div className="flex space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                </div>
                <span className="text-[10px] text-zinc-600">startup-console.sh</span>
              </div>
              <div className="space-y-1">
                <p className="text-[#11ff3b]">$ ./probe_perimeter.sh --target global</p>
                <p className="text-zinc-500">[SYSTEM] Launching autonomous audit vectors...</p>
                <p className="text-zinc-500">[SYSTEM] 124 internal entry points scanned</p>
                <p className="text-orange-400 flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" /> [ALERT] 2 lateral privilege leakage nodes detected
                </p>
                <p className="text-[#11ff3b] typewriter-cursor">$ deploy_mitigation_vector --id 0x5FC3</p>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/contact"
                className="px-6 py-3 rounded-lg bg-[#11ff3b] hover:bg-emerald-400 text-black font-mono font-bold text-sm tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(17,255,59,0.3)] hover:shadow-[0_0_30px_rgba(17,255,59,0.5)] transition-all duration-300"
              >
                <span>INITIATE SYSTEM AUDIT</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="px-6 py-3 rounded-lg border border-zinc-800 bg-zinc-950/80 hover:bg-zinc-900/80 text-zinc-300 font-mono text-sm tracking-wider flex items-center gap-2 hover:border-[#11ff3b]/40 hover:text-white transition-all duration-300"
              >
                <span>EXPLORE CAPABILITIES</span>
              </Link>
            </motion.div>
          </div>

          {/* Hero Right Column: Threat Map HUD */}
          <motion.div variants={itemVariants} className="lg:col-span-5 w-full flex justify-center">
            <ThreatMap />
          </motion.div>
        </motion.div>

        {/* Capabilities Section */}
        <div className="mt-28 sm:mt-36 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-wide">
              AUTONOMOUS SECURE VECTOR OPERATIONS
            </h2>
            <p className="text-xs sm:text-sm font-mono text-zinc-500">
              Elite operational services deployed on demand to safeguard your infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {capabilities.map((cap, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-[#090909]/80 border border-zinc-800 hover:border-[#11ff3b]/30 rounded-xl p-6 space-y-4 hover:bg-[#0c0c0c]/90 transition-all duration-300 group shadow-[0_4px_30px_rgba(0,0,0,0.6)]"
              >
                <div className="p-3 bg-zinc-900/60 rounded-lg w-fit border border-zinc-800 group-hover:border-[#11ff3b]/20 transition-all duration-300">
                  {cap.icon}
                </div>
                <h3 className="text-lg font-bold font-mono text-white group-hover:text-[#11ff3b] transition-colors duration-200">
                  {cap.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-mono leading-relaxed">
                  {cap.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats Banner */}
        <div className="border border-zinc-800 bg-[#090909]/45 backdrop-blur-md rounded-xl p-6 sm:p-10 mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 text-center font-mono">
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-[#11ff3b] glow-text-green">99.9%</p>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Intrusion Block Rate</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-[#11ff3b] glow-text-green">15m</p>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Mean Mitigation Time</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-[#11ff3b] glow-text-green">100+</p>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Nodes Hardened</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-[#11ff3b] glow-text-green">100%</p>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Client Data Integrity</p>
          </div>
        </div>
      </div>
    </div>
  );
}
