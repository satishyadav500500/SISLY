import Link from "next/link"
import { Poppins } from "next/font/google"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500"],
})

export function ClientLogos() {
  return (
    <section className="px-6 pt-20 md:pt-28 pb-16 md:pb-24">
      <div className="container mx-auto max-w-5xl">
        <div className="rounded-2xl border border-border bg-white p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="w-full">
              <img
                src="/founder.jpeg"
                alt="Founder"
                className="w-full h-[260px] md:h-[340px] object-cover rounded-xl"
              />
            </div>

            <div className={poppins.className}>
              <h2 className="text-2xl md:text-[2.1rem] font-medium text-black mb-4 tracking-tight">SATISH&apos;S YADAV STORY</h2>
              <div className="text-black/80 text-[15px] md:text-[17px] font-normal leading-7 max-w-xl space-y-4">
                <p>
                  Satish Yadav was inspired by a vision to create a refined range of high-quality skincare products.
                  After years of partnering with some of the best in the beauty industry, he developed a strong belief
                  that true excellence lies in the balance of innovation and inclusivity.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/our-story"
                  className="inline-flex rounded-lg border border-border bg-black px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
                >
                  Story
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className={`mt-6 overflow-hidden rounded-xl border border-border bg-white py-3 ${poppins.className}`}>
          <div className="marquee-track animate-scroll-text flex items-center whitespace-nowrap">
            <div className="marquee-group flex items-center gap-10 pr-10">
              <span className="text-sm md:text-base font-medium tracking-wide text-black">INNOVATION • INCLUSIVITY • QUALITY • SKINCARE EXCELLENCE •</span>
              <span className="text-sm md:text-base font-medium tracking-wide text-black">INNOVATION • INCLUSIVITY • QUALITY • SKINCARE EXCELLENCE •</span>
            </div>
            <div className="marquee-group flex items-center gap-10 pr-10" aria-hidden="true">
              <span className="text-sm md:text-base font-medium tracking-wide text-black">INNOVATION • INCLUSIVITY • QUALITY • SKINCARE EXCELLENCE •</span>
              <span className="text-sm md:text-base font-medium tracking-wide text-black">INNOVATION • INCLUSIVITY • QUALITY • SKINCARE EXCELLENCE •</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
