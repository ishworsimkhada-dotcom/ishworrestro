import { useState } from 'react'
import { Utensils, CupSoda } from 'lucide-react'
import { menuData } from '../data/menu'
import Reveal from './Reveal'

const tabs = [
  { key: 'mains', label: 'Mains & Dishes', icon: Utensils },
  { key: 'beverages', label: 'Beverages', icon: CupSoda },
]

export default function MenuSection() {
  const [active, setActive] = useState('mains')

  return (
    <section id="menu" className="relative overflow-hidden bg-forest py-20 sm:py-28">
      <svg
        className="absolute top-0 left-0 w-full text-white/5"
        viewBox="0 0 1440 160"
        fill="currentColor"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{ transform: 'scaleY(-1)' }}
      >
        <path d="M0,120 L180,40 L300,110 L480,20 L640,120 L780,60 L960,130 L1120,50 L1280,120 L1440,70 L1440,160 L0,160 Z" opacity="0.5" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="text-sm uppercase tracking-[0.3em] text-brand">From Our Kitchen</span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
            The <span className="italic font-medium text-brand">Menu</span>
          </h2>
          <p className="mt-4 text-base font-light text-white/75">
            Hand-picked Himalayan favorites, served fresh every day.
          </p>

          <div className="mt-8 inline-flex rounded-none border border-brand/30 bg-forest-dark p-1.5">
            {tabs.map((tab) => {
              const isActive = active === tab.key
              return (
                <button
                  key={tab.key}
                  onClick={() => setActive(tab.key)}
                  className={`inline-flex items-center gap-2 rounded-none px-6 py-2.5 text-sm font-medium transition-colors duration-300 sm:px-8 ${
                    isActive
                      ? 'bg-brand text-forest'
                      : 'text-white/70 hover:text-brand'
                  }`}
                >
                  <tab.icon size={16} />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menuData[active].map((item) => (
            <article
              key={item.name}
              className="group rounded-sm border-b-2 border-brand bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm bg-forest text-brand transition-transform duration-300 group-hover:-translate-y-1">
                  <item.icon size={26} />
                </span>
                <div className="text-right">
                  <p className="font-display text-2xl font-semibold text-earth">Rs. {item.price}</p>
                  <p className="text-[11px] uppercase tracking-widest text-gray-500">NPR</p>
                </div>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-forest">{item.name}</h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-gray-700">{item.description}</p>
            </article>
          ))}
        </div>

        <p className="fade-up in-view mt-12 text-center text-sm font-light text-white/60">
          Prices listed in Nepali Rupees (Rs. NPR). Tax and service charges may apply.
        </p>
      </div>
    </section>
  )
}
