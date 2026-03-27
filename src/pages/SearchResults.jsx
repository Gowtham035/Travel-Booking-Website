import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './SearchResults.css';

const RESULTS = [
    {
        id: 1,
        name: 'The Azure Infinity Villa',
        location: 'Oia, Santorini',
        rating: 4.97,
        reviews: 312,
        price: 680,
        img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700&q=80',
        tags: ['Pool', 'Sea View', 'Breakfast'],
        type: 'Villa',
        beds: 3,
        baths: 2,
        guests: 6,
        badge: 'SUPERHOST',
    },
    {
        id: 2,
        name: 'Cyclades Retreat & Spa',
        location: 'Fira, Santorini',
        rating: 4.92,
        reviews: 198,
        price: 490,
        img: 'https://images.unsplash.com/photo-1599481238640-4c1288750d7a?w=700&q=80',
        tags: ['Spa', 'Infinity Pool', 'Cave Suite'],
        type: 'Boutique Hotel',
        beds: 2,
        baths: 2,
        guests: 4,
        badge: 'TOP RATED',
    },
    {
        id: 3,
        name: 'Caldera View Suites',
        location: 'Imerovigli, Santorini',
        rating: 4.88,
        reviews: 256,
        price: 420,
        img: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?w=700&q=80',
        tags: ['Caldera View', 'Jacuzzi', 'Private Terrace'],
        type: 'Hotel Suite',
        beds: 1,
        baths: 1,
        guests: 2,
        badge: 'GREAT VALUE',
    },
    {
        id: 4,
        name: 'Sunset Cliffs Estate',
        location: 'Akrotiri, Santorini',
        rating: 4.95,
        reviews: 147,
        price: 890,
        img: 'https://images.unsplash.com/photo-1555800634-f0b7a5c41ae6?w=700&q=80',
        tags: ['Helipad', 'Private Chef', 'Pool'],
        type: 'Luxury Villa',
        beds: 5,
        baths: 4,
        guests: 10,
        badge: 'LUXURY',
    },
    {
        id: 5,
        name: 'Aegean Blue Apartments',
        location: 'Perissa, Santorini',
        rating: 4.79,
        reviews: 389,
        price: 210,
        img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=700&q=80',
        tags: ['Beach Access', 'Kitchen', 'Wi-Fi'],
        type: 'Apartment',
        beds: 1,
        baths: 1,
        guests: 2,
        badge: null,
    },
    {
        id: 6,
        name: 'Oia Cave House',
        location: 'Oia, Santorini',
        rating: 5.0,
        reviews: 88,
        price: 750,
        img: 'https://images.unsplash.com/photo-1551882547-ff40c4fe1fa7?w=700&q=80',
        tags: ['Cave Architecture', 'Plunge Pool', 'Concierge'],
        type: 'Cave Suite',
        beds: 2,
        baths: 2,
        guests: 4,
        badge: 'RARE FIND',
    },
];

const TYPES = ['All', 'Villa', 'Hotel Suite', 'Boutique Hotel', 'Apartment', 'Cave Suite', 'Luxury Villa'];
const SORT_OPTIONS = ['Recommended', 'Price: Low to High', 'Price: High to Low', 'Rating'];

