import Image from "next/image";

export default function Hero() {
  return (
    <section
      aria-label="Define your moment"
      className="hidden w-full md:block"
    >
      <div className="relative isolate aspect-[3/1] min-h-[360px] w-full overflow-hidden rounded-[24px] bg-[#fb900e]">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(255,195,50,0.65),transparent_55%)]" />

        {/* Headline */}
        <div className="absolute left-[4.2%] top-1/2 z-20 w-[58%] -translate-y-1/2">
          <h1 className="font-black leading-[0.88] tracking-[-0.065em] text-[#111111]">
            <span className="block whitespace-nowrap text-[clamp(4rem,7.5vw,9.5rem)]">
              DEFINE
            </span>
            <span className="mt-[0.12em] block whitespace-nowrap text-[clamp(2.5rem,5.1vw,6.4rem)] tracking-[-0.055em]">
              Your Moment.
            </span>
          </h1>
        </div>

        {/* Sneaker */}
        <div className="absolute right-[5%] top-[4%] z-10 w-[45%]">
          <div className="relative aspect-[3/2] w-full">
            <Image
              src="https://res.cloudinary.com/dsnbjtkts/image/upload/v1797544915/copy_of_1_cughkg.webp"
              alt="Orange sneaker — define your moment"
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 1280px) 576px, 45vw"
              className="object-contain drop-shadow-[0_24px_18px_rgba(0,0,0,0.22)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
