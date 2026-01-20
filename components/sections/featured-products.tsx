'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Heart, ExternalLink } from 'lucide-react'
import { cn } from "@/lib/utils"
import Image from 'next/image'


const products = [
    {
        id: 1,
        name: "Luxury Silk Dress",
        price: "$45.00",
        source: "Shein",
        image: "https://images.unsplash.com/photo-1539109132271-349915757c3d?q=80&w=600&h=800&auto=format&fit=crop",
        colors: ["bg-rose-400", "bg-emerald-400", "bg-sky-400"]
    },
    {
        id: 2,
        name: "Ultra-Fast Wireless Earbuds",
        price: "$29.00",
        source: "Temu",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=600&h=800&auto=format&fit=crop",
        colors: ["bg-zinc-800", "bg-white"]
    },
    {
        id: 3,
        name: "Industrial Power Station",
        price: "$299.00",
        source: "Alibaba",
        image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=600&h=800&auto=format&fit=crop",
        colors: ["bg-yellow-500", "bg-zinc-700"]
    },
    {
        id: 4,
        name: "Mechanical Gaming Keyboard",
        price: "$55.00",
        source: "Temu",
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=600&h=800&auto=format&fit=crop",
        colors: ["bg-black", "bg-blue-500"]
    }
]

export function FeaturedProducts() {
    return (
        <section className="py-24 bg-zinc-950">
            <div className="container px-4 mx-auto">
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
                    <div className="max-w-xl">
                        <h2 className="text-4xl font-black text-white mb-4 tracking-tighter">Selected Picks</h2>
                        <p className="text-white/40">Handpicked items that are trending on international markets right now.</p>
                    </div>
                    <Button variant="link" className="text-yellow-400 p-0 font-bold uppercase tracking-widest text-xs h-auto">
                        View All Trending <ExternalLink className="ml-2 w-4 h-4" />
                    </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product, idx) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group"
                        >
                            <Card className="overflow-hidden bg-zinc-900 border-white/5 rounded-3xl group-hover:border-white/20 transition-all duration-500 shadow-2xl">
                                <CardContent className="p-0 relative aspect-[3/4]">
                                    {/* Image */}
                                    <div className="absolute inset-0 overflow-hidden">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
                                    </div>

                                    {/* Actions Overlay */}
                                    <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                                        <Button size="icon" variant="secondary" className="rounded-full shadow-lg">
                                            <Heart className="w-4 h-4" />
                                        </Button>
                                    </div>

                                    {/* Badges */}
                                    <Badge className="absolute top-4 left-4 bg-yellow-400 text-black font-bold uppercase text-[10px] px-3 py-1 rounded-full shadow-lg">
                                        {product.source}
                                    </Badge>
                                </CardContent>

                                <CardFooter className="flex flex-col p-6 items-start gap-4">
                                    <div className="w-full">
                                        <div className="flex items-center gap-1.5 mb-2">
                                            {product.colors.map((color, cIdx) => (
                                                <div key={cIdx} className={cn("w-3 h-3 rounded-full border border-white/10", color)} />
                                            ))}
                                        </div>
                                        <h3 className="text-lg font-bold text-white tracking-tight line-clamp-1">{product.name}</h3>
                                        <p className="text-xl font-black text-yellow-400">{product.price}</p>
                                    </div>

                                    <Button className="w-full bg-white hover:bg-zinc-200 text-black font-bold rounded-2xl group-hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all">
                                        <ShoppingCart className="w-4 h-4 mr-2" />
                                        Place Order
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
