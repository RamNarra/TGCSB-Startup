"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, ShieldAlert, Cpu, Eye, CheckCircle2, ChevronRight, Terminal, Network, Radio } from "lucide-react";

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState<"red" | "blue" | "products">("red");

  const redTeamServices = [
    { name: "Penetration Testing", desc: "Comprehensive testing across cloud, network, and application boundaries to exploit vulnerabilities before attackers do." },
    { name: "Attacker Surface Mapping", desc: "Mapping of external-facing hosts, open ports, and vulnerable points of entry to identify structural exposure." },
    { name: "Social Engineering Penetration Testing (SEPT)", desc: "Adversary phishing simulations targeting corporate email, credentials, and physical boundaries." },
    { name: "Adversary Simulations", desc: "Tactical exercises mimicking specific Advanced Persistent Threat (APT) methodologies against your SOC." },
    { name: "Lateral Movement Testing", desc: "Assessing how deeply an attacker can pivot and escalate privileges once inside the local area network." },
    { name: "Social Engineering Attacks", desc: "Simulated spear-phishing, vishing, and tailgating to audit personnel security habits and training gaps." }
  ];

  const blueTeamServices = [
    { name: "Threat Intelligence", desc: "Collecting actionable indicators of compromise (IOCs) and tactics to defend networks preemptively." },
    { name: "Security Awareness Training", desc: "Interactive drills and educational courses to build a human firewall against modern social vectors." },
    { name: "Dark Web & Social Monitoring", desc: "Continuous scouring of underground forums for leaked credentials, code repos, and data leaks." },
    { name: "Endpoint & Network Monitoring", desc: "Real-time log correlation and intrusion prevention systems monitoring outbound network traffic." },
    { name: "Malware Analysis & Mitigation", desc: "Deconstructing novel payload structures in a sandbox to develop custom indicators and block malware propagation." },
    { name: "Security Audit & Compliance", desc: "Auditing organizational posture against regulatory standards (ISO 27001, SOC 2, HIPAA, GDPR)." },
    { name: "Vulnerability Management", desc: "Regular scans, software patching pipelines, and prioritized threat scoring for system architectures." }
  ];

  const products = [
    {
      name: "SentinX",
      tagline: "Autonomous Threat Hunting Platform",
      features: [
        "Real-time endpoint anomaly tracking",
        "Automated memory execution analysis",
        "Lateral vector containment protocols",
        "Low footprint background agent"
      ],
      color: "from-emerald-600/20 to-teal-500/20 border-emerald-500/30"
    },
    {
      name: "Vigil",
      tagline: "External Attack Surface Analyzer",
      features: [
        "Continuous open port scanning",
        "Exposed domain credential audits",
        "DNS spoofing and hijack alerts",
        "Heuristic external posture scoring"
      ],
      color: "from-blue-600/20 to-indigo-500/20 border-blue-500/30"
    },
    {
      name: "Aegis",
      tagline: "API Shield & Posture Dashboard",
      features: [
        "Dynamic token request auditing",
        "WAF rules correlation mapping",
        "Automated OWASP Top 10 scans",
        "Instant advisory broadcast feed"
      ],
      color: "from-purple-600/20 to-pink-500/20 border-purple-500/30"
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#050505] cyber-grid py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#11ff3b]/10 border border-[#11ff3b]/20 text-xs font-mono text-[#11ff3b]"
          >
            <Radio className="h-3 w-3 animate-pulse" />
            <span>OPERATIONAL CAPABILITIES DEPLOYED</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold font-mono tracking-tight text-white"
          >
            Tactical Security Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base text-zinc-400 font-mono"
          >
            Defending digital frontiers from a hacker&apos;s perspective through proactive offensive audits and resilient infrastructure protection.
          </motion.p>
        </div>

        {/* Tabs switcher */}
        <div className="flex justify-center mb-12">
          <div className="flex p-1 bg-[#090909] border border-zinc-800 rounded-xl space-x-1 font-mono text-xs sm:text-sm">
            <button
              onClick={() => setActiveTab("red")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-200 ${
                activeTab === "red"
                  ? "bg-[#11ff3b] text-black font-bold shadow-[0_0_15px_rgba(17,255,59,0.2)]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <ShieldAlert className="h-4 w-4" />
              <span>RED TEAM (OFFENSIVE)</span>
            </button>
            <button
              onClick={() => setActiveTab("blue")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-200 ${
                activeTab === "blue"
                  ? "bg-[#11ff3b] text-black font-bold shadow-[0_0_15px_rgba(17,255,59,0.2)]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              <span>BLUE TEAM (DEFENSIVE)</span>
            </button>
            <button
              onClick={() => setActiveTab("products")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-200 ${
                activeTab === "products"
                  ? "bg-[#11ff3b] text-black font-bold shadow-[0_0_15px_rgba(17,255,59,0.2)]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <Cpu className="h-4 w-4" />
              <span>PRODUCT ROADMAP</span>
            </button>
          </div>
        </div>

        {/* Tab contents */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === "red" && (
              <motion.div
                key="red-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {redTeamServices.map((service, idx) => (
                  <div
                    key={idx}
                    className="bg-[#090909]/80 border border-zinc-800 hover:border-[#11ff3b]/30 rounded-xl p-6 space-y-3 hover:bg-[#0c0c0c]/90 transition-all duration-300 group shadow-md"
                  >
                    <div className="flex items-center gap-2 text-red-500 font-mono text-[10px] font-bold tracking-widest uppercase">
                      <Terminal className="h-3.5 w-3.5" /> ATK VECTOR {idx + 1}
                    </div>
                    <h3 className="text-lg font-bold font-mono text-white group-hover:text-[#11ff3b] transition-colors duration-200">
                      {service.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 font-mono leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "blue" && (
              <motion.div
                key="blue-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {blueTeamServices.map((service, idx) => (
                  <div
                    key={idx}
                    className="bg-[#090909]/80 border border-zinc-800 hover:border-[#11ff3b]/30 rounded-xl p-6 space-y-3 hover:bg-[#0c0c0c]/90 transition-all duration-300 group shadow-md"
                  >
                    <div className="flex items-center gap-2 text-emerald-500 font-mono text-[10px] font-bold tracking-widest uppercase">
                      <ShieldCheck className="h-3.5 w-3.5" /> SEC PROTOCOL {idx + 1}
                    </div>
                    <h3 className="text-lg font-bold font-mono text-white group-hover:text-[#11ff3b] transition-colors duration-200">
                      {service.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 font-mono leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "products" && (
              <motion.div
                key="products-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8"
              >
                {products.map((prod, idx) => (
                  <div
                    key={idx}
                    className={`bg-gradient-to-b ${prod.color} border rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-xl backdrop-blur-sm`}
                  >
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <h3 className="text-2xl font-bold font-mono text-white">{prod.name}</h3>
                        <span className="text-[10px] font-mono bg-white/10 border border-white/10 rounded px-2 py-0.5 text-zinc-300">
                          STAGE: ALPHA
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-mono text-zinc-300 font-medium">
                        {prod.tagline}
                      </p>
                      <hr className="border-white/10" />
                      <ul className="space-y-2.5">
                        {prod.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2.5 font-mono text-xs text-zinc-400">
                            <CheckCircle2 className="h-4 w-4 text-[#11ff3b] shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button className="w-full py-3 rounded-lg border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white font-mono text-xs tracking-wider transition-all flex items-center justify-center gap-1">
                      <span>REQUEST EARLY ACCESS</span>
                      <ChevronRight className="h-4.5 w-4.5" />
                    </button>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
