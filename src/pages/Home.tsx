import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CalendarCheck, Check, Search, Star } from 'lucide-react';
import { CITIES, EVENT_TYPES, photographers } from '../data/photographers';
import { PhotographerCard } from '../components/PhotographerCard';
import { Reveal } from '../components/Reveal';
import { todayISO } from '../lib/format';

const steps = [
  { n: '01', title: 'Find your photographer', text: 'Filter by event, date and city. Every profile shows real work, reviews and starting prices.' },
  { n: '02', title: 'Choose a package & date', text: 'Compare clear packages and pick an open date on their live availability calendar.' },
  { n: '03', title: 'Book & confirm', text: 'Send your event details in minutes. Your photographer confirms and you’re all set.' },
];

export function Home() {
  const navigate = useNavigate();
  const [event, setEvent] = useState('');
  const [date, setDate] = useState('');
  const [city, setCity] = useState('');

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (event) params.set('event', event);
    if (date) params.set('date', date);
    if (city) params.set('city', city);
    const qs = params.toString();
    navigate(`/photographers${qs ? `?${qs}` : ''}`);
  };

  const featured = photographers.slice(0, 3);
  const quote = photographers[2].reviews[0];

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative pt-28 sm:pt-32">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow animate-fade-up">Event photography, booked simply</p>
            <h1
              className="mt-4 animate-fade-up text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl"
              style={{ animationDelay: '80ms' }}
            >
              Book the right photographer for your{' '}
              <span className="font-serif text-[1.08em] font-normal italic text-gold-deep">moment</span>.
            </h1>
            <p
              className="mt-5 max-w-lg animate-fade-up text-base leading-relaxed text-ink-muted sm:text-lg"
              style={{ animationDelay: '160ms' }}
            >
              Trusted photographers for weddings, debuts, birthdays and corporate events. See who’s free on your date and book in minutes.
            </p>

            <form
              onSubmit={onSearch}
              className="glass mt-8 grid animate-fade-up gap-3 rounded-3xl p-3 sm:grid-cols-2 sm:items-end sm:gap-x-3 sm:gap-y-3 sm:p-4"
              style={{ animationDelay: '240ms' }}
            >
              <label className="block">
                <span className="field-label">Event</span>
                <select className="field" value={event} onChange={(e) => setEvent(e.target.value)}>
                  <option value="">Any event</option>
                  {EVENT_TYPES.map((t) => (
                    <option key={t.type} value={t.type}>{t.type}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="field-label">Date</span>
                <input type="date" className="field" min={todayISO()} value={date} onChange={(e) => setDate(e.target.value)} />
              </label>
              <label className="block">
                <span className="field-label">City</span>
                <select className="field" value={city} onChange={(e) => setCity(e.target.value)}>
                  <option value="">Any city</option>
                  {CITIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>
              <button type="submit" className="btn-primary h-[42px] w-full">
                <Search size={16} /> Search
              </button>
            </form>

            <div className="mt-6 flex animate-fade-up items-center gap-3" style={{ animationDelay: '320ms' }}>
              <div className="flex -space-x-2">
                {photographers.slice(0, 4).map((p) => (
                  <img key={p.id} src={p.avatar} alt="" className="h-8 w-8 rounded-full object-cover ring-2 ring-white" />
                ))}
              </div>
              <p className="text-sm text-ink-muted">
                <span className="inline-flex items-center gap-1 font-medium text-ink">
                  <Star size={13} className="fill-gold text-gold" /> 4.9 average
                </span>{' '}
                from 400+ reviews
              </p>
            </div>
          </div>

          {/* Collage */}
          <div className="relative mx-auto w-full max-w-md animate-fade-in lg:max-w-none" style={{ animationDelay: '200ms' }}>
            <div aria-hidden className="absolute -right-10 top-6 h-72 w-72 animate-drift rounded-full bg-gold/25 blur-3xl" />
            <div aria-hidden className="absolute -left-6 bottom-0 h-56 w-56 animate-drift rounded-full bg-silver/40 blur-3xl" style={{ animationDelay: '-9s' }} />

            <div className="relative grid grid-cols-5 gap-3">
              <div className="zoom col-span-3 aspect-[3/4] overflow-hidden rounded-3xl shadow-lift">
                <img src={photographers[0].gallery[4]} alt="Wedding couple" className="h-full w-full object-cover" />
              </div>
              <div className="col-span-2 flex flex-col gap-3 pt-10">
                <div className="zoom aspect-[3/4] overflow-hidden rounded-3xl shadow-soft">
                  <img src={photographers[2].cover} alt="Reception" className="h-full w-full object-cover" />
                </div>
                <div className="zoom aspect-square overflow-hidden rounded-3xl shadow-soft">
                  <img src={photographers[4].cover} alt="Birthday" className="h-full w-full object-cover" />
                </div>
              </div>
            </div>

            <div className="glass absolute -left-2 bottom-8 flex animate-float items-center gap-3 rounded-2xl px-4 py-3 sm:-left-8">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-white">
                <Check size={16} />
              </span>
              <div>
                <p className="text-sm font-medium text-ink">Booking confirmed</p>
                <p className="text-xs text-ink-muted">Sat, Dec 19 · Wedding</p>
              </div>
            </div>

            <div
              className="glass absolute -top-3 right-2 hidden animate-float items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:flex"
              style={{ animationDelay: '-3s' }}
            >
              <img src={photographers[2].avatar} alt="" className="h-8 w-8 rounded-full object-cover" />
              <div>
                <p className="text-xs font-medium text-ink">{photographers[2].name}</p>
                <p className="flex items-center gap-1 text-[11px] text-ink-muted">
                  <Star size={11} className="fill-gold text-gold" /> 5.0 · 115 reviews
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by event */}
      <section className="container-page mt-24 sm:mt-28">
        <Reveal className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Browse by event</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">What are you celebrating?</h2>
          </div>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {EVENT_TYPES.map((t, i) => (
            <Reveal key={t.type} delay={i * 60}>
              <Link
                to={`/photographers?event=${t.type}`}
                className="zoom group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-mist transition-shadow duration-500 hover:shadow-lift"
              >
                <img src={t.image} alt={t.label} loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 text-white">
                  <p className="text-sm font-semibold">{t.label}</p>
                  <p className="text-xs text-white/80">{t.blurb}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container-page mt-24 sm:mt-28">
        <Reveal className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Featured</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Top-rated photographers</h2>
          </div>
          <Link to="/photographers" className="group hidden items-center gap-1.5 text-sm font-medium text-ink sm:inline-flex">
            View all
            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 90}>
              <PhotographerCard p={p} />
            </Reveal>
          ))}
        </div>
        <Link to="/photographers" className="btn-ghost mt-6 w-full sm:hidden">
          View all photographers
        </Link>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="container-page mt-24 scroll-mt-28 sm:mt-28">
        <Reveal className="max-w-xl">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Booked in three simple steps</h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <div className="h-full rounded-3xl border border-line bg-white p-6 transition-all duration-500 ease-fluid hover:-translate-y-1 hover:shadow-soft">
                <span className="font-serif text-3xl italic text-gold-deep">{s.n}</span>
                <h3 className="mt-4 text-base font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="container-page mt-24 sm:mt-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} className="fill-gold text-gold" />
            ))}
          </div>
          <blockquote className="mt-5 font-serif text-2xl leading-snug text-ink sm:text-3xl">“{quote.text}”</blockquote>
          <p className="mt-5 text-sm text-ink-muted">
            <span className="font-medium text-ink">{quote.author}</span> · {quote.event}
          </p>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="container-page mt-24 sm:mt-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-gold-tint px-6 py-12 text-center sm:px-12 sm:py-16">
            <div aria-hidden className="absolute -left-16 -top-16 h-64 w-64 animate-drift rounded-full bg-gold/20 blur-3xl" />
            <div aria-hidden className="absolute -bottom-20 -right-10 h-64 w-64 animate-drift rounded-full bg-white blur-3xl" style={{ animationDelay: '-7s' }} />
            <div className="relative">
              <CalendarCheck className="mx-auto text-gold-deep" size={28} />
              <h2 className="mx-auto mt-4 max-w-lg text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Your date won’t wait. Check who’s available.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-ink-muted sm:text-base">
                Browse portfolios, compare packages and send a booking request today.
              </p>
              <Link to="/photographers" className="btn-primary group mt-7">
                Find a photographer
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
