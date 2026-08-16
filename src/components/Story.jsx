import { Clock, Flame, HeartHandshake } from 'lucide-react'
import Reveal from './Reveal'

const highlights = [
  {
    title: '30+ Years of Craft',
    text: 'Three decades of recipes perfected and passed down, one generation to the next.',
    icon: Clock,
  },
  {
    title: 'Traditional Spices',
    text: 'Hand-ground Himalayan spices and herbs, used exactly as our forebears taught us.',
    icon: Flame,
  },
  {
    title: 'Homely Hospitality',
    text: 'The warmth of a Nepali home — every guest welcomed like family since day one.',
    icon: HeartHandshake,
  },
]

export default function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="text-sm uppercase tracking-[0.3em] text-brand">Since 1991</span>
          <h2 className="section-title mt-3">
            Our <span className="italic font-medium text-earth">Heritage</span>
          </h2>
          <div className="divider-gold mt-5"></div>
          <p className="mt-2 text-base font-light leading-relaxed text-gray-700 sm:text-lg">
            For over <strong className="font-semibold text-earth">30 years</strong>, ISHWOR RESTRO has carried
            a deep passion for authentic Nepali dining to every plate. From the fragrant, hand-ground spices
            of the highlands to the comforting warmth of <em className="font-semibold">dal bhat</em> simmered
            on a slow flame, our kitchen honors recipes passed down since 1991 — blending tradition with the
            homely hospitality that makes every guest feel like family.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {highlights.map((h, i) => (
            <Reveal
              key={h.title}
              className="group rounded-sm border-b-2 border-brand bg-white p-8 text-center shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest text-brand">
                <h.icon size={26} />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-forest">{h.title}</h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-gray-700">{h.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
