"use client";

import Image from "next/image";
import { FormEvent, PointerEvent, useEffect, useRef, useState } from "react";

const navigation = [
  ["Our story", "story"],
  ["Pavilions", "pavilions"],
  ["Experiences", "experiences"],
  ["Culinary", "culinary"],
  ["Wellness", "wellness"],
];

const pavilions = [
  {
    name: "Lumbung",
    image: "/images/pavilion-1.webp",
    copy: "A private bamboo hideaway inspired by Bali’s traditional rice barns.",
    detail: "King bed, Jungle view, Private pool",
  },
  {
    name: "Joglo",
    image: "/images/pavilion-2.webp",
    copy: "Sculptural bamboo, warm timber and complete seclusion in the canopy.",
    detail: "King bed, Garden view, Private pool",
  },
  {
    name: "Kecapi",
    image: "/images/pavilion-3.webp",
    copy: "An intimate retreat shaped around rest, stillness and the sounds of nature.",
    detail: "King bed, Jungle view, Outdoor bath",
  },
  {
    name: "Kunyit",
    image: "/images/pavilion-4.webp",
    copy: "A light-filled sanctuary where handcrafted interiors meet the living jungle.",
    detail: "King bed, Valley view, Private pool",
  },
  {
    name: "Soka",
    image: "/images/pavilion-5.webp",
    copy: "Space to reconnect, with sweeping views and an unmistakable sense of calm.",
    detail: "King bed, Panoramic view, Private pool",
  },
];

const dishes = [
  ["From our garden", "Seasonal produce, gathered close and served at its best."],
  ["Across the archipelago", "Indonesian recipes, aromatic spices and thoughtful modern plating."],
  ["Just for you", "Private dining in your pavilion or beneath the bamboo canopy."],
];

function Arrow({ direction = "right" }: { direction?: "right" | "down" }) {
  return (
    <svg className={direction === "down" ? "arrow down" : "arrow"} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12h15M14 6l6 6-6 6" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function ReservationDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent("Suenyo stay enquiry");
    const body = encodeURIComponent(
      `Hello Suenyo,\n\nI would like to enquire about a stay.\nArrival: ${data.get("arrival")}\nDeparture: ${data.get("departure")}\nGuests: ${data.get("guests")}\nName: ${data.get("name")}\nEmail: ${data.get("email")}`,
    );
    setSent(true);
    window.location.href = `mailto:dream@suenyo-bali.com?subject=${subject}&body=${body}`;
  }

  return (
    <dialog ref={dialogRef} className="reservation-dialog" onCancel={onClose} onClose={onClose}>
      <button className="dialog-close" onClick={onClose} aria-label="Close reservation form">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.5" /></svg>
      </button>
      <Image src="/images/logo.webp" alt="Suenyo Eco Retreat" width={190} height={54} />
      <h2>Your time in Bali</h2>
      <p>Tell us when you would like to stay. We will continue the conversation by email.</p>
      <form onSubmit={submit}>
        <label>Arrival<input name="arrival" type="date" required /></label>
        <label>Departure<input name="departure" type="date" required /></label>
        <label>Guests<select name="guests" defaultValue="2"><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option></select></label>
        <label>Name<input name="name" type="text" autoComplete="name" required /></label>
        <label className="form-wide">Email<input name="email" type="email" autoComplete="email" required /></label>
        <button className="button button-dark form-wide" type="submit">{sent ? "Email prepared" : "Send stay enquiry"}<Arrow /></button>
      </form>
    </dialog>
  );
}

