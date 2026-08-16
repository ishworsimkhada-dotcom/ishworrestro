import { ArrowRight, MapPin } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-forest-dark">
      <div className="absolute inset-0">
        <img
          src="/Banner.jpg"
          alt="Warm Nepali restaurant ambience"
          className="h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/70 via-forest/50 to-forest-dark"></div>
      </div>

      <svg
        className="mountain-svg text-forest-dark"
        viewBox="0 0 1440 160"
        fill="currentColor"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,120 L180,40 L300,110 L480,20 L640,120 L780,60 L960,130 L1120,50 L1280,120 L1440,70 L1440,160 L0,160 Z" opacity="0.9" />
      </svg>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pb-28 pt-24 text-center sm:px-6 sm:pb-32 sm:pt-32 lg:px-8">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/40 bg-forest/40 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-brand backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-brand"></span>
          Authentic Nepali Cuisine
        </span>
        <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
          Taste the Authentic <span className="italic font-medium text-brand">Flavors</span> of the Himalayas
        </h1>
        <p className="mt-6 max-w-2xl text-base font-light text-white/85 sm:text-lg">
          Serving traditional Nepali recipes passed down since 1991 — crafted with time-honored spices,
          mountain warmth, and homely hospitality.
        </p>
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <a href="#menu" className="btn-forest group px-8 py-3.5">
            View Menu
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-none border-2 border-white/60 px-8 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand"
          >
            <MapPin size={18} />
            Find Us
          </a>
        </div>
      </div>
    </section>
  )
}
