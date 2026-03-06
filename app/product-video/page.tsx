import { Header } from "@/components/header"

export default function ProductVideoPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <section className="px-6 pb-10 pt-28 md:pt-32">
        <div className="container mx-auto max-w-5xl">
          <video
            className="w-full rounded-2xl border border-black bg-black"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          >
            <source src="/product.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>
    </main>
  )
}
