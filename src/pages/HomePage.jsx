import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const DESTINATIONS = [
    { name: 'Bali, Indonesia', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80', tag: 'Trending', nights: '7 nights from $899' },
    { name: 'Paris, France', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80', tag: 'Popular', nights: '5 nights from $1,199' },
    { name: 'Dubai, UAE', img: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=600&q=80', tag: 'Luxury', nights: '6 nights from $1,350' },
    { name: 'Yosemite, USA', img: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600&q=80', tag: 'Nature', nights: '4 nights from $649' },
];

const PACKAGES = [
    {
        title: 'Great Barrier Reef Cruise',
        location: 'Cairns, Australia',
        img: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=700&q=80',
        price: '$2,190',
        duration: '8 Days',
        rating: '4.9',
        reviews: '1.2k',
        tag: 'EXCLUSIVE',
    },
    {
        title: 'Amalfi Coast Serenity',
        location: 'Amalfi, Italy',
        img: 'https://images.unsplash.com/photo-1533606688076-b6683a5f5f7e?w=700&q=80',
        price: '$1,890',
        duration: '6 Days',
        rating: '4.8',
        reviews: '956',
        tag: 'BESTSELLER',
    },
    {
        title: 'Kyoto Cultural Journey',
        location: 'Kyoto, Japan',
        img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=700&q=80',
        price: '$1,650',
        duration: '7 Days',
        rating: '4.9',
        reviews: '2.1k',
        tag: 'TOP RATED',
    },
];

const FAQS = [
    { q: 'How do I book a trip?', a: 'Search your destination, pick a package, fill in traveler details and complete payment — done in under 5 minutes.' },
    { q: 'Can I modify or cancel my booking?', a: 'Yes. Free cancellation up to 48 hours before departure. Modifications are available in your dashboard.' },
    { q: 'Are flights included in packages?', a: 'Most packages include return flights. Look for the ✈ icon on listings to confirm.' },
    { q: 'Do you offer travel insurance?', a: 'We partner with leading insurers. Insurance can be added at checkout for any booking.' },
];

const TRENDING = [
    { from: 'London', to: 'Tokyo', price: '$799', days: '12 Days', img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&q=80' },
    { from: 'New York', to: 'Grand Resort Bali', price: '$1,299', days: '10 Days', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80' },
    { from: 'Sydney', to: 'Paris Romantic Tour', price: '$2,100', days: '8 Days', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80' },
];

const TESTIMONIALS = [
    { name: 'Sarah Jenkins', loc: 'New York, USA', text: '"SkyWay completely transformed our anniversary trip to Paris. The curated experiences were magical and the booking process was entirely stress-free."', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80', rating: 5 },
    { name: 'David & Emma', loc: 'London, UK', text: '"We booked the Bali Spiritual Escape. From the moment we landed, everything was handled. Best vacation of our lives without a doubt!"', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80', rating: 5 },
    { name: 'Michael Chen', loc: 'Toronto, CA', text: '"I use SkyWay for all my luxury travel now. Their customer support is top-notch and the app makes keeping track of itineraries so easy."', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80', rating: 5 },
];

const HomePage = () => {
    const navigate = useNavigate();
    const [origin, setOrigin] = useState('');
    const [dest, setDest] = useState('');
    const [date, setDate] = useState('');
    const [guests, setGuests] = useState('1');
    const [searchError, setSearchError] = useState('');
    const [activeChip, setActiveChip] = useState('Flights');
    const [openFaq, setOpenFaq] = useState(null);
    const chips = ['Flights', 'Hotels', 'Packages', 'Experiences'];

    const handleSearch = (e) => {
        e.preventDefault();
        setSearchError('');
        if (!origin.trim()) {
            setSearchError('Origin cannot be empty.');
            return;
        }
        if (!dest.trim()) {
            setSearchError('Destination cannot be empty.');
            return;
        }
        if (origin.trim().toLowerCase() === dest.trim().toLowerCase()) {
            setSearchError('Destination must be different from origin.');
            return;
        }
        if (!date) {
            setSearchError('Please select a valid check-in date.');
            return;
        }

        navigate(`/search?origin=${encodeURIComponent(origin)}&dest=${encodeURIComponent(dest)}`);
    };

    // Get today's date for min attribute
    const today = new Date().toISOString().split('T')[0];

    return (
        <div className="home">
            {/* ─── HERO ─── */}
            <section className="hero">
                <div className="hero__bg">
                    <img
                        src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=2000&q=90"
                        alt="Sky travel hero"
                    />
                    <div className="hero__overlay" />
                </div>
                <div className="container hero__content">
                    <div className="hero__text fade-in-up">
                        <p className="hero__eyebrow">✦ Premium Travel Concierge</p>
                        <h1 className="hero__title">
                            Explore the World<br />
                            <span className="hero__title-accent">with Ease.</span>
                        </h1>
                        <p className="hero__subtitle">
                            Curated journeys to over 120 destinations. Luxury experiences, seamlessly booked.
                        </p>
                    </div>

                    {/* Search Card */}
                    <div className="hero__search-card fade-in-up">
                        <div className="search-chips">
                            {chips.map(c => (
                                <button
                                    key={c}
                                    className={`chip ${activeChip === c ? 'chip-active' : 'chip-inactive'}`}
                                    onClick={() => setActiveChip(c)}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                        {searchError && (
                            <div style={{ color: 'var(--error)', background: '#ffebee', padding: '0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', fontSize: '0.875rem', fontWeight: 600 }}>
                                {searchError}
                            </div>
                        )}
                        <form className="search-form" onSubmit={handleSearch}>
                            <div className="search-field">
                                <label>From where? *</label>
                                <input
                                    type="text"
                                    placeholder="Origin city or airport"
                                    value={origin}
                                    onChange={e => setOrigin(e.target.value)}
                                    style={{ borderBottom: searchError && !origin ? '2px solid var(--error)' : 'none' }}
                                />
                            </div>
                            <div className="search-divider" />
                            <div className="search-field">
                                <label>To where? *</label>
                                <input
                                    type="text"
                                    placeholder="Destination"
                                    value={dest}
                                    onChange={e => setDest(e.target.value)}
                                    style={{ borderBottom: searchError && !dest ? '2px solid var(--error)' : 'none' }}
                                />
                            </div>
                            <div className="search-divider" />
                            <div className="search-field">
                                <label>Check-in *</label>
                                <input
                                    type="date"
                                    min={today}
                                    value={date}
                                    onChange={e => setDate(e.target.value)}
                                    style={{ borderBottom: searchError && !date ? '2px solid var(--error)' : 'none' }}
                                />
                            </div>
                            <div className="search-divider" />
                            <div className="search-field">
                                <label>Guests *</label>
                                <select
                                    style={{ background: 'transparent', border: 'none', fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 500, outline: 'none', padding: '0.25rem 0', width: '100%' }}
                                    value={guests}
                                    onChange={e => setGuests(e.target.value)}
                                >
                                    <option value="1">1 Adult</option>
                                    <option value="2">2 Adults</option>
                                    <option value="3">3 Adults</option>
                                    <option value="4">4 Adults</option>
                                    <option value="5+">5+ Adults</option>
                                </select>
                            </div>
                            <button type="submit" className="btn-primary search-btn">
                                🔍 Search
                            </button>
                        </form>
                    </div>
                </div>
                <div className="hero__stats">
                    {[['2M+', 'Happy Travelers'], ['120+', 'Destinations'], ['98%', 'Satisfaction'], ['24/7', 'Support']].map(([n, l]) => (
                        <div key={l} className="hero__stat">
                            <strong>{n}</strong>
                            <span>{l}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* ─── TRENDING OPTIONS ─── */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <p className="section-label">🔥 What's Hot</p>
                        <h2 className="section-title">Trending This Month</h2>
                        <p className="section-subtitle">Handpicked journeys our travelers love right now.</p>
                    </div>
                    <div className="trending-grid">
                        {TRENDING.map((t, i) => (
                            <div key={i} className="trending-card card">
                                <div className="trending-card__img-wrapper">
                                    <img src={t.img} alt={t.to} />
                                    <span className="badge badge-tertiary trending-card__badge">✈ {t.days}</span>
                                </div>
                                <div className="trending-card__body">
                                    <div className="trending-card__route">
                                        <span>{t.from}</span>
                                        <span className="trending-card__arrow">→</span>
                                        <span>{t.to}</span>
                                    </div>
                                    <div className="trending-card__footer">
                                        <p className="trending-card__price">From <strong>{t.price}</strong></p>
                                        <button className="btn-primary" style={{ padding: '0.5rem 1.125rem', fontSize: '0.8125rem' }} onClick={() => navigate(`/search?origin=${t.from}&dest=${t.to}`)}>View</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── POPULAR DESTINATIONS ─── */}
            <section className="section section--alt">
                <div className="container">
                    <div className="section-header">
                        <p className="section-label">🌍 Explore</p>
                        <h2 className="section-title">Popular Destinations</h2>
                        <p className="section-subtitle">Iconic places waiting for your footprint.</p>
                    </div>
                    <div className="grid-4">
                        {DESTINATIONS.map((d) => (
                            <div key={d.name} className="dest-card card" onClick={() => navigate(`/destinations/${d.name.split(',')[0].toLowerCase()}`)}>
                                <div className="dest-card__img-wrap">
                                    <img src={d.img} alt={d.name} />
                                    <span className="badge badge-primary dest-card__tag">{d.tag}</span>
                                </div>
                                <div className="dest-card__body">
                                    <h3>{d.name}</h3>
                                    <p>{d.nights}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── EXCLUSIVE PACKAGES ─── */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <p className="section-label">✦ Premium</p>
                        <h2 className="section-title">Exclusive Packages</h2>
                    </div>
                    <div className="packages-grid">
                        {PACKAGES.map((p) => (
                            <div key={p.title} className="pkg-card card">
                                <div className="pkg-card__img-wrap">
                                    <img src={p.img} alt={p.title} />
                                    <span className="badge badge-tertiary pkg-card__badge">{p.tag}</span>
                                </div>
                                <div className="pkg-card__body">
                                    <div className="pkg-card__meta">
                                        <span>📍 {p.location}</span>
                                        <span>⏱ {p.duration}</span>
                                    </div>
                                    <h3 className="pkg-card__title">{p.title}</h3>
                                    <div className="pkg-card__footer">
                                        <div>
                                            <p className="pkg-card__rating">⭐ {p.rating} <span>({p.reviews} reviews)</span></p>
                                            <p className="pkg-card__price">From <strong>{p.price}</strong> <span>/person</span></p>
                                        </div>
                                        <button className="btn-primary" style={{ fontSize: '0.875rem' }} onClick={() => navigate('/booking')}>Book Now</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── WHY SKYWAY ─── */}
            <section className="section section--alt">
                <div className="container">
                    <div className="section-header">
                        <p className="section-label">Why Us</p>
                        <h2 className="section-title">Unforgettable Experiences</h2>
                    </div>
                    <div className="why-grid">
                        {[
                            ['🛡️', 'Trusted & Secure', '100% verified partners. Your booking is protected.'],
                            ['🎯', 'Curated Only', 'Every destination hand-picked by travel experts.'],
                            ['💬', '24/7 Concierge', 'Real humans available round the clock for you.'],
                            ['💰', 'Best Price Guarantee', "Found it cheaper? We'll match it, plus 10 %."],
                        ].map(([icon, title, desc]) => (
                            <div key={title} className="why-card">
                                <span className="why-card__icon">{icon}</span>
                                <h4>{title}</h4>
                                <p>{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── STATS BANNER ─── */}
            <section className="stats-banner">
                <div className="container">
                    <div className="stats-banner__inner">
                        <div className="stats-banner__text">
                            <h2>Trusted by Over 2 Million Travelers</h2>
                            <p>Join a community of explorers who've discovered their dream destinations with SkyWay.</p>
                            <div className="stats-banner__btns">
                                <button className="btn-primary" onClick={() => navigate('/destinations')}>Start Exploring</button>
                                <button className="btn-outline" style={{ borderColor: 'rgba(255,255,255,0.6)', color: '#fff' }} onClick={() => navigate('/search')}>View Packages</button>
                            </div>
                        </div>
                        <div className="stats-banner__img">
                            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80" alt="Beach destination" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── TESTIMONIALS ─── */}
            <section className="section" style={{ background: '#fff' }}>
                <div className="container">
                    <div className="section-header">
                        <p className="section-label">Traveler Stories</p>
                        <h2 className="section-title">What They Say About Us</h2>
                    </div>
                    <div className="testimonials-grid">
                        {TESTIMONIALS.map((t, i) => (
                            <div key={i} className="testimonial-card">
                                <div className="testimonial-card__stars">{'⭐'.repeat(t.rating)}</div>
                                <p className="testimonial-card__text">{t.text}</p>
                                <div className="testimonial-card__user">
                                    <img src={t.img} alt={t.name} />
                                    <div>
                                        <h4>{t.name}</h4>
                                        <span>{t.loc}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── FAQ ─── */}
            <section className="section">
                <div className="container faq-wrapper">
                    <div className="section-header">
                        <p className="section-label">FAQ</p>
                        <h2 className="section-title">Frequently Asked Questions</h2>
                    </div>
                    <div className="faq-list">
                        {FAQS.map((item, i) => (
                            <div key={i} className={`faq-item ${openFaq === i ? 'faq-item--open' : ''}`}>
                                <button className="faq-item__q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                                    <span>{item.q}</span>
                                    <span className="faq-item__icon">{openFaq === i ? '−' : '+'}</span>
                                </button>
                                {openFaq === i && <p className="faq-item__a">{item.a}</p>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── NEWSLETTER ─── */}
            <section className="newsletter-section">
                <div className="container">
                    <div className="newsletter-card">
                        <div className="newsletter-card__text">
                            <h2>Never Miss a Great Deal</h2>
                            <p>Subscribe to our newsletter and get exclusive offers, destination guides, and travel inspiration.</p>
                        </div>
                        <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
                            <input type="email" placeholder="Enter your email address" />
                            <button type="submit" className="btn-primary">Subscribe</button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