const SearchResults = () => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    const fromParam = searchParams.get('origin') || 'Any';
    const toParam = searchParams.get('dest') || 'Santorini';

    const [origin, setOrigin] = useState(fromParam);
    const [dest, setDest] = useState(toParam);

    const [type, setType] = useState('All');
    const [sortBy, setSortBy] = useState('Recommended');
    const [maxPrice, setMaxPrice] = useState(1000);
    const [minRating, setMinRating] = useState(0);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleSearch = () => {
        setSearchParams({ origin, dest });
    };

    const filtered = RESULTS
        .filter(r => type === 'All' || r.type === type)
        .filter(r => r.price <= maxPrice)
        .filter(r => r.rating >= minRating)
        .sort((a, b) => {
            if (sortBy === 'Price: Low to High') return a.price - b.price;
            if (sortBy === 'Price: High to Low') return b.price - a.price;
            if (sortBy === 'Rating') return b.rating - a.rating;
            return 0;
        });

    return (
        <div className="search-page">
            {/* ─── SEARCH BAR ─── */}
            <div className="search-bar-section">
                <div className="container">
                    <div className="search-bar-wrap">
                        <div className="search-bar__field">
                            <span>✈️</span>
                            <div>
                                <label>Origin</label>
                                <input type="text" value={origin} onChange={e => setOrigin(e.target.value)} placeholder="Leaving from..." />
                            </div>
                        </div>
                        <div className="search-bar__divider" />
                        <div className="search-bar__field">
                            <span>📍</span>
                            <div>
                                <label>Destination</label>
                                <input type="text" value={dest} onChange={e => setDest(e.target.value)} placeholder="Going to..." />
                            </div>
                        </div>
                        <div className="search-bar__divider" />
                        <div className="search-bar__field">
                            <span>📅</span>
                            <div>
                                <label>Dates</label>
                                <input type="text" defaultValue="Jul 15 — Jul 22" />
                            </div>
                        </div>
                        <button className="btn-primary search-bar__btn" onClick={handleSearch}>Update Search</button>
                    </div>
                </div>
            </div>

            <div className="container search-layout">
                {/* ─── SIDEBAR FILTERS ─── */}
                <aside className="search-filters">
                    <h3>Filters</h3>

                    <div className="filter-section">
                        <h4>Property Type</h4>
                        <div className="filter-type-list">
                            {TYPES.map(t => (
                                <button
                                    key={t}
                                    className={`filter-type-btn ${type === t ? 'active' : ''}`}
                                    onClick={() => setType(t)}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="filter-section">
                        <h4>Max Price <span>/ night</span></h4>
                        <input
                            type="range"
                            min={100} max={1000} step={50}
                            value={maxPrice}
                            onChange={e => setMaxPrice(Number(e.target.value))}
                            className="filter-slider"
                        />
                        <div className="filter-range-vals">
                            <span>$100</span>
                            <strong>${maxPrice}</strong>
                        </div>
                    </div>

                    <div className="filter-section">
                        <h4>Min Rating</h4>
                        <div className="filter-ratings">
                            {[0, 4.5, 4.8, 4.9].map(r => (
                                <button
                                    key={r}
                                    className={`filter-type-btn ${minRating === r ? 'active' : ''}`}
                                    onClick={() => setMinRating(r)}
                                >
                                    {r === 0 ? 'Any' : `${r}+`}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="filter-section">
                        <h4>Amenities</h4>
                        <div className="filter-checks">
                            {['Pool', 'Wi-Fi', 'Breakfast', 'Parking', 'Spa', 'Sea View'].map(a => (
                                <label key={a} className="filter-check">
                                    <input type="checkbox" /> {a}
                                </label>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* ─── RESULTS ─── */}
                <main className="search-results-main">
                    <div className="results-header">
                        <div>
                            <h2 className="results-title">Available Trips from {fromParam} to {toParam}</h2>
                            <p className="results-count">{filtered.length} properties found · Jul 15–22 · 2 Guests</p>
                        </div>
                        <div className="results-sort">
                            <label>Sort by</label>
                            <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
                                {SORT_OPTIONS.map(o => <option key={o}>{o}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="results-grid">
                        {filtered.map(r => (
                            <div key={r.id} className="result-card card">
                                <div className="result-card__img-wrap">
                                    <img src={r.img} alt={r.name} />
                                    {r.badge && <span className="badge badge-tertiary result-card__badge">{r.badge}</span>}
                                    <button className="result-card__wishlist" aria-label="Save">♡</button>
                                </div>
                                <div className="result-card__body">
                                    <div className="result-card__top">
                                        <div>
                                            <p className="result-card__type">{r.type} · {toParam}</p>
                                            <h3 className="result-card__name">{r.name}</h3>
                                        </div>
                                        <div className="result-card__rating">
                                            <span>⭐</span>
                                            <strong>{r.rating}</strong>
                                            <span className="result-card__rev">({r.reviews})</span>
                                        </div>
                                    </div>
                                    <div className="result-card__stats">
                                        <span>🛏 {r.beds} bed{r.beds > 1 ? 's' : ''}</span>
                                        <span>🚿 {r.baths} bath</span>
                                        <span>👥 {r.guests} guests</span>
                                    </div>
                                    <div className="result-card__tags">
                                        {r.tags.map(t => <span key={t} className="badge badge-primary">{t}</span>)}
                                    </div>
                                    <div className="result-card__footer">
                                        <div>
                                            <p className="result-card__price">
                                                <strong>${r.price}</strong><span> / night</span>
                                            </p>
                                            <p className="result-card__total">~${r.price * 7} total for 7 nights</p>
                                        </div>
                                        <button
                                            className="btn-primary"
                                            style={{ fontSize: '0.875rem' }}
                                            onClick={() => navigate('/booking')}
                                        >
                                            Reserve
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filtered.length === 0 && (
                        <div className="results-empty">
                            <span>🔍</span>
                            <h3>No results found</h3>
                            <p>Try adjusting your filters.</p>
                            <button className="btn-primary" onClick={() => { setType('All'); setMaxPrice(1000); setMinRating(0); }}>
                                Clear Filters
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default SearchResults;
