"use client"

import { Button } from "@/components/ui/3d-button"
import { Handshake } from "lucide-react"
import { motion } from "framer-motion"
import { Cormorant_Garamond } from "next/font/google"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
})

export function Hero() {
  return (
    <section className="px-6 mt-32 pt-32 min-h-[72vh] flex items-end pb-16 md:pb-24">
      <div className="container mx-auto max-w-7xl flex items-end justify-between pr-6 md:pr-12 lg:pr-16 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="self-end"
        >
          <Button variant="ai" size="lg" className="rounded-full px-8 text-base">
            Products
          </Button>
        </motion.div>

        {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={`${cormorant.className} text-3xl md:text-5xl lg:text-6xl font-semibold text-left text-white leading-[1.1] mb-0 text-balance max-w-2xl`}
          >
            Re-lock your{" "}
            <span className="inline-flex items-center gap-2">
              Radiance
              <img src="/logo.png" alt="SISLY logo" className="h-7 w-auto md:h-10" />
            </span>
          </motion.h1>
      </div>
    </section>
  )
}
