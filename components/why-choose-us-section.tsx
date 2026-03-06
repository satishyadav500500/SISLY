import Link from "next/link"
import { Award, FlaskConical, Leaf, ShieldCheck } from "lucide-react"

export function WhyChooseUsSection() {
  const points = [
    {
      title: "Science-Backed Formulations",
      description: "Carefully developed with proven ingredients for effective skincare results.",
      icon: FlaskConical,
    },
    {
      title: "Safe & Skin-Friendly",
      description: "Dermatologically tested and suitable for different skin types.",
      icon: ShieldCheck,
    },
    {
      title: "Premium Quality Ingredients",
      description:
        "SISLY uses carefully selected, high-quality ingredients known for their effectiveness and safety. Each formulation is designed to nourish, protect, and improve skin health while delivering visible and long-lasting results.",
      icon: Leaf,
    },
    {
      title: "Trusted Skincare Expertise",
      description:
        "Our products are developed with a deep understanding of modern skincare science and real skin concerns. SISLY focuses on creating reliable solutions that support healthier, brighter, and more confident skin.",
      icon: Award,
    },
  ]

  const IconOne = points[0].icon
  const IconTwo = points[1].icon
  const IconThree = points[2].icon
  const IconFour = points[3].icon

  return (
    <section id="why-choose-us" className="px-6 py-16 md:py-24">
      <div className="container mx-auto max-w-5xl">
        <div className="rounded-2xl border border-border bg-indigo-50 p-6 md:p-8">
          <h2 className="text-2xl md:text-[2.1rem] font-medium text-black mb-6 md:mb-8 tracking-tight text-left">
            Why <span className="text-indigo-500">SISLY</span> is The Right Choice for You
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-3 md:gap-4 min-h-0 md:min-h-[420px]">
            <div className="col-span-1 row-span-1 rounded-xl border border-border bg-secondary/30 p-4 md:p-5">
              <IconOne className="h-6 w-6 text-black mb-3" aria-hidden="true" />
              <h3 className="text-base md:text-lg font-medium text-black mb-2 tracking-tight">{points[0].title}</h3>
              <p className="text-sm text-black/75 leading-relaxed">{points[0].description}</p>
            </div>
            <div className="col-span-1 row-span-1 rounded-xl border border-border bg-secondary/30 p-4 md:p-5">
              <IconTwo className="h-6 w-6 text-black mb-3" aria-hidden="true" />
              <h3 className="text-base md:text-lg font-medium text-black mb-2 tracking-tight">{points[1].title}</h3>
              <p className="text-sm text-black/75 leading-relaxed">{points[1].description}</p>
            </div>
            <div className="col-span-1 row-span-1 md:row-span-2 rounded-xl border border-border bg-secondary/30 p-4 md:p-5">
              <IconThree className="h-6 w-6 text-black mb-3" aria-hidden="true" />
              <h3 className="text-base md:text-lg font-medium text-black mb-2 tracking-tight">{points[2].title}</h3>
              <p className="text-sm text-black/75 leading-relaxed">{points[2].description}</p>
              <Link
                href="/product-video"
                className="mt-4 inline-flex w-full sm:w-auto justify-center rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-600 transition-colors"
              >
                shop
              </Link>
            </div>
            <div className="col-span-1 md:col-span-2 row-span-1 rounded-xl border border-border bg-secondary/30 p-4 md:p-5">
              <IconFour className="h-6 w-6 text-black mb-3" aria-hidden="true" />
              <h3 className="text-base md:text-lg font-medium text-black mb-2 tracking-tight">{points[3].title}</h3>
              <p className="text-sm text-black/75 leading-relaxed">{points[3].description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
