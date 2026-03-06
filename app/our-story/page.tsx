import { Header } from "@/components/header"

export default function OurStoryPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="px-6 py-16 pt-28 md:py-24 md:pt-32">
        <div className="container mx-auto max-w-5xl">
          <div className="rounded-2xl border border-border bg-white p-6 md:p-10">
            <p className="text-sm uppercase tracking-wider text-muted-foreground">Our Story</p>
            <h1 className="mt-2 font-serif text-3xl md:text-5xl text-black">Brand Beginning</h1>

            <div className="mt-6 rounded-xl border border-border bg-muted/30 p-5 md:p-7">
              <div className="text-black/80 text-base md:text-lg leading-relaxed space-y-4">
                <p>
                  SISLY began with one clear goal: make skincare that combines trusted science with everyday ease. We
                  built the brand to simplify routines while keeping quality, safety, and ingredient clarity at the
                  center of every formula. Our early development focused on understanding common concerns like dryness,
                  uneven texture, and sensitivity so each product could address real, daily skin needs.
                </p>
                <p>
                  Our beginning is rooted in long-term skin health, not quick fixes. From research to final product,
                  each decision is made to deliver gentle, effective care people can rely on day after day. We also
                  continuously refine our formulations using customer feedback and modern dermatological insights to
                  keep improving performance without compromising skin comfort.
                </p>
                <p>
                  As we continue to grow, our focus remains the same: premium skincare that is transparent,
                  approachable, and consistent. Every launch is guided by the same standards we started with,
                  including thoughtful testing, practical routines, and formulas designed for daily confidence.
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-border bg-white p-5 md:p-7">
              <h2 className="font-serif text-2xl md:text-3xl text-black">Founders</h2>
              <p className="mt-3 text-black/80 text-base md:text-lg leading-relaxed">
                SISLY was built by founders who believed skincare should feel trustworthy, simple, and effective. Their
                shared vision shaped the brand from day one, combining product quality with a customer-first approach.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                <figure className="overflow-hidden rounded-xl border border-border bg-muted/20">
                  <img
                    src="/founder.jpeg"
                    alt="SISLY founder portrait"
                    className="h-[260px] w-full object-cover object-[center_70%]"
                  />
                </figure>
                <figure className="overflow-hidden rounded-xl border border-border bg-muted/20">
                  <img
                    src="/co%20founder.jpeg"
                    alt="SISLY co-founder portrait"
                    className="h-[260px] w-full object-cover"
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
