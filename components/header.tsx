import Link from "next/link"
import { Button } from "@/components/ui/3d-button"
import { Montserrat } from "next/font/google"

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500"],
})

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="relative flex items-center justify-between rounded-xl border border-white/40 bg-white/30 px-4 py-3 backdrop-blur-lg">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-xl font-semibold">
            <span className="flex flex-col leading-none">
              <span className={`${montserrat.className} font-bold tracking-[.35em]`}>SISLY</span>
              <span className={`${montserrat.className} mt-1 text-[8px] font-medium tracking-[.28em] text-black/70`}>
                PHARMA
              </span>
            </span>
            <img src="/logo.png" alt="SISLY Logo" className="h-10 w-auto ml-0.5" />
          </Link>

          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            <Link href="/our-story" className="text-sm uppercase text-foreground hover:text-primary transition-colors">
              Our Story
            </Link>
            <Link href="/product-video" className="text-sm uppercase text-foreground hover:text-primary transition-colors">
              Shop
            </Link>
            <Link href="#contact-us" className="text-sm uppercase text-foreground hover:text-primary transition-colors">
              Contact Us
            </Link>
          </nav>

          {/* CTA Button */}
          <Button variant="ai" className="rounded-full px-6">Enquiry</Button>
        </div>
      </div>
    </header>
  )
}
