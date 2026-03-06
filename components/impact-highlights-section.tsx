export function ImpactHighlightsSection() {
  const highlights = [
    {
      value: "25+",
      label: "Years of industry expertise in skincare innovation and science-driven formulations.",
    },
    {
      value: "8+",
      label: "High-quality skincare products developed with advanced formulations and trusted ingredients.",
    },
  ]

  return (
    <section id="impact-highlights" className="px-6 pb-16 md:pb-24">
      <div className="container mx-auto max-w-5xl">
        <div className="mx-auto w-full max-w-6xl rounded-3xl bg-gradient-to-r from-gray-900 via-black to-gray-800 p-6 md:p-10">
          <p className="text-sm uppercase tracking-wider text-white mb-2">OUR IMPACT / HIGHLIGHTS</p>
          <h2 className="text-2xl md:text-[2.1rem] font-medium text-white mb-6 md:mb-8 tracking-tight text-left">
            Milestones that reflect our commitment
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {highlights.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                <p className="text-4xl md:text-5xl font-medium text-white tracking-tight mb-2">{item.value}</p>
                <p className="text-sm md:text-base text-white leading-relaxed">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
