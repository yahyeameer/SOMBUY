'use client'

import React from 'react'
import Link from 'next/link'
import { ShoppingBag, Facebook, Twitter, Instagram, Send } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Footer() {
    return (
        <footer className="bg-black pt-24 pb-12 border-t border-white/5">
            <div className="container px-4 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <ShoppingBag className="w-8 h-8 text-yellow-400" />
                            <span className="text-2xl font-bold tracking-tighter text-white">
                                SOM<span className="text-yellow-400">BUY</span>
                            </span>
                        </Link>
                        <p className="text-white/40 text-sm leading-relaxed mb-6">
                            Somalia's premium personal shopper for international markets. We bring the world to your doorstep.
                        </p>
                        <div className="flex items-center gap-4">
                            {[Facebook, Twitter, Instagram].map((Icon, idx) => (
                                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-yellow-400 hover:text-black transition-all">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Marketplaces</h4>
                        <ul className="space-y-4">
                            {['Shein Fashion', 'Alibaba Wholesale', 'Temu Deals', 'Amazon Global'].map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-white/40 hover:text-white transition-colors text-sm">{link}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Support</h4>
                        <ul className="space-y-4">
                            {['How it Works', 'Shipping Rates', 'Customs FAQ', 'Terms of Service'].map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-white/40 hover:text-white transition-colors text-sm">{link}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-zinc-900/50 p-6 rounded-3xl border border-white/5">
                        <h4 className="text-white font-bold mb-4 uppercase tracking-widest text-xs">Newsletter</h4>
                        <p className="text-white/40 text-xs mb-6">Get latest deals from Shein & Temu directly in your inbox.</p>
                        <div className="flex flex-col gap-2">
                            <Input placeholder="Your Email" className="bg-black/50 border-white/10 text-white rounded-xl" />
                            <Button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold rounded-xl flex items-center gap-2">
                                Subscribe <Send className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-white/20 text-xs italic font-semibold">
                        © {new Date().getFullYear()} SOMBUY. Built for Somalia.
                    </p>
                    <div className="flex gap-6">
                        <span className="text-white/20 text-[10px] font-bold uppercase tracking-[0.2em]">Verified by EVC Plus</span>
                        <span className="text-white/20 text-[10px] font-bold uppercase tracking-[0.2em]">Partner of DP World</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
