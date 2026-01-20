'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ShimmerButton } from "@/components/magicui/shimmer-button"
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] dark:invert" />
            </div>

            <div className="container relative z-10 px-4 mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass border-white/20">
                        <CheckCircle2 className="w-4 h-4 text-yellow-400" />
                        <span className="text-xs font-semibold text-white/90 tracking-wider">SOMALIA'S #1 PERSONAL SHOPPER</span>
                    </div>

                    <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter leading-[1.1]">
                        Shop Global Brands, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-500">
                            Delivered Locally.
                        </span>
                    </h1>

                    <p className="text-lg md:text-2xl text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Order anything from <span className="text-white font-semibold">Shein</span>, <span className="text-white font-semibold">Alibaba</span>, or <span className="text-white font-semibold">Temu</span>. We handle the purchase, shipping, and customs for you.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <ShimmerButton className="w-full sm:w-auto h-16 px-10 text-lg" background="var(--primary)">
                            <span className="flex items-center gap-2">
                                Start Shopping <ArrowRight className="w-5 h-5" />
                            </span>
                        </ShimmerButton>

                        <button className="w-full sm:w-auto px-10 h-16 rounded-xl border border-white/10 text-white font-semibold hover:bg-white/5 transition-all flex items-center justify-center gap-2">
                            How it Works
                        </button>
                    </div>

                    {/* Source Logos */}
                    <div className="mt-20 pt-10 border-t border-white/5">
                        <p className="text-sm font-medium text-white/30 uppercase tracking-[0.3em] mb-8">Sourcing From</p>
                        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all">
                            <span className="text-2xl font-bold text-white tracking-widest">SHEIN</span>
                            <span className="text-2xl font-bold text-white tracking-widest">ALIBABA</span>
                            <span className="text-2xl font-bold text-white tracking-widest">TEMU</span>
                            <span className="text-2xl font-bold text-white tracking-widest">AMAZON</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
