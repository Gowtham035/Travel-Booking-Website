import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { destinations } from '../data/destinations';
import './DestinationPage.css';

const DestinationPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const destId = id?.toLowerCase() || 'bali';
    const dest = destinations[destId] || destinations['bali'];

    const [guests, setGuests] = useState(2);
    const [checkin, setCheckin] = useState('');
    const [checkout, setCheckout] = useState('');

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    return (
        <div className="bali-page">
            {/* ─── HERO ─── */}
            <section className="bali-hero">
                <div className="bali-hero__bg">
                    <img src={dest.heroImage} alt={dest.name} />
                    <div className="bali-hero__overlay" />
                </div>
                <div className="container bali-hero__content">
                    <div className="bali-hero__breadcrumb">
                        <span onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>Home</span>
                        <span>›</span>
                        <span>Destinations</span>
                        <span>›</span>
                        <strong>{dest.name}</strong>
                    </div>
                    <h1 className="bali-hero__title">{dest.name}.</h1>
                    <p className="bali-hero__tagline">{dest.tagline}</p>
                    <div className="bali-hero__tags">
                        {dest.tags.map(t => (
                            <span key={t} className="chip chip-active" style={{ fontSize: '0.8125rem' }}>{t}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── PLAN YOUR TRIP ─── */}
            <section className="bali-plan">
                <div className="container bali-plan__grid">
                    <div className="bali-plan__info">
                        <p className="section-label">Destination Guide</p>
                        <h2 className="section-title">Plan Your Trip to {dest.name}</h2>
                        <p style={{ color: 'var(--on-surface-variant)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                            {dest.description}
                        </p>
                        <div className="bali-plan__quick-facts">
                            {dest.facts.map((fact) => (
                                <div key={fact.label} className="bali-plan__fact">
                                    <span className="bali-plan__fact-icon">{fact.icon}</span>
                                    <div>
                                        <p className="bali-plan__fact-label">{fact.label}</p>
                                        <p className="bali-plan__fact-val">{fact.val}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Trip Planner Card */}
                    <div className="bali-plan__card">
                        <h3>Plan Your Journey</h3>
                        <div className="bali-plan__fields">
                            <div className="bali-field">
                                <label>Check-in</label>
                                <input type="date" value={checkin} onChange={e => setCheckin(e.target.value)} />
                            </div>
                            <div className="bali-field">
                                <label>Check-out</label>
                                <input type="date" value={checkout} onChange={e => setCheckout(e.target.value)} />
                            </div>
                            <div className="bali-field">
                                <label>Guests</label>
                                <div className="bali-counter">
                                    <button onClick={() => setGuests(g => Math.max(1, g - 1))}>−</button>
                                    <span>{guests} Adult{guests > 1 ? 's' : ''}</span>
                                    <button onClick={() => setGuests(g => g + 1)}>+</button>
                                </div>
                            </div>
                        </div>
                        <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
                            onClick={() => navigate(`/search?origin=Any&dest=${dest.name}`)}>
                            Check Availability
                        </button>
                    </div>
                </div>
            </section>

            {/* ─── CURATED PACKAGES ─── */}
            <section className="section section--alt">
                <div className="container">
                    <div className="section-header">
                        <p className="section-label">✦ Curated For You</p>
                        <h2 className="section-title">{dest.name} Packages</h2>
                    </div>
                    <div className="bali-packages">
                        {dest.packages.map((p) => (
                            <div key={p.title} className="bali-pkg card">
                                <div className="bali-pkg__img">
                                    <img src={p.img} alt={p.title} />
                                    <div className="bali-pkg__overlay">
                                        <span>⭐ {p.rating}</span>
                                    </div>
                                </div>
                                <div className="bali-pkg__body">
                                    <div className="bali-pkg__meta">
                                        <span>⏱ {p.duration}</span>
                                        <span className="badge badge-primary">{dest.name}</span>
                                    </div>
                                    <h3>{p.title}</h3>
                                    <ul className="bali-pkg__includes">
                                        {p.includes.map(inc => <li key={inc}>✓ {inc}</li>)}
                                    </ul>
                                    <div className="bali-pkg__footer">
                                        <p>From <strong style={{ color: 'var(--primary)', fontSize: '1.25rem' }}>${p.price}</strong><span style={{ color: 'var(--on-surface-variant)', fontSize: '0.8125rem' }}>/person</span></p>
                                        <button className="btn-primary" style={{ fontSize: '0.875rem' }} onClick={() => navigate('/booking')}>Book Now</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── EXPERIENCES ─── */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <p className="section-label">🌺 Local Life</p>
                        <h2 className="section-title">Unforgettable Local Experiences</h2>
                    </div>
                    <div className="grid-3">
                        {dest.experiences.map(exp => (
                            <div key={exp.title} className="exp-card">
                                <span className="exp-card__icon">{exp.icon}</span>
                                <div>
                                    <h4>{exp.title}</h4>
                                    <p>{exp.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── GALLERY ─── */}
            <section className="section section--alt">
                <div className="container">
                    <div className="section-header">
                        <p className="section-label">📸 Gallery</p>
                        <h2 className="section-title">Captured by Travelers</h2>
                    </div>
                    <div className="bali-gallery">
                        {dest.gallery.map((g) => (
                            <div key={g.caption} className="bali-gallery__item">
                                <img src={g.url} alt={g.caption} />
                                <p>{g.caption}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── MORE DESTINATIONS ─── */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <p className="section-label">🌏 Explore More</p>
                        <h2 className="section-title">You Might Also Love</h2>
                    </div>
                    <div className="grid-3">
                        {Object.values(destinations).filter(d => d.id !== dest.id).slice(0, 3).map(d => (
                            <div key={d.name} className="more-dest card" onClick={() => navigate(`/destinations/${d.id}`)}>
                                <div style={{ height: 200, overflow: 'hidden' }}>
                                    <img src={d.heroImage} alt={d.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }} />
                                </div>
                                <div style={{ padding: '1rem' }}>
                                    <h3 style={{ fontFamily: 'var(--font-headline)', fontWeight: 700 }}>{d.name}</h3>
                                    <p style={{ color: 'var(--primary)', fontWeight: 600, marginTop: '0.25rem' }}>Explore →</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DestinationPage;
