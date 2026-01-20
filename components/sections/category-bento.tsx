'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from "@/lib/utils"
import { ExternalLink, Zap, Globe, ShieldCheck } from 'lucide-react'

const categories = [
    {
        title: "Global Fashion (Shein)",
        description: "The latest trends in clothing, accessories, and shoes from across the globe.",
        className: "md:col-span-2 md:row-span-2",
        icon: <Zap className="w-8 h-8 text-yellow-400" />,
        bg: "bg-blue-600/20",
        link: "/shein"
    },
    {
        title: "Bulk Electronics (Alibaba)",
        description: "Wholesale prices on phones, laptops, and more.",
        className: "md:col-span-1 md:row-span-1",
        icon: <Globe className="w-6 h-6 text-blue-400" />,
        bg: "bg-purple-600/20",
        link: "/alibaba"
    },
    {
        title: "Everything (Temu)",
        description: "Amazing deals on household items and gadgets.",
        className: "md:col-span-1 md:row-span-2",
        icon: <ExternalLink className="w-6 h-6 text-pink-400" />,
        bg: "bg-orange-600/20",
        link: "/temu"
    },
    {
        title: "Safe Payments",
        description: "Secure EVC Plus & e-Dahab integration for local trust.",
        className: "md:col-span-1 md:row-span-1",
        icon: <ShieldCheck className="w-6 h-6 text-green-400" />,
        bg: "bg-green-600/20",
        link: "#payments"
    }
]

export function CategoryBento() {
    return (
        <section className="py-24 bg-black/50 overflow-hidden" id="categories">
            <div className="container px-4 mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Explore Our Sources</h2>
                    <p className="text-white/50 max-w-xl mx-auto">We connect you to the biggest marketplaces in the world with local support.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px] max-w-6xl mx-auto">
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={cn(
                                "group relative overflow-hidden rounded-3xl p-8 border border-white/10 transition-all hover:border-yellow-400/50",
                                cat.className,
                                cat.bg
                            )}
                        >
                            <div className="relative z-10 flex flex-col justify-between h-full">
                                <div>
                                    <div className="mb-4 inline-block p-3 rounded-2xl bg-black/40 border border-white/5 shadow-inner">
                                        {cat.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">{cat.title}</h3>
                                    <p className="text-white/60 text-sm max-w-[200px] group-hover:text-white/80 transition-colors">
                                        {cat.description}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 text-white/40 group-hover:text-yellow-400 transition-colors text-xs font-bold uppercase tracking-widest mt-4">
                                    View Catalog <ExternalLink className="w-3 h-3" />
                                </div>
                            </div>

                            {/* Decorative backgrounds */}
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity">
                                {React.cloneElement(cat.icon as React.ReactElement, { className: "w-32 h-32" })}
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