export default function Suenyo() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activePavilion, setActivePavilion] = useState(0);
  const [activeDish, setActiveDish] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("in-view")),
      { threshold: 0.12 },
    );
    elements.forEach((element) => {
      observer.observe(element);
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight) element.classList.add("in-view");
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  function heroMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch" || !heroRef.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroRef.current.style.transform = `scale(1.055) translate3d(${x * -12}px, ${y * -10}px, 0)`;
  }

  function tilt(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.transform = `perspective(900px) rotateX(${y * -3}deg) rotateY(${x * 4}deg) translateZ(0)`;
  }

  function resetTilt(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a href="#home" className="brand" aria-label="Suenyo home" onClick={closeMenu}>
          <Image src="/images/logo.webp" alt="Suenyo Eco Retreat" width={148} height={42} priority />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <button className="header-book" onClick={() => setBookingOpen(true)}>Reserve<Arrow /></button>
        <button className={`menu-toggle ${menuOpen ? "open" : ""}`} aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
      </header>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <nav aria-label="Mobile navigation">
          {navigation.map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}<Arrow /></a>)}
          <button onClick={() => { closeMenu(); setBookingOpen(true); }}>Reserve your stay<Arrow /></button>
        </nav>
        <p>Pandak Gede, Tabanan, Bali</p>
      </div>

      <main>
        <section id="home" className="frame hero" onPointerMove={heroMove} onPointerLeave={() => { if (heroRef.current) heroRef.current.style.transform = "scale(1.055)"; }}>
          <div className="hero-media" ref={heroRef}>
            <Image src="/images/hero.webp" alt="Bamboo pavilions surrounded by the Tabanan jungle" fill priority sizes="100vw" />
          </div>
          <div className="hero-shade" />
          <div className="hero-lines" aria-hidden="true"><span /><span /><span /></div>
          <div className="hero-content">
            <div className="hero-wordmark"><Image src="/images/logo.webp" alt="Suenyo Eco Retreat" width={430} height={120} priority /></div>
            <div className="hero-bottom">
              <h1>Reconnect with nature.<br />Return to yourself.</h1>
              <a className="round-link" href="#story" aria-label="Discover Suenyo"><Arrow direction="down" /></a>
            </div>
          </div>
          <div className="hero-place">Tabanan <span /> Bali</div>
        </section>

        <section id="story" className="frame story">
          <div className="section-inner story-grid">
            <div className="story-copy reveal">
              <h2>A sanctuary<br />shaped by nature.</h2>
              <p>Five bamboo pavilions hidden in the Tabanan jungle, just fifteen minutes from Tanah Lot.</p>
              <p>Ancient Balinese wisdom, thoughtful hospitality and space to simply be.</p>
              <a className="text-link" href="#pavilions">Find your pavilion<Arrow /></a>
              <div className="story-facts"><div><strong>5</strong><span>private pavilions</span></div><div><strong>15</strong><span>minutes to Tanah Lot</span></div></div>
            </div>
            <div className="story-visual reveal">
              <div className="story-main-image" onPointerMove={tilt} onPointerLeave={resetTilt}>
                <Image src="/images/story.webp" alt="Suenyo bamboo pavilion in the jungle" fill sizes="(max-width: 800px) 100vw, 42vw" />
              </div>
              <div className="story-side-image"><Image src="/images/story-detail.webp" alt="Balinese details at Suenyo" fill sizes="20vw" /></div>
              <svg className="contour" viewBox="0 0 200 200" fill="none" aria-hidden="true"><path d="M100 8C45 8 10 44 10 100s35 92 90 92 90-35 90-92S155 8 100 8Z" /><path d="M100 27C55 27 29 54 29 100s26 73 71 73 71-26 71-73-26-73-71-73Z" /><path d="M100 47c-35 0-52 21-52 53s18 53 52 53 53-20 53-53-18-53-53-53Z" /></svg>
            </div>
          </div>
        </section>

        <section id="pavilions" className="frame pavilions">
          <div className="section-inner pavilion-inner">
            <div className="section-heading reveal"><h2>Five pavilions.<br />One with the jungle.</h2><p>Sacred geometry and sweeping bamboo arches create intimate spaces for deep rest.</p></div>
            <div className="pavilion-stage reveal">
              <div className="pavilion-photo">
                {pavilions.map((pavilion, index) => (
                  <Image key={pavilion.name} className={index === activePavilion ? "active" : ""} src={pavilion.image} alt={`${pavilion.name} bamboo pavilion`} fill sizes="(max-width: 800px) 100vw, 65vw" />
                ))}
                <div className="pavilion-caption"><span>{pavilions[activePavilion].detail}</span><button onClick={() => setBookingOpen(true)} aria-label={`Enquire about ${pavilions[activePavilion].name}`}><Arrow /></button></div>
              </div>
              <div className="pavilion-list" role="tablist" aria-label="Choose a pavilion">
                {pavilions.map((pavilion, index) => (
                  <button key={pavilion.name} className={index === activePavilion ? "active" : ""} onClick={() => setActivePavilion(index)} role="tab" aria-selected={index === activePavilion}>
                    <span className="pavilion-name">{pavilion.name}</span>
                    <span className="pavilion-copy">{pavilion.copy}</span>
                    <span className="pavilion-plus">{index === activePavilion ? "−" : "+"}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="experiences" className="frame experiences">
          <div className="section-inner">
            <div className="section-heading reveal"><h2>Bali, felt deeply.</h2><p>Meaningful encounters with the island’s living culture, landscapes and traditions.</p></div>
            <div className="experience-grid reveal">
              <article className="experience-card tall" onPointerMove={tilt} onPointerLeave={resetTilt}>
                <Image src="/images/ritual.webp" alt="Traditional Balinese ceremony" fill sizes="(max-width: 800px) 100vw, 33vw" />
                <div className="experience-overlay"><h3>Sacred rituals</h3><p>Ancient ceremonies led with reverence and a true sense of place.</p></div>
              </article>
              <article className="experience-card" onPointerMove={tilt} onPointerLeave={resetTilt}>
                <Image src="/images/story-detail.webp" alt="Balinese cultural experience" fill sizes="(max-width: 800px) 100vw, 33vw" />
                <div className="experience-overlay"><h3>Living culture</h3><p>Meet the traditions, flavours and creative spirit of Bali.</p></div>
              </article>
              <article className="experience-card tall" onPointerMove={tilt} onPointerLeave={resetTilt}>
                <Image src="/images/wellness-detail.webp" alt="Traditional healing at Suenyo" fill sizes="(max-width: 800px) 100vw, 33vw" />
                <div className="experience-overlay"><h3>Inner balance</h3><p>Personal journeys guided by generations of Balinese healers.</p></div>
              </article>
            </div>
          </div>
        </section>

        <section id="culinary" className="frame culinary">
          <div className="culinary-photo reveal"><Image src="/images/culinary.webp" alt="Indonesian cuisine at Suenyo" fill sizes="(max-width: 800px) 100vw, 52vw" /><div className="dish-photo"><Image src="/images/dish.webp" alt="Fresh seasonal dish" fill sizes="22vw" /></div></div>
          <div className="culinary-copy reveal">
            <h2>A taste of<br />the archipelago.</h2>
            <p>Honest Indonesian cooking, vibrant local produce and flavours that tell a story.</p>
            <div className="dish-list">
              {dishes.map(([title, copy], index) => (
                <div className={`dish-item ${index === activeDish ? "active" : ""}`} key={title}>
                  <button onClick={() => setActiveDish(index)} aria-expanded={index === activeDish}><span>{title}</span><span>{index === activeDish ? "−" : "+"}</span></button>
                  <p>{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="wellness" className="frame wellness">
          <div className="wellness-media"><Image src="/images/wellness.jpg" alt="Restorative Balinese wellness treatment" fill sizes="100vw" /></div>
          <div className="wellness-panel reveal">
            <h2>Healing that<br />begins within.</h2>
            <p>Sacred wisdom passed down through generations of Balinese healers.</p>
            <div className="wellness-list"><span>Traditional healing</span><span>Restorative massage</span><span>Mindful movement</span></div>
            <a href="#contact" className="text-link">Begin your journey<Arrow /></a>
          </div>
          <div className="wellness-orbit" aria-hidden="true"><span /><span /><span /></div>
        </section>

        <section id="contact" className="frame contact">
          <div className="contact-art" aria-hidden="true"><span /><span /><span /></div>
          <div className="contact-inner reveal">
            <h2>There is a quieter<br />Bali waiting for you.</h2>
            <p>Come home to nature, to stillness, and to yourself.</p>
            <button className="button button-light" onClick={() => setBookingOpen(true)}>Reserve your stay<Arrow /></button>
            <div className="contact-details">
              <a href="https://maps.google.com/?q=Suenyo+Eco+Retreat+Bali" target="_blank" rel="noreferrer">Tabanan, Bali</a>
              <a href="mailto:dream@suenyo-bali.com">dream@suenyo-bali.com</a>
              <a href="tel:+62811322332">+62 811 322 332</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a href="#home" className="footer-brand"><Image src="/images/logo.webp" alt="Suenyo Eco Retreat" width={148} height={42} /></a>
        <div className="footer-contact"><a href="https://maps.google.com/?q=Suenyo+Eco+Retreat+Bali" target="_blank" rel="noreferrer">Pandak Gede, Tabanan, Bali</a><a href="tel:+62811322332">+62 811 322 332</a><a href="mailto:dream@suenyo-bali.com">dream@suenyo-bali.com</a></div>
        <nav className="footer-nav" aria-label="Footer navigation">{navigation.slice(0, 3).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <div className="footer-meta"><span>© 2026 Suenyo Eco Retreat</span><a href="https://www.instagram.com/suenyo_bali/" target="_blank" rel="noreferrer">Instagram</a></div>
      </footer>

      <ReservationDialog open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
