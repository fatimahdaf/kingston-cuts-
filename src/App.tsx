import { useEffect, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Clock3, Instagram, MapPin, Menu, Phone, Scissors, X } from 'lucide-react';

const shop = {
  name: 'Kingston Cuts',
  tagline: 'Barbering, considered',
  location: 'Kingston upon Thames, Surrey',
  address: 'Kingston upon Thames, KT1',
  phone: '+442079460821',
  phoneDisplay: '020 7946 0821',
  mapQuery: 'Kingston upon Thames, Surrey',
  hours: [
    ['Monday', 'Closed'],
    ['Tuesday — Friday', '9:00 — 18:00'],
    ['Saturday', '9:00 — 17:00'],
    ['Sunday', 'Closed'],
  ],
  socials: [{ label: 'Instagram', href: 'https://www.instagram.com/' }],
  stats: [
    { value: '10+', label: 'Years Experience' },
    { value: '2,500+', label: 'Haircuts Completed' },
    { value: '450+', label: 'Five-Star Reviews' },
  ],
  reviews: [
    { quote: 'The best cut I’ve had in years. No rushing, no fuss — just real care and a barber who listens.', name: 'Oliver M.', detail: 'A regular since 2022' },
    { quote: 'A brilliant little shop. The attention to detail is something else, and you leave feeling ten feet tall.', name: 'Daniel R.', detail: 'Kingston upon Thames' },
    { quote: 'More than a haircut. Good conversation, a proper coffee, and the sharpest fade in town.', name: 'Marcus T.', detail: 'A regular since 2021' },
  ],
};

const services = [
  { name: 'The Kingston Cut', desc: 'A considered cut, finished to suit you.', time: '45 min', price: '£32' },
  { name: 'Cut & Beard', desc: 'A sharp cut, beard shape and hot towel finish.', time: '60 min', price: '£45' },
  { name: 'Beard Sculpt', desc: 'Precision shaping, line-up and a warm towel.', time: '30 min', price: '£24' },
  { name: 'Skin Fade', desc: 'A clean, seamless fade with detail work.', time: '50 min', price: '£36' },
  { name: 'The Full House', desc: 'Cut, beard sculpt and a little time to reset.', time: '75 min', price: '£55' },
  { name: 'Young Gent', desc: 'A proper cut for the next generation.', time: '30 min', price: '£22' },
];

