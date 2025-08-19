import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="
        relative w-full
        bg-[url('/hero.png')] bg-cover bg-center
      "
    >
      {/* optional readability overlay; delete if not needed */}
      <div className="absolute inset-0 bg-black/30"></div>

      <div
        className="
          relative
          flex items-center
          min-h-[350px] md:min-h-[600px]
        "
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-white font-bold text-4xl md:text-5xl">
              New Cherry Purple just dropped
            </h1>

            <p className="text-white/90 mt-4 text-base md:text-lg">
              Everyday seamless essentials for training & everyday comfort.
            </p>

            <Link
              href="#featured"
              className="
                inline-block mt-6
                bg-white text-black
                px-6 py-3 rounded-lg font-medium
              "
            >
              Shop now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
