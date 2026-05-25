"use client";

import React, { useEffect, useRef, useState } from "react";
import { Terminal, ShieldAlert, Cpu, Eye, ShieldCheck } from "lucide-react";

interface ThreatLog {
  id: string;
  time: string;
  source: string;
  target: string;
  type: string;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  status: "ACTIVE" | "MITIGATED";
}

export default function ThreatMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [logs, setLogs] = useState<ThreatLog[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = 300;
      }
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Threat Nodes (representing targets)
    const nodes = [
      { id: "US-EAST", name: "HQ Core (US)", x: 0.2, y: 0.4, status: "secure" },
      { id: "EU-WEST", name: "DC Frankfurt", x: 0.5, y: 0.3, status: "secure" },
      { id: "APAC-N", name: "Data Center (JP)", x: 0.8, y: 0.5, status: "secure" },
      { id: "LATAM", name: "SaaS Cluster (BR)", x: 0.3, y: 0.7, status: "secure" },
      { id: "NODE-X", name: "Botnet Origin", x: 0.65, y: 0.8, status: "attacker" },
    ];

    interface Particle {
      startX: number;
      startY: number;
      endX: number;
      endY: number;
      progress: number;
      speed: number;
      color: string;
      size: number;
    }

    let particles: Particle[] = [];

    const drawNode = (name: string, cx: number, cy: number, isAttacker: boolean) => {
      ctx.beginPath();
      ctx.arc(cx, cy, isAttacker ? 6 : 8, 0, Math.PI * 2);
      ctx.fillStyle = isAttacker ? "#ef4444" : "#11ff3b";
      ctx.fill();

      // Ripple effects
      ctx.beginPath();
      ctx.arc(cx, cy, (isAttacker ? 12 : 16) + Math.sin(Date.now() / 150) * 4, 0, Math.PI * 2);
      ctx.strokeStyle = isAttacker ? "rgba(239, 68, 68, 0.2)" : "rgba(17, 255, 59, 0.2)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Labels
      ctx.fillStyle = "#ffffff";
      ctx.font = "9px monospace";
      ctx.fillText(name, cx - 30, cy - 14);
    };

    const drawGrid = () => {
      ctx.strokeStyle = "rgba(17, 255, 59, 0.05)";
      ctx.lineWidth = 0.5;

      // Vertical lines
      for (let x = 0; x < canvas.width; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = 0; y < canvas.height; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Cyber Grid Background
      drawGrid();

      // Draw Connection Lines between HQ and DCs
      ctx.beginPath();
      ctx.strokeStyle = "rgba(17, 255, 59, 0.1)";
      ctx.lineWidth = 1.5;

      const hq = nodes[0];
      const hqX = hq.x * canvas.width;
      const hqY = hq.y * canvas.height;

      for (let i = 1; i < nodes.length; i++) {
        const target = nodes[i];
        const tx = target.x * canvas.width;
        const ty = target.y * canvas.height;

        ctx.moveTo(hqX, hqY);
        ctx.lineTo(tx, ty);
      }
      ctx.stroke();

      // Spawn particles periodically
      if (Math.random() < 0.05) {
        const isAttack = Math.random() > 0.4;
        let startNode = nodes[Math.floor(Math.random() * nodes.length)];
        let endNode = nodes[Math.floor(Math.random() * nodes.length)];

        if (isAttack) {
          startNode = nodes[4]; // Botnet
          endNode = nodes[Math.floor(Math.random() * 4)]; // Core/DCs
        } else {
          startNode = nodes[Math.floor(Math.random() * 4)];
          endNode = nodes[0]; // core
        }

        if (startNode.id !== endNode.id) {
          particles.push({
            startX: startNode.x * canvas.width,
            startY: startNode.y * canvas.height,
            endX: endNode.x * canvas.width,
            endY: endNode.y * canvas.height,
            progress: 0,
            speed: 0.008 + Math.random() * 0.012,
            color: isAttack ? "#ef4444" : "#11ff3b",
            size: isAttack ? 2.5 : 2,
          });
        }
      }

      // Draw and update particles
      particles.forEach((p, idx) => {
        p.progress += p.speed;
        
        // Calculate current position
        const currentX = p.startX + (p.endX - p.startX) * p.progress;
        const currentY = p.startY + (p.endY - p.startY) * p.progress;

        ctx.beginPath();
        ctx.arc(currentX, currentY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow

        // Remove particle if it arrives
        if (p.progress >= 1) {
          particles.splice(idx, 1);
        }
      });

      // Draw Threat Nodes
      nodes.forEach((n) => {
        drawNode(n.name, n.x * canvas.width, n.y * canvas.height, n.id === "NODE-X");
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  // Generate logs simulation
  useEffect(() => {
    const targets = ["HQ Core", "SaaS BR", "DC Frankfurt", "DC Tokyo"];
    const vectors = ["SQL Injection", "DDoS Flood", "Ransomware Payload", "SSRF Leak", "Lateral Phishing"];
    const severities: ("LOW" | "MEDIUM" | "HIGH" | "CRITICAL")[] = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];

    const addLog = () => {
      const type = vectors[Math.floor(Math.random() * vectors.length)];
      const target = targets[Math.floor(Math.random() * targets.length)];
      const severity = severities[Math.floor(Math.random() * severities.length)];
      const ip = `${Math.floor(Math.random() * 223) + 1}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;

      const newLog: ThreatLog = {
        id: Math.random().toString(36).substr(2, 6).toUpperCase(),
        time: new Date().toLocaleTimeString(),
        source: ip,
        target: target,
        type: type,
        severity: severity,
        status: "ACTIVE",
      };

      setLogs((prev) => {
        const updated = [newLog, ...prev];
        return updated.slice(0, 5); // Limit logs to 5 items
      });

      // Auto-mitigate logs after 2-3 seconds
      setTimeout(() => {
        setLogs((prev) =>
          prev.map((l) => (l.id === newLog.id ? { ...l, status: "MITIGATED" } : l))
        );
      }, 2500);
    };

    // Initial logs seed
    for (let i = 0; i < 3; i++) {
      addLog();
    }

    const logInterval = setInterval(addLog, 4000);
    return () => clearInterval(logInterval);
  }, []);

  return (
    <div className="bg-[#050505]/90 border border-[#11ff3b]/20 rounded-xl overflow-hidden shadow-[0_0_40px_rgba(17,255,59,0.05)] w-full">
      {/* HUD Header */}
      <div className="bg-[#0c0c0c] border-b border-[#11ff3b]/10 px-4 py-3 flex items-center justify-between text-zinc-400 font-mono text-xs">
        <div className="flex items-center space-x-2">
          <Terminal className="h-4 w-4 text-[#11ff3b] animate-pulse" />
          <span className="font-bold text-white uppercase tracking-wider">
            Vector Simulation Engine
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <span className="flex items-center gap-1">
            <Cpu className="h-3 w-3 text-zinc-500 animate-spin" /> Live Simulation
          </span>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#11ff3b] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#11ff3b]"></span>
          </span>
        </div>
      </div>

      {/* Grid Canvas */}
      <div className="relative bg-[#050505]">
        <canvas ref={canvasRef} className="block w-full h-[240px] sm:h-[300px]" />
        <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-[#050505]/80 border border-[#11ff3b]/20 rounded px-2 py-0.5 font-mono text-[9px] text-[#11ff3b]">
          <Eye className="h-2.5 w-2.5" /> SECURE CONSOLE
        </div>
      </div>

      {/* Terminal logs list */}
      <div className="bg-[#080808] border-t border-[#11ff3b]/10 p-3 sm:p-4 font-mono text-[10px] sm:text-xs">
        <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-2 text-zinc-500 font-bold uppercase tracking-wider">
          <span>Simulation Event Logs</span>
          <span>Status</span>
        </div>
        <div className="space-y-1.5 max-h-[120px] overflow-y-auto scrollbar-thin">
          {logs.map((log) => (
            <div
              key={log.id}
              className={`flex items-start justify-between border-l-2 pl-2 transition-all duration-300 ${
                log.status === "MITIGATED"
                  ? "border-emerald-500 bg-emerald-500/5"
                  : "border-red-500 bg-red-500/5 animate-pulse"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
                <span className="text-zinc-500">[{log.time}]</span>
                <span className="text-[#11ff3b] font-bold">[{log.id}]</span>
                <span className="text-white font-medium">{log.type}</span>
                <span className="text-zinc-400">({log.source} ➔ {log.target})</span>
                <span
                  className={`text-[9px] px-1 rounded inline-block font-bold ${
                    log.severity === "CRITICAL"
                      ? "bg-red-950/80 text-red-400 border border-red-500/20"
                      : log.severity === "HIGH"
                      ? "bg-orange-950/80 text-orange-400 border border-orange-500/20"
                      : "bg-zinc-900 text-zinc-400"
                  }`}
                >
                  {log.severity}
                </span>
              </div>
              <div className="flex items-center gap-1 text-[9px] sm:text-xs">
                {log.status === "MITIGATED" ? (
                  <span className="text-emerald-400 flex items-center font-bold uppercase tracking-widest gap-0.5">
                    <ShieldCheck className="h-3 w-3" /> MITIGATED
                  </span>
                ) : (
                  <span className="text-red-400 flex items-center font-bold uppercase tracking-widest gap-0.5">
                    <ShieldAlert className="h-3 w-3 animate-bounce" /> ACTIVE
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