const navItems = [
  ['The shop', '#about'],
  ['Services', '#services'],
  ['The work', '#gallery'],
  ['Kind words', '#reviews'],
  ['Find us', '#contact'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((target) => target.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const submitDemoForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <div className="grain min-h-[100dvh] overflow-hidden">
      <a href="#main-content" className="skip-link" data-testid="link-skip-content">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#171511]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-3 sm:px-8 lg:px-14">
          <a href="#top" aria-label={`${shop.name} home`} data-testid="link-home" className="group flex min-w-0 items-center gap-2 sm:gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center border border-[#c7a767]/70 text-[#d8bd84] transition-colors group-hover:bg-[#c7a767] group-hover:text-[#171511] sm:h-10 sm:w-10"><Scissors size={17} strokeWidth={1.35} /></span>
            <span className="leading-none">
              <span className="serif block whitespace-nowrap text-[15px] tracking-[.015em] text-[#f1e9d8] max-[379px]:text-[13px] min-[380px]:text-[17px] sm:text-[21px] sm:tracking-[.04em]">{shop.name.toUpperCase()}</span>
              <span className="mt-1.5 block text-[6px] tracking-[.2em] text-[#c7a767] max-[379px]:hidden min-[380px]:text-[8px] min-[380px]:tracking-[.28em]">{shop.tagline.toUpperCase()}</span>
            </span>
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            {navItems.map(([label, href]) => <a key={href} data-testid={`link-nav-${href.slice(1)}`} className="text-[10px] uppercase tracking-[.15em] text-[#d4ccbb] transition-colors hover:text-[#d8bd84]" href={href}>{label}</a>)}
            <a className="btn-outline !px-5 !py-3" data-testid="link-book-header" href="#contact">Arrange a visit <ArrowUpRight size={13} /></a>
          </nav>
          <div className="mr-1 flex shrink-0 items-center gap-1.5 md:gap-3 lg:hidden">
            <a href={`tel:${shop.phone}`} aria-label="Call now" className="inline-flex items-center gap-1 text-[8px] font-semibold uppercase tracking-[.08em] text-[#d8bd84] sm:gap-1.5 sm:text-[9px] sm:tracking-[.15em]" data-testid="link-call-header"><Phone size={13} /><span className="min-[380px]:hidden">Call</span><span className="hidden min-[380px]:inline">Call now</span></a>
            <a href="#contact" aria-label="Arrange a visit" className="btn-gold !px-2.5 !py-2.5 !text-[8px] sm:!px-4 sm:!py-3 sm:!text-[9px]" data-testid="link-book-header-mobile">Book</a>
          </div>
          <button className="grid h-11 w-11 place-items-center border border-white/20 text-[#e8dfcd] lg:hidden" data-testid="button-toggle-navigation" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-white/10 bg-[#171511] px-5 py-4 lg:hidden">
          {navItems.map(([label, href]) => <a key={href} onClick={closeMenu} data-testid={`link-mobile-nav-${href.slice(1)}`} className="block border-b border-white/10 py-4 text-[11px] uppercase tracking-[.2em] text-[#e8dfcd]" href={href}>{label}</a>)}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <a onClick={closeMenu} className="btn-gold flex-1" data-testid="link-book-mobile" href="#contact">Arrange a visit <ArrowUpRight size={14} /></a>
            <a className="btn-outline flex-1" data-testid="link-call-mobile-menu" href={`tel:${shop.phone}`}><Phone size={14} /> Call now</a>
          </div>
        </nav>}
      </header>

      <main id="main-content">
        <section id="top" className="relative -mt-[76px] flex min-h-[760px] items-end bg-[#15130f] pt-28 sm:min-h-[820px] lg:min-h-[860px]">
          <div className="absolute inset-0 bg-cover bg-[center_42%]" role="img" aria-label="Barber at work in the warm, intimate Kingston Cuts shop" style={{ backgroundImage: "url('/kingston-hero.jpg')" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171511] via-[#171511]/85 to-[#171511]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171511] via-transparent to-[#171511]/55" />
          <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-1 items-end gap-10 px-5 pb-20 pt-40 sm:px-8 sm:pb-24 lg:grid-cols-[1fr_280px] lg:px-14 lg:pb-28">
            <div className="max-w-[760px]">
              <p className="eyebrow hero-entrance mb-7 flex items-center gap-3"><span className="h-px w-8 shrink-0 bg-[#c7a767]" /> {shop.location} · Est. with care</p>
              <h1 className="serif hero-entrance-delay text-[clamp(3.7rem,9vw,8rem)] leading-[.92] tracking-[-.045em] text-[#f2ecdf]">A good cut.<br /><em className="font-medium text-[#d8bd84]">A better feeling.</em></h1>
              <p className="hero-entrance-late mt-7 max-w-[430px] text-[14px] leading-7 text-[#d5d0c6] sm:text-[15px]">Thoughtful barbering, good conversation and a little time to yourself. Come in as you are. Leave looking like you.</p>
              <div className="hero-entrance-late mt-9 flex flex-wrap gap-3">
                <a className="btn-gold" data-testid="link-explore-services" href="#services">Explore our services <ArrowRight size={14} /></a>
                <a className="btn-outline" data-testid="link-visit-shop" href="#contact">Come by the shop <ArrowDown size={13} /></a>
              </div>
            </div>
            <div className="hidden justify-self-end border-l border-[#c7a767]/50 pl-5 pb-1 lg:block">
              <p className="eyebrow mb-3">A neighbourhood original</p>
              <p className="serif max-w-[205px] text-[22px] leading-[1.3] text-[#ece4d4]">Good hands.<br />Good people.<br />No shortcuts.</p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c7a767]/60 to-transparent" />
        </section>

        <div className="border-b border-white/10 bg-[#201d17]">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-5 text-center text-[9px] uppercase tracking-[.22em] text-[#bcb3a1] sm:gap-x-14 sm:py-6">
            <span>Considered craft</span><span className="text-[#c7a767]">—</span><span>Good conversation</span><span className="text-[#c7a767]">—</span><span>Kingston, Surrey</span><span className="text-[#c7a767]">—</span><span>Always a warm welcome</span>
          </div>
        </div>

        <section id="about" className="relative bg-[#e9e2d5] text-[#201d17]">
          <div className="mx-auto grid max-w-[1400px] gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[.8fr_1.2fr] lg:gap-28 lg:px-14">
            <div className="reveal">
              <p className="eyebrow !text-[#897044]">01 / The shop</p>
              <h2 className="serif mt-6 max-w-[440px] text-[clamp(2.8rem,5vw,5rem)] leading-[1.02] tracking-[-.04em]">A little slower.<br /><em>A lot sharper.</em></h2>
              <div className="mt-8 h-px w-24 bg-[#a68a54]" />
            </div>
            <div className="reveal max-w-[670px] lg:pt-12">
              <p className="text-[17px] leading-8 text-[#3b3831] sm:text-[19px]">Kingston Cuts is a neighbourhood barber shop built around a simple idea: getting a haircut should feel as good as looking in the mirror afterwards.</p>
              <p className="mt-6 text-[14px] leading-7 text-[#686052]">We take our time, get to know the way your hair moves, and make sure the details are right. No conveyor belt, no hard sell — just honest craft in a welcoming chair. Whether you’ve been with us for years or you’re walking through the door for the first time, there’s always room for you here.</p>
              <a className="mt-8 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.18em] text-[#7d6130] transition-all hover:gap-5" data-testid="link-about-booking" href="#contact">A seat is waiting <ArrowRight size={15} /></a>
            </div>
          </div>
        </section>

        <section aria-label="Shop figures" className="border-y border-[#c7a767]/25 bg-[#252119]">
          <div className="mx-auto grid max-w-[1400px] gap-7 px-5 py-12 sm:grid-cols-3 sm:px-8 sm:py-16 lg:px-14">
            {shop.stats.map((stat, i) => <div key={stat.label} className="reveal border-l border-[#c7a767]/55 pl-5 sm:pl-7" data-testid={`stat-shop-${i}`}>
              <p className="serif text-[clamp(2.4rem,5vw,4rem)] leading-none text-[#d8bd84]">{stat.value}</p>
              <p className="mt-3 text-[10px] uppercase tracking-[.18em] text-[#c4bcad]">{stat.label}</p>
            </div>)}
          </div>
          <p className="pb-5 text-center text-[9px] uppercase tracking-[.13em] text-[#a69b84]">Illustrative demo figures — not verified business data</p>
        </section>

        <section id="services" className="bg-[#171511]">
          <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32 lg:px-14">
            <div className="reveal flex flex-col justify-between gap-8 border-b border-white/15 pb-10 sm:flex-row sm:items-end">
              <div><p className="eyebrow">02 / The chair</p><h2 className="serif mt-5 text-[clamp(3rem,6vw,5.5rem)] leading-none tracking-[-.04em] text-[#f0e9db]">The good stuff.</h2></div>
              <p className="max-w-[310px] text-[13px] leading-6 text-[#aaa394]">Every service starts with a conversation. We’ll find the right cut for you — and take the time to get it right.</p>
            </div>
            <div className="mt-4 grid gap-x-14 md:grid-cols-2">
              {services.map((service, index) => <article key={service.name} data-testid={`card-service-${index}`} className="reveal group border-b border-white/15 py-7 transition-colors hover:border-[#c7a767]/70 sm:py-8" style={{ transitionDelay: `${index * 55}ms` }}>
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <h3 className="serif text-[24px] text-[#eee7d9] transition-colors group-hover:text-[#d8bd84] sm:text-[27px]" data-testid={`text-service-${index}`}>{service.name}</h3>
                    <p className="mt-2 text-[12px] leading-5 text-[#aaa394]">{service.desc}</p>
                    <p className="mt-4 flex items-center gap-2 text-[9px] uppercase tracking-[.2em] text-[#8a8377]"><Clock3 size={12} /> {service.time}</p>
                  </div>
                  <span className="serif pt-1 text-[24px] text-[#d8bd84]" data-testid={`text-price-${index}`}>{service.price}</span>
                </div>
              </article>)}
            </div>
            <div className="reveal mt-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <p className="text-[11px] leading-5 text-[#8f887c]">Prices are a guide. We’ll always agree the plan before we begin.</p>
              <a href="#contact" className="btn-gold" data-testid="link-find-chair">Find your chair <ArrowRight size={14} /></a>
            </div>
          </div>
        </section>

        <section id="gallery" className="bg-[#e9e2d5] text-[#201d17]">
          <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32 lg:px-14">
            <div className="reveal flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div><p className="eyebrow !text-[#897044]">03 / The work</p><h2 className="serif mt-5 text-[clamp(3rem,6vw,5.2rem)] leading-none tracking-[-.04em]">A closer look.</h2></div>
              <p className="max-w-[330px] text-[13px] leading-6 text-[#686052]">The small details make the whole thing. A few moments from the chair.</p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-[1.1fr_.9fr]">
              <article className="gallery-card reveal overflow-hidden bg-[#201d17]">
                <div className="grid grid-cols-2">
                  <figure className="relative m-0 overflow-hidden">
                    <img src="/before-cut.jpg" alt="Before: grown-out curls and unshaped sideburns before a barber's cut" className="gallery-image h-[330px] w-full object-cover sm:h-[470px]" data-testid="img-before-cut" loading="lazy" />
                    <figcaption className="absolute bottom-0 left-0 bg-[#171511]/85 px-4 py-3 text-[9px] uppercase tracking-[.2em] text-[#e8dfcd]">Before</figcaption>
                  </figure>
                  <figure className="relative m-0 overflow-hidden border-l border-[#e9e2d5]">
                    <img src="/fresh-cut.jpg" alt="After: clean low fade and textured crop, finished with precise detail" className="gallery-image h-[330px] w-full object-cover sm:h-[470px]" data-testid="img-after-cut" loading="lazy" />
                    <figcaption className="absolute bottom-0 left-0 bg-[#171511]/85 px-4 py-3 text-[9px] uppercase tracking-[.2em] text-[#e8dfcd]">After</figcaption>
                  </figure>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-4 text-[#e8dfcd]">
                  <p className="serif text-[18px]">A little off the sides.</p><span className="text-[9px] uppercase tracking-[.16em] text-[#b7a36e]">The transformation</span>
                </div>
              </article>
              <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-1">
                <figure className="gallery-card reveal relative m-0 min-h-[230px] overflow-hidden bg-[#201d17]">
                  <img src="/barber-detail.jpg" alt="Barber carefully refining a client's beard with a straight razor" className="gallery-image absolute inset-0 h-full w-full object-cover" data-testid="img-barber-detail" loading="lazy" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171511]/90 to-transparent px-5 pb-5 pt-16">
                    <span className="eyebrow">Patient hands</span><span className="serif mt-2 block text-[22px] text-[#f1e9d8]">The details matter.</span>
                  </figcaption>
                </figure>
                <div className="reveal flex min-h-[230px] flex-col justify-between border border-[#bdb4a4] p-6 sm:p-7">
                  <p className="eyebrow !text-[#897044]">Made for you</p>
                  <p className="serif max-w-[340px] text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.14]">Not a trend.<br /><em>Your own good thing.</em></p>
                  <a href="#contact" className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[.16em] text-[#7d6130]" data-testid="link-gallery-contact">Talk through your cut <ArrowRight size={14} /></a>
                </div>
              </div>
            </div>
            <p className="mt-5 text-[9px] uppercase tracking-[.13em] text-[#82796a]">Illustrative portfolio imagery for this demo.</p>
          </div>
        </section>

        <section className="relative overflow-hidden border-y border-[#c7a767]/30 bg-[#27231b]">
          <div className="absolute -right-20 top-[-135px] h-[420px] w-[420px] rounded-full border border-[#c7a767]/10" />
          <div className="absolute -right-5 top-[-80px] h-[300px] w-[300px] rounded-full border border-[#c7a767]/10" />
          <div className="reveal relative mx-auto grid max-w-[1400px] gap-8 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-center lg:px-14">
            <div><p className="eyebrow">Time well spent</p><p className="serif mt-5 max-w-[780px] text-[clamp(2.3rem,5vw,4.6rem)] leading-[1.06] text-[#eee7d9]">“You’re not just getting a trim.<br className="hidden sm:block" /> You’re getting <em className="text-[#d8bd84]">looked after.</em>”</p></div>
            <a className="btn-outline w-fit" data-testid="link-review-visit" href="#contact">Come see for yourself <ArrowUpRight size={14} /></a>
          </div>
        </section>

        <section id="reviews" className="bg-[#e9e2d5] text-[#201d17]">
          <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32 lg:px-14">
            <div className="reveal flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
              <div><p className="eyebrow !text-[#897044]">04 / Around the neighbourhood</p><h2 className="serif mt-5 text-[clamp(3rem,6vw,5rem)] leading-none tracking-[-.04em]">Word gets around.</h2></div>
              <p className="serif text-[20px] italic text-[#897044]">A few words from the chair.</p>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {shop.reviews.map((review, i) => <article key={review.name} data-testid={`card-review-${i}`} className="reveal flex flex-col border border-[#c7bdad] bg-[#f0eadf] p-6 sm:p-8" style={{ transitionDelay: `${i * 70}ms` }}>
                <div role="img" aria-label="Five out of five stars" className="flex gap-1 text-[#9a7740]" data-testid={`rating-review-${i}`}>{Array.from({ length: 5 }, (_, star) => <span key={star} aria-hidden="true" className="text-[13px]">★</span>)}</div>
                <blockquote className="serif mt-6 flex-1 text-[21px] leading-[1.45] text-[#302c24]" data-testid={`text-review-${i}`}>“{review.quote}”</blockquote>
                <div className="mt-7 flex items-center gap-3 border-t border-[#c7bdad] pt-5">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-[#a68a54] font-serif text-[13px] text-[#755d32]">{review.name.split(' ').map((part) => part[0]).join('')}</span>
                  <div><p className="text-[11px] font-semibold tracking-[.06em]">{review.name}</p><p className="mt-1 text-[9px] uppercase tracking-[.13em] text-[#82796a]">{review.detail}</p></div>
                </div>
              </article>)}
            </div>
            <p className="reveal mt-5 text-[9px] uppercase tracking-[.13em] text-[#82796a]" data-testid="text-review-demo-disclaimer">Illustrative review copy and figures for this website demo. Not real customer testimonials.</p>
          </div>
        </section>

        <section id="contact" className="bg-[#171511]">
          <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32 lg:px-14">
            <div className="reveal grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
              <div>
                <p className="eyebrow">05 / Your next visit</p>
                <h2 className="serif mt-6 text-[clamp(3.5rem,8vw,7rem)] leading-[.94] tracking-[-.045em] text-[#f0e9db]">Come on<br /><em className="text-[#d8bd84]">in.</em></h2>
                <p className="mt-7 max-w-[390px] text-[14px] leading-7 text-[#aaa394]">We’re right here in Kingston upon Thames. Find us, drop by, and let’s talk about your next cut.</p>
                <a className="btn-gold mt-8" data-testid="link-map" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.mapQuery)}`} target="_blank" rel="noreferrer">Open directions <ArrowUpRight size={14} /></a>
                <div className="mt-10 space-y-4 border-t border-white/15 pt-6">
                  <p className="eyebrow">Say hello</p>
                  <a href={`tel:${shop.phone}`} className="flex w-fit items-center gap-3 text-[14px] text-[#e8dfcd] hover:text-[#d8bd84]" data-testid="link-contact-phone"><Phone size={15} className="text-[#c7a767]" />{shop.phoneDisplay}</a>
            <p className="flex items-start gap-3 text-[13px] leading-6 text-[#aaa394]" data-testid="text-contact-location"><MapPin size={15} className="mt-1 shrink-0 text-[#c7a767]" /><span>{shop.address}<br />{shop.location}</span></p>
                  {shop.socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[.15em] text-[#d8bd84] hover:text-[#eee7d9]" data-testid={`link-social-${social.label.toLowerCase()}`}><Instagram size={15} /> {social.label}</a>)}
                </div>
              </div>
              <div className="space-y-10">
                <div className="border-t border-white/15 pt-7">
                  <p className="eyebrow">When the chair is open</p>
                  <div className="mt-5">
                    {shop.hours.map(([day, hours]) => <div key={day} className="flex items-center justify-between gap-3 border-b border-white/10 py-4" data-testid={`row-hours-${day.toLowerCase().replaceAll(' ', '-')}`}>
                      <span className="text-[12px] text-[#d6cfc1]">{day}</span><span className="text-right text-[11px] text-[#9e9689]">{hours}</span>
                    </div>)}
                  </div>
                  <p className="mt-6 text-[11px] leading-6 text-[#8f887c]">Walk-ins are welcome when we have room. For a guaranteed chair, get in touch before you visit.</p>
                </div>
                <div className="grid gap-5 md:grid-cols-[1fr_1fr]">
                  <div className="min-h-[220px] overflow-hidden border border-white/15 bg-[#211e18]">
                    <iframe title="Map showing Kingston upon Thames" className="map-frame h-[220px] w-full border-0" src={`https://maps.google.com/maps?q=${encodeURIComponent(shop.mapQuery)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" data-testid="frame-google-map" />
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.mapQuery)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-3 text-[9px] uppercase tracking-[.14em] text-[#d8bd84]" data-testid="link-map-fallback">Open map in Google Maps <ArrowUpRight size={12} /></a>
                  </div>
                  <form className="border border-white/15 bg-[#211e18] p-5 sm:p-6" onSubmit={submitDemoForm} onChange={() => submitted && setSubmitted(false)} data-testid="form-contact">
                    <p className="eyebrow">Leave a note</p>
                    <p className="mt-2 text-[11px] leading-5 text-[#aaa394]">A simple demo form. Nothing is sent or stored.</p>
                    <label htmlFor="visitor-name" className="mt-5 block text-[9px] uppercase tracking-[.16em] text-[#d6cfc1]">Your name</label>
                    <input id="visitor-name" name="name" className="field mt-2" placeholder="Name" required minLength={2} autoComplete="name" data-testid="input-contact-name" />
                    <label htmlFor="visitor-email" className="mt-4 block text-[9px] uppercase tracking-[.16em] text-[#d6cfc1]">Email address</label>
                    <input id="visitor-email" name="email" type="email" className="field mt-2" placeholder="you@example.com" required autoComplete="email" data-testid="input-contact-email" />
                    <label htmlFor="visitor-message" className="mt-4 block text-[9px] uppercase tracking-[.16em] text-[#d6cfc1]">What’s on your mind?</label>
                    <textarea id="visitor-message" name="message" className="field mt-2 min-h-[100px] resize-y" placeholder="Tell us a little about the cut you have in mind…" required minLength={10} data-testid="input-contact-message" />
                    <button type="submit" className="btn-gold mt-5 w-full" data-testid="button-submit-contact">Send a demo note <ArrowRight size={14} /></button>
                    {submitted && <p className="mt-4 flex items-start gap-2 text-[11px] leading-5 text-[#d8bd84]" role="status" data-testid="status-demo-submitted"><Check size={15} className="mt-0.5 shrink-0" /> Thanks — this demo form confirmed locally. Your message was not sent or saved.</p>}
                  </form>
                </div>
              </div>
            </div>
            <p className="mt-12 border-t border-white/10 pt-5 text-[9px] leading-5 tracking-[.08em] text-[#8f887c]" data-testid="text-demo-disclaimer">DEMO WEBSITE — Business details, contact information, hours, figures and testimonials shown here are illustrative placeholders, not verified real-world information.</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#12110e]">
        <div className="mx-auto grid max-w-[1400px] gap-7 px-5 py-8 sm:px-8 md:grid-cols-[1fr_1fr_auto] md:items-center lg:px-14">
          <div>
            <a href="#top" className="serif text-[16px] tracking-[.08em] text-[#e9e1d2]" data-testid="link-footer-home">{shop.name.toUpperCase()}</a>
            <p className="mt-2 text-[9px] uppercase tracking-[.16em] text-[#827b6f]">Good hands. Good people. {shop.location}.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="text-[10px] tracking-[.08em] text-[#d6cfc1]" data-testid="text-footer-address">{shop.address}</span>
            <a href={`tel:${shop.phone}`} className="text-[10px] tracking-[.08em] text-[#d6cfc1] hover:text-[#d8bd84]" data-testid="link-footer-phone">{shop.phoneDisplay}</a>
            {shop.socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[.15em] text-[#c7a767] hover:text-[#e9d19b]" data-testid={`link-footer-social-${social.label.toLowerCase()}`}><Instagram size={14} /> {social.label}</a>)}
          </div>
          <a className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[.17em] text-[#c7a767] hover:text-[#e9d19b]" href="#top" data-testid="link-back-to-top">Back to top <ArrowUpRight size={12} /></a>
        </div>
      </footer>
    </div>
  );
}

export default App;
