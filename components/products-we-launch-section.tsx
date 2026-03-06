export function OurCollectionSection() {
  const products = [
    { src: "/AZICERA%20SERUM.png", alt: "Azicera Serum", name: "Azicera Serum" },
    { src: "/AZICERA%20CLENSER.png", alt: "Azicera clenser", name: "Azicera clenser" },
    { src: "/AZICER%20FOAM%20CLENSER.png", alt: "Azicer foam clenser", name: "Azicer foam clenser" },
  ]

  return (
    <section id="our-collection" className="px-6 pb-16 md:pb-24">
      <div className="container mx-auto max-w-5xl">
        <div className="rounded-2xl border border-border bg-white p-6 md:p-8">
          <h2 className="text-2xl md:text-[2.1rem] font-medium text-black mb-6 md:mb-8 tracking-tight text-left">
            Our Collection
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mb-6 md:mb-8">
            {products.map((product) => (
              <div
                key={product.name}
                className="group rounded-xl border border-border bg-secondary/20 p-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={product.src}
                  alt={product.alt}
                  className="w-full h-[180px] md:h-[220px] object-cover rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <p className="mt-3 text-sm md:text-base font-medium text-black tracking-tight text-center">{product.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
