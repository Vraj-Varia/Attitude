import React, { useEffect, useState } from 'react';
import {
  ArrowRight, CalendarDays, ChevronRight, Lock, Menu, Phone,
  Quote, Scissors, Sparkles, X
} from 'lucide-react';
import BookingModal from './components/BookingModal';
import './App.css';

const DEFAULT_DATA = {
  offers: [
    { id: 1, title: 'Bridal Glow Week', discount: '15% OFF', description: 'Complimentary trial consultation with selected bridal makeup packages.' },
    { id: 2, title: 'Hair Ritual', discount: '₹500 OFF', description: 'Save on keratin, botoplex and restorative hair spa appointments.' }
  ],
  services: [
    { id: 1, name: 'Signature Hair', category: 'Hair', price: 'From ₹800', description: 'Precision cuts, styling and finishes shaped around you.' },
    { id: 2, name: 'Colour Atelier', category: 'Colour', price: 'From ₹2,500', description: 'Dimensional, luminous colour with expert consultation.' },
    { id: 3, name: 'Skin Rituals', category: 'Skin', price: 'From ₹1,800', description: 'Advanced facials and targeted treatments for naturally radiant skin.' },
    { id: 4, name: 'Bridal Studio', category: 'Bridal', price: 'Custom quote', description: 'Calm, considered bridal artistry and complete occasion styling.' },
    { id: 5, name: 'Nail Couture', category: 'Nails', price: 'From ₹700', description: 'Meticulous manicures, gel extensions and modern nail art.' }
  ],
  testimonials: [
    { id: 1, name: 'Riya Patel', role: 'Bridal client', quote: 'The entire experience felt calm and luxurious. I felt completely like myself, only more radiant.' },
    { id: 2, name: 'Meera Shah', role: 'Colour client', quote: 'My colour is beautiful and effortless. The consultation and finish were incredibly thoughtful.' }
  ]
};

const NAV_ITEMS = [
  { route: 'home', label: 'Home' },
  { route: 'services', label: 'Services' },
  { route: 'about', label: 'About' },
  { route: 'offers', label: 'Offers' },
  { route: 'gallery', label: 'Gallery' },
  { route: 'contact', label: 'Contact' }
];

function getRoute() {
  const path = window.location.pathname.replace(/^\/|\/$/g, '').toLowerCase();
  if (path === 'admin') return 'admin';
  return NAV_ITEMS.some(item => item.route === path) ? path : 'home';
}

function loadData() {
  try {
    return { ...DEFAULT_DATA, ...JSON.parse(localStorage.getItem('attitude-salon-data') || '{}') };
  } catch {
    return DEFAULT_DATA;
  }
}

function Brand() {
  return (
    <div className="brand">
      <span className="brand-mark">A</span>
      <span className="brand-name">ATTITUDE</span>
      <span className="brand-sub">BEAUTY SALON</span>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState(getRoute);
  const [data, setData] = useState(loadData);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    const handleLocation = () => setRoute(getRoute());
    window.addEventListener('popstate', handleLocation);
    return () => window.removeEventListener('popstate', handleLocation);
  }, []);

  useEffect(() => {
    document.title = route === 'admin'
      ? 'Admin | Attitude'
      : `${route.charAt(0).toUpperCase() + route.slice(1)} | Attitude Beauty Salon`;
    window.scrollTo(0, 0);
  }, [route]);

  const navigate = (nextRoute) => {
    const target = nextRoute === 'home' ? '/' : `/${nextRoute}`;
    window.history.pushState({}, '', target);
    setRoute(nextRoute);
    setMenuOpen(false);
  };

  const saveData = (nextData) => {
    setData(nextData);
    localStorage.setItem('attitude-salon-data', JSON.stringify(nextData));
  };

  if (route === 'admin') {
    return <Admin data={data} saveData={saveData} navigate={navigate} />;
  }

  return (
    <div className="site-shell">
      <header className="site-nav">
        <button className="brand-button" onClick={() => navigate('home')} aria-label="Attitude home"><Brand /></button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Primary navigation">
          {NAV_ITEMS.map(item => (
            <button key={item.route} className={route === item.route ? 'active' : ''} onClick={() => navigate(item.route)}>
              {item.label}
            </button>
          ))}
        </nav>
        <button className="nav-book" onClick={() => setBookingOpen(true)}>Book appointment <ArrowRight size={15} /></button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        {route === 'home' && <Home data={data} navigate={navigate} openBooking={() => setBookingOpen(true)} />}
        {route === 'services' && <ServicesPage data={data} openBooking={() => setBookingOpen(true)} />}
        {route === 'about' && <AboutPage navigate={navigate} />}
        {route === 'offers' && <OffersPage data={data} openBooking={() => setBookingOpen(true)} />}
        {route === 'gallery' && <GalleryPage />}
        {route === 'contact' && <ContactPage openBooking={() => setBookingOpen(true)} />}
      </main>

      <Footer navigate={navigate} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}

