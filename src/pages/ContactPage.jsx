import { useState, useEffect } from 'react';
import './ContactPage.css';

const ContactPage = () => {
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
    const [status, setStatus] = useState('');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate network request
        setStatus('processing');
        setTimeout(() => {
            setStatus('success');
            setForm({ name: '', email: '', phone: '', message: '' });
            setTimeout(() => setStatus(''), 5000);
        }, 1200);
    };

    return (
        <div className="contact-page fade-in-up">
            <div className="contact-hero">
                <h1>Contact Us</h1>
                <p>We're here to help you design your next adventure.</p>
            </div>

            <div className="container">
                <div className="contact-wrapper">
                    {/* Left Panel: Info & Map */}
                    <div className="contact-info">
                        <h2>Get in Touch</h2>
                        <p className="contact-desc">Have a question about a booking, or need specialized travel assistance? Reach out to our 24/7 support team.</p>

                        <div className="info-cards">
                            <div className="info-card">
                                <span>📍</span>
                                <div>
                                    <strong>Address</strong>
                                    <p>123 SkyWay Boulevard, Aviator District<br />New York, NY 10001</p>
                                </div>
                            </div>
                            <div className="info-card">
                                <span>📞</span>
                                <div>
                                    <strong>Phone</strong>
                                    <p>+91 98765 43210</p>
                                </div>
                            </div>
                            <div className="info-card">
                                <span>✉️</span>
                                <div>
                                    <strong>Email</strong>
                                    <p>support@skywaytravels.com</p>
                                </div>
                            </div>
                        </div>

                        <div className="map-container">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.2386976654877!2d-74.00424688459418!3d40.734808379329124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2598d1a123eb7%3A0xb30e70af4b1ab9ee!2sGreenwich%20Village%2C%20New%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1689234857211!5m2!1sen!2sus"
                                width="100%"
                                height="250"
                                style={{ border: 0, borderRadius: 'var(--radius-md)' }}
                                allowFullScreen=""
                                loading="lazy"
                                title="Google Maps"
                            ></iframe>
                        </div>
                    </div>

                    {/* Right Panel: Form */}
                    <div className="contact-form-card">
                        <h2>Send a Message</h2>
                        {status === 'success' && (
                            <div className="form-success fade-in-up">
                                ✅ Message sent successfully! Our team will get back to you shortly.
                            </div>
                        )}
                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-group">
                                <label>Full Name *</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="John Doe"
                                    value={form.name}
                                    onChange={e => setForm({ ...form, name: e.target.value })}
                                    disabled={status === 'processing'}
                                />
                            </div>
                            <div className="form-group">
                                <label>Email Address *</label>
                                <input
                                    type="email"
                                    required
                                    placeholder="john@example.com"
                                    value={form.email}
                                    onChange={e => setForm({ ...form, email: e.target.value })}
                                    disabled={status === 'processing'}
                                />
                            </div>
                            <div className="form-group">
                                <label>Phone Number *</label>
                                <input
                                    type="tel"
                                    required
                                    placeholder="+91 00000 00000"
                                    value={form.phone}
                                    onChange={e => setForm({ ...form, phone: e.target.value })}
                                    disabled={status === 'processing'}
                                />
                            </div>
                            <div className="form-group">
                                <label>Message *</label>
                                <textarea
                                    required
                                    placeholder="How can we help you?"
                                    rows="5"
                                    value={form.message}
                                    onChange={e => setForm({ ...form, message: e.target.value })}
                                    disabled={status === 'processing'}
                                ></textarea>
                            </div>
                            <button type="submit" className="btn-primary" disabled={status === 'processing'}>
                                {status === 'processing' ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
