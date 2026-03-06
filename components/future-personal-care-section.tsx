import { FlaskConical, Globe, HandCoins, Search } from "lucide-react"
import { Poppins } from "next/font/google"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500"],
})

export function FuturePersonalCareSection() {
  const steps = [
    {
      label: "Transparency",
      description: "Full disclosure of ingredients used & their concentration",
      icon: Search,
    },
    {
      label: "Efficacy",
      description: "Formulations developed in our in-house Laboratories",
      icon: FlaskConical,
    },
    {
      label: "Affordable",
      description: "Skincare, accessible to all",
      icon: HandCoins,
    },
    {
      label: "Only the best",
      description: "Ingredients sourced from across the world",
      icon: Globe,
    },
  ]

  return (
    <section className="px-6 pb-16 md:pb-24">
      <div className="container mx-auto max-w-5xl">
        <div className="rounded-2xl border border-border bg-white p-6 md:p-8">
          <div className={`text-center mb-8 md:mb-10 ${poppins.className}`}>
            <h2 className="text-2xl md:text-[2.1rem] font-medium text-black mb-3 tracking-tight">FUTURE OF PERSONAL CARE IS HERE</h2>
            <p className="text-black/70 text-base md:text-lg">Built on four essentials that guide every product we create.</p>
          </div>

          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${poppins.className}`}>
            {steps.map((step) => (
              <div key={step.label} className="rounded-xl border border-border bg-secondary/30 p-5 text-center">
                <step.icon className="h-6 w-6 mx-auto mb-3 text-black dark:text-white" aria-hidden="true" />
                <h3 className="text-xl font-medium text-black mb-2 tracking-tight">{step.label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-normal">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
