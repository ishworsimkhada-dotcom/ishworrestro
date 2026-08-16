import { useState } from 'react'
import { MapPin, Clock, Phone, Facebook, Instagram, Linkedin, Youtube, Send } from 'lucide-react'
import Reveal from './Reveal'

const infoItems = [
  {
    label: 'Address',
    value: 'Bharatpur, Nepal',
    icon: MapPin,
  },
  {
    label: 'Open Daily',
    value: '10:00 AM – 10:00 PM',
    icon: Clock,
  },
  {
    label: 'Phone',
    value: '+977 9841-000000',
    href: 'tel:+9779841000000',
    icon: Phone,
  },
]

const socials = [
  { label: 'Facebook', icon: Facebook, href: '#' },
  { label: 'Instagram', icon: Instagram, href: '#' },
  { label: 'LinkedIn', icon: Linkedin, href: '#' },
  { label: 'YouTube', icon: Youtube, href: '#' },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    e.target.reset()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 6000)
  }

  return (
    <footer id="contact" className="relative overflow-hidden bg-forest-dark pt-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              Reserve Your <span className="italic font-medium text-brand">Table</span>
            </h2>
            <p className="mt-4 max-w-md text-base font-light text-white/75">
              Join us for a taste of the Himalayas. Book ahead for a warm seat at the family table.
            </p>

            <ul className="mt-8 space-y-5 text-sm">
              {infoItems.map((item) => (
                <li key={item.label} className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/15 text-brand">
                    <item.icon size={20} />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/50">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="mt-0.5 block font-medium transition-colors hover:text-brand">
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 font-medium">{item.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center gap-4">
              <p className="text-sm font-semibold uppercase tracking-widest text-white/60">Follow Us</p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-brand/30 text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-forest"
                  >
                    <s.icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="rounded-sm border-t-4 border-brand bg-white p-6 text-gray-700 shadow-card sm:p-8"
            >
              <h3 className="font-display text-2xl font-semibold text-forest">Book a Reservation</h3>
              <p className="mt-1 text-sm font-light">We'll confirm your table shortly.</p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="res-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-gray-500">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="res-name"
                    name="name"
                    required
                    placeholder="e.g. Sanjay Gurung"
                    className="w-full rounded-none border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
                  />
                </div>
                <div>
                  <label htmlFor="res-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-gray-500">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="res-phone"
                    name="phone"
                    required
                    placeholder="+977 98XXXXXXXX"
                    className="w-full rounded-none border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
                  />
                </div>
                <div>
                  <label htmlFor="res-party" className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-gray-500">
                    Party Size
                  </label>
                  <input
                    type="number"
                    id="res-party"
                    name="party"
                    required
                    min="1"
                    max="50"
                    placeholder="e.g. 4"
                    className="w-full rounded-none border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="res-date" className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-gray-500">
                    Date
                  </label>
                  <input
                    type="date"
                    id="res-date"
                    name="date"
                    required
                    className="w-full rounded-none border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
                  />
                </div>
              </div>

              <button type="submit" className="btn-forest group mt-7 w-full py-3.5">
                Request Reservation
                <Send size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              {submitted && (
                <p className="mt-4 rounded-sm bg-green-50 px-4 py-3 text-center text-sm font-medium text-green-700">
                  Thank you! Your reservation request has been received. We'll call you to confirm.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>

      <div className="mt-16 border-t border-brand/15 bg-forest/60 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-white/70">
            <img src="/Logo.jpg" alt="" className="h-8 w-8 rounded-full object-cover ring-1 ring-brand/40" />
            <span className="font-display font-semibold text-white">ISHWOR RESTRO</span>
            <span className="text-white/40">·</span>
            <span>Est. 1991</span>
          </div>
          <p className="text-center text-xs text-white/60">
            © {new Date().getFullYear()} ISHWOR RESTRO. Your Taste of the Himalayas. All rights reserved.
          </p>
          <p className="text-xs text-white/50">Bharatpur, Nepal</p>
        </div>
      </div>
    </footer>
  )
}
