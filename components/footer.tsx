import Link from "next/link"
import { IconBrandFacebook, IconBrandInstagram, IconBrandLinkedin } from "@tabler/icons-react"

export function Footer() {
  const footerColumns = [
    {
      title: "Company",
      links: ["About Us", "Our Story", "Founder", "Careers"],
    },
    {
      title: "Products",
      links: ["Shop", "Best Sellers", "New Arrivals"],
    },
    {
      title: "Support",
      links: ["Contact Us", "FAQ", "Shipping Information"],
    },
  ]

  return (
    <footer className="border-t border-white/15 bg-black px-6 py-12 text-white md:py-14">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <h3 className="text-xl font-medium text-white tracking-tight">SISLY</h3>
            <p className="mt-2 text-sm text-white/70">Science-Backed Skincare for Healthy Skin.</p>
            <div className="mt-4 flex items-center gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-white/70 hover:text-white transition-colors">
                <IconBrandInstagram className="h-5 w-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-white/70 hover:text-white transition-colors">
                <IconBrandFacebook className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white/70 hover:text-white transition-colors">
                <IconBrandLinkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 md:justify-items-start md:ml-auto">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h4 className="mb-3 text-sm font-medium text-white">{column.title}</h4>
                <ul className="space-y-2">
                  {column.links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="text-sm text-white/70 transition-colors hover:text-white">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-white/70 md:text-sm">© {new Date().getFullYear()} SISLY. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-4">
            <p className="text-xs text-white/70">
              Developed by <span className="text-white">M.Ashrith sai</span>
            </p>
          </div>
        </div>

      </div>
    </footer>
  )
}
