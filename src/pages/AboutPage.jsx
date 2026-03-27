import './AboutPage.css';

const AboutPage = () => {
    return (
        <div className="about-page fade-in-up">
            <div className="about-hero">
                <div className="about-hero__content">
                    <h1>About SkyWay Travels</h1>
                    <p>Your journey begins here. Explore the world with ease, comfort, and unmatched reliability.</p>
                </div>
            </div>

            <div className="container about-body">
                <section className="about-intro">
                    <h2>Who We Are</h2>
                    <p>
                        SkyWay Travels is a modern travel booking platform designed to provide seamless and personalized travel experiences across the globe. We believe that traveling should be an enriching adventure, not an administrative chore. Whether you're planning a weekend getaway or a month-long international expedition, our platform empowers you to build the perfect itinerary with just a few clicks.
                    </p>
                </section>

                <section className="about-mission">
                    <h2>Our Mission</h2>
                    <div className="mission-card">
                        <p>
                            <strong>"Our mission is to make travel planning easy, affordable, and enjoyable for everyone."</strong>
                        </p>
                        <p>
                            We partner with local guides, premium airlines, and luxury hospitality chains to ensure every moment of your journey is spectacular. We are constantly innovating our technology to bring you real-time pricing, secure bookings, and tailored recommendations.
                        </p>
                    </div>
                </section>

                <section className="about-features">
                    <h2>Why Choose Us?</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <span className="feature-icon">🌍</span>
                            <h3>120+ Destinations</h3>
                            <p>Access exclusive deals to over 120 curated locations worldwide, from hidden beaches to bustling metropolises.</p>
                        </div>
                        <div className="feature-card">
                            <span className="feature-icon">⚡</span>
                            <h3>Easy Booking System</h3>
                            <p>Our intuitive platform guarantees a seamless, stress-free booking flow from search to final confirmation.</p>
                        </div>
                        <div className="feature-card">
                            <span className="feature-icon">🔒</span>
                            <h3>Secure Gateways</h3>
                            <p>Industry-leading 256-bit encryption ensuring your payment and personal data remains completely protected.</p>
                        </div>
                        <div className="feature-card">
                            <span className="feature-icon">✨</span>
                            <h3>Personalized Trips</h3>
                            <p>Receive tailored travel recommendations based on your preferences, past journeys, and budget requirements.</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default AboutPage;
