"use client";

import { motion } from "framer-motion";
import { Shield, Star, Trophy, Lightbulb, Crown } from "lucide-react";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";
import { SectionHeader } from "./ui/SectionHeader";

export const Certifications = () => {
    // Row 1: Salesforce Certifications
    const certifications = [
        {
            id: "cert_pd1",
            title: "Salesforce Certified",
            subtitle: "Platform Developer I",
            icon: (
                <div className="relative">
                    <Shield className="text-sky-400" size={32} />
                    <div className="absolute inset-0 blur-sm bg-sky-400/40 rounded-full" />
                </div>
            ),
            color: "border-sky-500/40 bg-sky-500/10 hover:border-sky-400/70",
            glow: "shadow-[0_0_30px_-10px_rgba(56,189,248,0.35)]",
        },
        {
            id: "cert_admin",
            title: "Salesforce Certified",
            subtitle: "Platform Administrator",
            icon: (
                <div className="relative">
                    <Shield className="text-blue-400" size={32} />
                    <div className="absolute inset-0 blur-sm bg-blue-400/40 rounded-full" />
                </div>
            ),
            color: "border-blue-500/40 bg-blue-500/10 hover:border-blue-400/70",
            glow: "shadow-[0_0_30px_-10px_rgba(59,130,246,0.35)]",
        },
        {
            id: "cert1",
            title: "Salesforce Certified",
            subtitle: "Data Cloud Consultant",
            icon: (
                <div className="relative">
                    <Shield className="text-cyan-300" size={32} />
                    <div className="absolute inset-0 blur-sm bg-cyan-300/40 rounded-full" />
                </div>
            ),
            color: "border-cyan-500/40 bg-cyan-500/10 hover:border-cyan-400/70",
            glow: "shadow-[0_0_30px_-10px_rgba(6,182,212,0.35)]",
        },
        {
            id: "cert_agentforce",
            title: "Salesforce Certified",
            subtitle: "Agentforce Specialist",
            icon: (
                <div className="relative">
                    <Shield className="text-fuchsia-400" size={32} />
                    <div className="absolute inset-0 blur-sm bg-fuchsia-400/40 rounded-full" />
                </div>
            ),
            color: "border-fuchsia-500/40 bg-fuchsia-500/10 hover:border-fuchsia-400/70",
            glow: "shadow-[0_0_30px_-10px_rgba(217,70,239,0.35)]",
        },
        {
            id: "cert2",
            title: "Salesforce Certified",
            subtitle: "AI Associate",
            icon: (
                <div className="relative">
                    <Shield className="text-violet-400" size={32} />
                    <div className="absolute inset-0 blur-sm bg-violet-400/40 rounded-full" />
                </div>
            ),
            color: "border-violet-500/40 bg-violet-500/10 hover:border-violet-400/70",
            glow: "shadow-[0_0_30px_-10px_rgba(167,139,250,0.35)]",
        },
    ];

    // Row 2: Achievements
    const achievements = [
        {
            id: "agentforce",
            title: "Agentblazer",
            subtitle: "Champion",
            icon: (
                <div className="relative">
                    <Trophy className="text-slate-100" size={32} />
                    <div className="absolute inset-0 blur-sm bg-slate-100/50 rounded-full" />
                </div>
            ),
            color: "border-slate-500/50 bg-slate-500/10",
            glow: "shadow-[0_0_30px_-10px_rgba(248,250,252,0.3)]",
        },
        {
            id: "innovator",
            title: "Agentblazer",
            subtitle: "Innovator",
            icon: (
                <div className="relative">
                    <Lightbulb className="text-yellow-400" size={32} />
                    <div className="absolute inset-0 blur-sm bg-yellow-400/50 rounded-full" />
                </div>
            ),
            color: "border-yellow-500/50 bg-yellow-500/10",
            glow: "shadow-[0_0_30px_-10px_rgba(234,179,8,0.3)]",
        },
        {
            id: "legend",
            title: "Agentblazer",
            subtitle: "Legend",
            icon: (
                <div className="relative">
                    <Crown className="text-violet-300" size={32} />
                    <div className="absolute inset-0 blur-sm bg-violet-300/50 rounded-full" />
                </div>
            ),
            color: "border-violet-500/50 bg-violet-500/10",
            glow: "shadow-[0_0_30px_-10px_rgba(167,139,250,0.3)]",
        },
        {
            id: "ranger",
            title: "Trailhead",
            subtitle: "Four Star Ranger",
            icon: (
                <div className="relative">
                    <div className="flex gap-1">
                        <Star className="text-yellow-400 fill-yellow-400" size={24} />
                        <Star className="text-yellow-400 fill-yellow-400" size={24} />
                        <Star className="text-yellow-400 fill-yellow-400" size={24} />
                        <Star className="text-yellow-400 fill-yellow-400" size={24} />
                    </div>
                    <div className="absolute inset-0 blur-sm bg-yellow-400/30 rounded-full" />
                </div>
            ),
            color: "border-yellow-500/50 bg-yellow-500/10",
            glow: "shadow-[0_0_30px_-10px_rgba(234,179,8,0.3)]",
        },
    ];

    return (
        <section className="py-24 relative overflow-hidden">
            {/* Simple Glow Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[200px] bg-sky-500/5 blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center gap-12">
                <SectionHeader title="Certifications & Achievements" watermark="CREDENTIALS" alignment="center" />

                <div className="flex flex-col items-center gap-8 w-full">
                    {/* Row 1: Certifications */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-wrap justify-center gap-6"
                    >
                        {certifications.map((cert) => (
                            <MagneticWrapper key={cert.id} strength={10}>
                                <div
                                    className={`flex items-center gap-4 px-6 py-3 rounded-2xl border backdrop-blur-sm transition-all hover:scale-105 cursor-pointer ${cert.color} ${cert.glow}`}
                                >
                                    <div className="shrink-0">
                                        {cert.icon}
                                    </div>
                                    <div className="flex flex-col">
                                        <div className="flex items-center gap-1.5 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                                            <span>{cert.title}</span>
                                        </div>
                                        <span className="text-white font-bold">{cert.subtitle}</span>
                                    </div>
                                </div>
                            </MagneticWrapper>
                        ))}
                    </motion.div>

                    {/* Row 2: Achievements */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-wrap justify-center gap-6"
                    >
                        {achievements.map((item) => (
                            <MagneticWrapper key={item.id} strength={10}>
                                <div
                                    className={`flex items-center gap-4 px-6 py-3 rounded-2xl border backdrop-blur-sm transition-all hover:scale-105 cursor-pointer ${item.color} ${item.glow}`}
                                >
                                    <div className="shrink-0">
                                        {item.icon}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">{item.title}</span>
                                        <span className="text-white font-bold">{item.subtitle}</span>
                                    </div>
                                </div>
                            </MagneticWrapper>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
