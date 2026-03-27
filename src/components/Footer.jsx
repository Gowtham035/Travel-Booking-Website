import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
    <footer className="footer">
        <div className="container">
            <div className="footer__top">
                <div className="footer__brand">
                    <Link to="/" className="footer__logo">
                        <span>✈</span> SkyWay<span className="footer__logo-sub"> Travels</span>
                    </Link>
                    <p className="footer__tagline">
                        Your premium travel concierge — crafting unforgettable journeys worldwide since 2010.
                    </p>
                    <div className="footer__socials">
                        {['Instagram', 'Twitter', 'Facebook', 'LinkedIn'].map(s => (
                            <a key={s} href="#" className="footer__social" aria-label={s}>{s[0]}</a>
                        ))}
                    </div>
                </div>

                <div className="footer__links-group">
                    <h4>Destinations</h4>
                    <ul>
                        {['Bali, Indonesia', 'Paris, France', 'Dubai, UAE', 'Tokyo, Japan', 'Santorini, Greece'].map(d => (
                            <li key={d}><Link to="/destinations">{d}</Link></li>
                        ))}
                    </ul>
                </div>

                <div className="footer__links-group">
                    <h4>Company</h4>
                    <ul>
                        {['About Us', 'Careers', 'Blog', 'Press', 'Partners'].map(l => (
                            <li key={l}><Link to="#">{l}</Link></li>
                        ))}
                    </ul>
                </div>

                <div className="footer__links-group">
                    <h4>Support</h4>
                    <ul>
                        {['Help Center', 'Contact Us', 'Cancellation', 'Terms of Service', 'Privacy Policy'].map(l => (
                            <li key={l}><Link to="#">{l}</Link></li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="footer__bottom">
                <p>© 2026 SkyWay Travels. All rights reserved.</p>
                <div className="footer__bottom-links">
                    <Link to="#">Privacy</Link>
                    <Link to="#">Terms</Link>
                    <Link to="#">Sitemap</Link>
                </div>
            </div>
        </div>
    </footer>
);

export default Footer;
