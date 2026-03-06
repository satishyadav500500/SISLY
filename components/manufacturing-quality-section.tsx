export function ManufacturingQualitySection() {
  return (
    <section className="px-6 pb-16 md:pb-24">
      <div className="container mx-auto max-w-5xl">
        <div className="rounded-3xl border border-border bg-background p-6 md:p-10">
          <div className="mb-8 md:mb-10 max-w-3xl">
            <p className="text-sm md:text-base uppercase tracking-wider text-muted-foreground mb-3">
              Manufacturing / Quality
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-4">Standards that protect every formula</h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              We follow a tightly controlled process from sourcing to final packaging. Each stage is built to maintain
              purity, stability, and consistent performance.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 md:gap-6 mb-8 md:mb-10">
            <div className="lg:col-span-3 rounded-2xl border border-border bg-secondary/25 p-2 md:p-3">
              <img
                src="/bg2.png"
                alt="Manufacturing process"
                className="w-full h-[230px] md:h-[300px] object-cover rounded-xl"
              />
            </div>
            <div className="lg:col-span-2 rounded-2xl border border-border bg-secondary/25 p-2 md:p-3">
              <img
                src="/bg1.jpg"
                alt="Quality inspection"
                className="w-full h-[230px] md:h-[300px] object-cover rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-border bg-secondary/30 p-5">
              <p className="text-foreground font-medium mb-2">Controlled Production</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every batch is monitored for formula stability, texture consistency, and purity.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-secondary/30 p-5">
              <p className="text-foreground font-medium mb-2">Quality Verification</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Raw materials and finished products pass quality checks before release.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-secondary/30 p-5">
              <p className="text-foreground font-medium mb-2">Safe Handling Protocols</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Hygienic processing and packaging standards maintain product reliability.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
