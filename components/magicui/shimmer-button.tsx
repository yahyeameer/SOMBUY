'use client'

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface ShimmerButtonProps {
    children: React.ReactNode
    className?: string
    shimmerColor?: string
    background?: string
    onClick?: () => void
}

export function ShimmerButton({
    children,
    className,
    shimmerColor = "#ffffff",
    background = "rgba(0, 0, 0, 1)",
    onClick,
}: ShimmerButtonProps) {
    return (
        <motion.button
            onClick={onClick}
            className={cn(
                "group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-lg px-6 font-medium text-white shadow-xl transition-all duration-300 hover:scale-105",
                className
            )}
            style={{ background }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            <span className="relative z-10">{children}</span>
            <motion.div
                className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(100%)]"
                style={{
                    background: `linear-gradient(90deg, transparent, ${shimmerColor}, transparent)`,
                }}
                initial={{ x: "-100%" }}
                animate={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 1, ease: "easeInOut" }}
            />
        </motion.button>
    )
}