function PageHero({ eyebrow, title, text, image }) {
  return (
    <section className="page-hero" style={{ '--page-image': `url(${image})` }}>
      <div className="page-hero-shade" />
      <div className="page-hero-copy glass-panel">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}

function Home({ data, navigate, openBooking }) {
  return (
    <>
      <section className="home-hero">
        <img src="/assets/salon_interior.png" alt="Attitude salon interior" />
        <div className="home-overlay" />
        <div className="home-content">
          <span className="eyebrow light">Vadodara · Beauty & Wellness</span>
          <h1>Beauty, elevated<br />to an art form.</h1>
          <p>Thoughtful artistry. Exceptional care. A beauty experience designed entirely around you.</p>
          <div className="hero-actions">
            <button className="primary-light" onClick={openBooking}>Reserve your visit <ArrowRight size={16} /></button>
            <button className="text-light" onClick={() => navigate('services')}>Explore services</button>
          </div>
        </div>
        <div className="home-glass-strip">
          {data.services.slice(0, 3).map(service => (
            <button key={service.id} onClick={() => navigate('services')}>
              <Sparkles size={17} />
              <span><strong>{service.name}</strong><small>{service.category}</small></span>
            </button>
          ))}
        </div>
      </section>

      <section className="intro-section">
        <div className="section-heading">
          <span className="eyebrow">The Attitude experience</span>
          <h2>Refined craft,<br />personal to you.</h2>
        </div>
        <div className="intro-copy">
          <p>We pair modern technique with warm, considered service to create beauty that feels as good as it looks.</p>
          <button className="text-dark" onClick={() => navigate('about')}>Discover our story <ChevronRight size={15} /></button>
        </div>
      </section>

      <section className="featured-services">
        {data.services.slice(0, 4).map((service, index) => (
          <article className="featured-card" key={service.id}>
            <div className="featured-index">0{index + 1}</div>
            <Scissors size={22} />
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <span>{service.price}</span>
          </article>
        ))}
      </section>

      <section className="home-offers">
        <div className="home-section-heading">
          <div><span className="eyebrow">Available now</span><h2>Salon offers</h2></div>
          <button className="text-dark" onClick={() => navigate('offers')}>View all offers <ChevronRight size={15} /></button>
        </div>
        <div className="home-offer-grid">
          {data.offers.slice(0, 2).map(offer => (
            <article className="home-offer-card" key={offer.id}>
              <strong>{offer.discount}</strong>
              <div><h3>{offer.title}</h3><p>{offer.description}</p></div>
              <button onClick={openBooking} aria-label={`Book ${offer.title}`}><ArrowRight size={18} /></button>
            </article>
          ))}
        </div>
      </section>

      <section className="home-gallery-preview">
        <div className="home-section-heading">
          <div><span className="eyebrow">Our work</span><h2>Recent transformations</h2></div>
          <button className="text-dark" onClick={() => navigate('gallery')}>Open gallery <ChevronRight size={15} /></button>
        </div>
        <div className="home-gallery-grid">
          {[
            ['/assets/hero_bridal.png', 'Bridal'],
            ['/assets/hair_spa.png', 'Hair'],
            ['/assets/nail_art.png', 'Nails'],
            ['/assets/after_makeover.png', 'Makeover']
          ].map(([src, label]) => (
            <button key={src} onClick={() => navigate('gallery')}>
              <img src={src} alt={`${label} work`} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="testimonial-section">
        <div className="section-heading"><span className="eyebrow">Client stories</span><h2>Felt. Remembered.</h2></div>
        <div className="testimonial-grid">
          {data.testimonials.map(testimonial => (
            <blockquote className="testimonial-card glass-panel" key={testimonial.id}>
              <Quote size={28} />
              <p>“{testimonial.quote}”</p>
              <footer><strong>{testimonial.name}</strong><span>{testimonial.role}</span></footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="home-visit">
        <div>
          <span className="eyebrow">Plan your visit</span>
          <h2>Ready for your<br />next look?</h2>
        </div>
        <div>
          <p>Monday–Sunday · 10:00 AM–8:00 PM<br />Vadodara, Gujarat</p>
          <button className="primary-dark" onClick={openBooking}>Book appointment <ArrowRight size={15} /></button>
        </div>
      </section>
    </>
  );
}

function ServicesPage({ data, openBooking }) {
  return (
    <>
      <PageHero eyebrow="Our services" title="Carefully curated." text="Modern artistry and restorative rituals, tailored to you." image="/assets/hair_spa.png" />
      <section className="content-section">
        <div className="service-list">
          {data.services.map((service, index) => (
            <article className="service-row" key={service.id}>
              <span className="service-number">0{index + 1}</span>
              <div><span className="eyebrow">{service.category}</span><h2>{service.name}</h2></div>
              <p>{service.description}</p>
              <div className="service-price"><strong>{service.price}</strong><button onClick={openBooking}>Book <ArrowRight size={14} /></button></div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function AboutPage({ navigate }) {
  return (
    <>
      <PageHero eyebrow="Our story" title="Where beauty feels personal." text="Expert hands, honest guidance and a deeply welcoming experience." image="/assets/salon_interior.png" />
      <section className="story-section">
        <div className="story-image"><img src="/assets/hero_bridal.png" alt="Bridal artistry" /></div>
        <div className="story-copy">
          <span className="eyebrow">The salon</span>
          <h2>Confidence begins with feeling understood.</h2>
          <p>Attitude is an elevated beauty destination in Vadodara for hair, skin, bridal and occasion artistry. Every appointment begins with a conversation and ends with a result that feels distinctly yours.</p>
          <p>Our approach is unhurried, transparent and grounded in craft—because lasting beauty is never one-size-fits-all.</p>
          <button className="text-dark" onClick={() => navigate('services')}>View our services <ChevronRight size={15} /></button>
        </div>
      </section>
      <section className="values-strip">
        {['Personal consultation', 'Premium products', 'Expert artistry', 'Warm hospitality'].map(value => <span key={value}>{value}</span>)}
      </section>
    </>
  );
}

function OffersPage({ data, openBooking }) {
  return (
    <>
      <PageHero eyebrow="Exclusive offers" title="A little extra luxury." text="Limited salon experiences created for this season." image="/assets/nail_art.png" />
      <section className="content-section">
        <div className="offer-grid">
          {data.offers.map((offer, index) => (
            <article className="offer-card glass-panel" key={offer.id}>
              <span>Offer 0{index + 1}</span>
              <h2>{offer.title}</h2>
              <strong>{offer.discount}</strong>
              <p>{offer.description}</p>
              <button onClick={openBooking}>Claim offer <ArrowRight size={15} /></button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function GalleryPage() {
  const images = [
    ['/assets/hero_bridal.png', 'Bridal artistry'],
    ['/assets/hair_spa.png', 'Hair ritual'],
    ['/assets/nail_art.png', 'Nail couture'],
    ['/assets/before_makeover.png', 'Before'],
    ['/assets/after_makeover.png', 'After']
  ];
  return (
    <>
      <PageHero eyebrow="The gallery" title="A portfolio of feeling." text="Colour, shape, occasion and transformation." image="/assets/after_makeover.png" />
      <section className="content-section">
        <div className="gallery-grid">
          {images.map(([src, label]) => (
            <figure key={src}><img src={src} alt={label} /><figcaption>{label}</figcaption></figure>
          ))}
        </div>
      </section>
    </>
  );
}

function ContactPage({ openBooking }) {
  return (
    <>
      <PageHero eyebrow="Visit us" title="Your next favourite look awaits." text="Appointments and enquiries." image="/assets/salon_interior.png" />
      <section className="content-section contact-layout">
        <div>
          <span className="eyebrow">Attitude Beauty Salon</span>
          <h2>Let’s plan your visit.</h2>
          <p>Vadodara, Gujarat</p>
          <p>Monday – Sunday · 10:00 AM – 8:00 PM</p>
          <div className="contact-actions">
            <button className="primary-dark" onClick={openBooking}><CalendarDays size={17} /> Book appointment</button>
            <a href="tel:+919999999999"><Phone size={17} /> Call the salon</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
          <input aria-label="Name" placeholder="Your name" />
          <input aria-label="Phone" placeholder="Phone number" />
          <textarea aria-label="Message" placeholder="How can we help?" rows="5" />
          <button className="primary-dark" type="submit">Send enquiry <ArrowRight size={15} /></button>
        </form>
      </section>
    </>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="site-footer">
      <Brand />
      <div className="footer-links">
        {NAV_ITEMS.map(item => <button key={item.route} onClick={() => navigate(item.route)}>{item.label}</button>)}
      </div>
      <div className="footer-social"><a href="#" aria-label="Instagram">IG</a></div>
      <small>© {new Date().getFullYear()} Attitude Beauty Salon</small>
    </footer>
  );
}

function Admin({ data, saveData, navigate }) {
  const [unlocked, setUnlocked] = useState(sessionStorage.getItem('attitude-admin') === 'true');
  const [pin, setPin] = useState('');
  const [tab, setTab] = useState('services');
  const [draft, setDraft] = useState(data);

  const unlock = (event) => {
    event.preventDefault();
    if (pin === '2468') {
      sessionStorage.setItem('attitude-admin', 'true');
      setUnlocked(true);
    }
  };

  const addItem = (collection) => {
    const id = Date.now();
    const templates = {
      services: { id, name: 'New service', category: 'Category', price: 'Price', description: 'Service description.' },
      offers: { id, title: 'New offer', discount: 'Offer', description: 'Offer description.' },
      testimonials: { id, name: 'Client name', role: 'Client', quote: 'Testimonial text.' }
    };
    setDraft({ ...draft, [collection]: [...draft[collection], templates[collection]] });
  };

  const updateItem = (collection, id, field, value) => {
    setDraft({ ...draft, [collection]: draft[collection].map(item => item.id === id ? { ...item, [field]: value } : item) });
  };

  const removeItem = (collection, id) => {
    setDraft({ ...draft, [collection]: draft[collection].filter(item => item.id !== id) });
  };

  if (!unlocked) {
    return (
      <div className="admin-login">
        <form onSubmit={unlock} className="admin-login-card glass-panel">
          <Lock size={24} />
          <span className="eyebrow">Private access</span>
          <h1>Salon admin</h1>
          <input type="password" value={pin} onChange={e => setPin(e.target.value)} placeholder="Enter PIN" autoFocus />
          <button type="submit" className="primary-dark">Unlock</button>
          <button type="button" className="admin-back" onClick={() => navigate('home')}>Return to website</button>
        </form>
      </div>
    );
  }

  const fields = tab === 'services'
    ? ['name', 'category', 'price', 'description']
    : tab === 'offers'
      ? ['title', 'discount', 'description']
      : ['name', 'role', 'quote'];

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Brand />
        <nav>
          {['services', 'offers', 'testimonials'].map(name => (
            <button key={name} className={tab === name ? 'active' : ''} onClick={() => setTab(name)}>
              {name.charAt(0).toUpperCase() + name.slice(1)}
            </button>
          ))}
        </nav>
        <button className="admin-view-site" onClick={() => navigate('home')}>View website <ArrowRight size={14} /></button>
      </aside>
      <main className="admin-main">
        <header><div><span className="eyebrow">Content manager</span><h1>{tab.charAt(0).toUpperCase() + tab.slice(1)}</h1></div><button className="primary-dark" onClick={() => saveData(draft)}>Save changes</button></header>
        <div className="admin-editor">
          {draft[tab].map(item => (
            <article className="admin-item" key={item.id}>
              {fields.map(field => (
                <label key={field}>
                  <span>{field}</span>
                  {field === 'description' || field === 'quote'
                    ? <textarea value={item[field]} onChange={e => updateItem(tab, item.id, field, e.target.value)} />
                    : <input value={item[field]} onChange={e => updateItem(tab, item.id, field, e.target.value)} />}
                </label>
              ))}
              <button className="delete-item" onClick={() => removeItem(tab, item.id)}>Remove</button>
            </article>
          ))}
          <button className="add-item" onClick={() => addItem(tab)}>+ Add {tab === 'testimonials' ? 'testimonial' : tab.slice(0, -1)}</button>
        </div>
      </main>
    </div>
  );
}
