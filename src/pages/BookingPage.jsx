import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './BookingPage.css';

const STEPS = ['Search', 'Select', 'Payment', 'Details', 'Confirm'];

const BookingPage = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(3);
    const [isProcessing, setIsProcessing] = useState(false);
    const [formError, setFormError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    const [form, setForm] = useState({
        firstName: '', lastName: '', email: '', phone: '',
        passportNo: '', dob: '', nationality: '', travelers: '1',
        cardName: '', cardNumber: '', expiry: '', cvv: '',
        payMethod: 'card',
    });

    const set = (k, v) => {
        setForm(f => ({ ...f, [k]: v }));
        // Clear specific error on type
        setFieldErrors(f => ({ ...f, [k]: '' }));
        setFormError('');
    };

    const handleCardNumber = (e) => {
        // only numbers, format as XXXX XXXX XXXX XXXX
        let val = e.target.value.replace(/\D/g, '');
        let formatted = val.match(/.{1,4}/g)?.join(' ') || '';
        set('cardNumber', formatted.substring(0, 19));
    };

    const handleExpiry = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length >= 2) {
            val = val.substring(0, 2) + '/' + val.substring(2, 4);
        }
        set('expiry', val.substring(0, 5));
    };

    const journey = {
        title: 'Amalfi Coast Serenity',
        image: 'https://images.unsplash.com/photo-1533606688076-b6683a5f5f7e?w=500&q=80',
        checkin: 'Jul 15, 2026',
        checkout: 'Jul 22, 2026',
        nights: 7,
        guests: form.travelers,
        pricePerNight: 270,
        serviceFee: 85,
        taxes: 62,
    };

    const subtotal = journey.pricePerNight * journey.nights;
    const total = subtotal + journey.serviceFee + journey.taxes;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [step]);

    const validateCardPayment = () => {
        let errs = {};
        if (form.payMethod === 'card') {
            if (!/^[A-Za-z\s]+$/.test(form.cardName.trim())) {
                errs.cardName = 'Cardholder name must contain only alphabets';
            }
            if (form.cardNumber.replace(/\s/g, '').length !== 16) {
                errs.cardNumber = 'Enter valid 16-digit card number';
            }

            const expiryRegex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
            if (!expiryRegex.test(form.expiry)) {
                errs.expiry = 'Expiry date invalid (MM/YY)';
            } else {
                // Future date check
                const [mm, yy] = form.expiry.split('/');
                const now = new Date();
                const currMonth = now.getMonth() + 1;
                const currYear = parseInt(now.getFullYear().toString().slice(-2));
                if (parseInt(yy) < currYear || (parseInt(yy) === currYear && parseInt(mm) < currMonth)) {
                    errs.expiry = 'Must be a future date';
                }
            }

            if (!/^[0-9]{3,4}$/.test(form.cvv)) {
                errs.cvv = 'CVV required / invalid';
            }
        }
        return errs;
    };

    const handlePayment = () => {
        const errs = validateCardPayment();
        if (Object.keys(errs).length > 0) {
            setFieldErrors(errs);
            setFormError('Please complete all required fields correctly.');
            return;
        }

        setFieldErrors({});
        setIsProcessing(true);
        // Simulate payment gateway delay
        setTimeout(() => {
            setIsProcessing(false);
            setStep(4); // Move to Details
        }, 2000);
    };

    const validateCustomerInfo = () => {
        let errs = {};
        if (!form.firstName.trim()) errs.firstName = 'This field is required';
        if (!form.lastName.trim()) errs.lastName = 'This field is required';

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(form.email)) errs.email = 'Invalid email format';

        // Must be valid number, allowing spaces, dashes, parentheses and an optional plus sign
        const phoneRegex = /^\+?[0-9\s\-()]{7,15}$/;
        if (!phoneRegex.test(form.phone)) errs.phone = 'Include country code / valid number';

        // Travelers matched implicitly via form.travelers dropdown binding
        return errs;
    };

    const submitDetails = () => {
        const errs = validateCustomerInfo();
        if (Object.keys(errs).length > 0) {
            setFieldErrors(errs);
            setFormError('Please complete all required fields.');
            return;
        }
        setFieldErrors({});
        setStep(5); // Move to Confirm
    };

    return (
        <div className="booking-page">
            <div className="container">
                {/* Breadcrumb */}
                <nav className="booking-breadcrumb">
                    <span onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>Home</span>
                    <span>›</span>
                    <span onClick={() => navigate('/search')} style={{ cursor: 'pointer' }}>Search</span>
                    <span>›</span>
                    <strong>Complete Booking</strong>
                </nav>

                {/* Stepper */}
                <div className="booking-steps">
                    {STEPS.map((s, i) => {
                        const stepNum = i + 1;
                        const isDone = step > stepNum;
                        const isActive = step === stepNum;
                        return (
                            <div key={s} className={`booking-step ${isDone ? 'done' : ''} ${isActive ? 'active' : ''}`}>
                                <div className="booking-step__circle">
                                    {isDone ? '✓' : stepNum}
                                </div>
                                <span>{s}</span>
                                {i < STEPS.length - 1 && <div className="booking-step__line" />}
                            </div>
                        );
                    })}
                </div>

                <div className="booking-layout">
                    {/* ─── FORM ─── */}
                    <div className="booking-form-wrap">

                        {/* Step 3: Payment */}
                        {step === 3 && (
                            <div className="booking-section fade-in-up">
                                <h2>Payment Method</h2>
                                {formError && <div className="form-error" style={{ color: 'var(--error)', background: '#ffebee', padding: '0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', fontWeight: 600 }}>{formError}</div>}

                                <div className="pay-methods">
                                    {[['card', '💳', 'Credit / Debit Card'], ['paypal', '🅿️', 'PayPal'], ['apple', '🍎', 'Apple Pay']].map(([id, icon, label]) => (
                                        <button
                                            key={id}
                                            className={`pay-method-btn ${form.payMethod === id ? 'active' : ''}`}
                                            onClick={() => set('payMethod', id)}
                                            disabled={isProcessing}
                                        >
                                            <span>{icon}</span> {label}
                                        </button>
                                    ))}
                                </div>

                                {form.payMethod === 'card' && (
                                    <div className="booking-fields" style={{ marginTop: '1.5rem', opacity: isProcessing ? 0.5 : 1 }}>
                                        <div className="form-group">
                                            <label>Cardholder Name *</label>
                                            <input type="text" placeholder="John Smith" value={form.cardName} onChange={e => set('cardName', e.target.value)} disabled={isProcessing} style={{ borderColor: fieldErrors.cardName ? 'var(--error)' : '' }} />
                                            {fieldErrors.cardName && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{fieldErrors.cardName}</span>}
                                        </div>
                                        <div className="form-group">
                                            <label>Card Number *</label>
                                            <input type="text" placeholder="XXXX XXXX XXXX XXXX" maxLength={19} value={form.cardNumber} onChange={handleCardNumber} disabled={isProcessing} style={{ borderColor: fieldErrors.cardNumber ? 'var(--error)' : '' }} />
                                            {fieldErrors.cardNumber && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{fieldErrors.cardNumber}</span>}
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Expiry Date *</label>
                                                <input type="text" placeholder="MM/YY" value={form.expiry} onChange={handleExpiry} disabled={isProcessing} style={{ borderColor: fieldErrors.expiry ? 'var(--error)' : '' }} />
                                                {fieldErrors.expiry && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{fieldErrors.expiry}</span>}
                                            </div>
                                            <div className="form-group">
                                                <label>CVV *</label>
                                                <input type="text" placeholder="•••" maxLength={4} value={form.cvv} onChange={e => set('cvv', e.target.value.replace(/\D/g, ''))} disabled={isProcessing} style={{ borderColor: fieldErrors.cvv ? 'var(--error)' : '' }} />
                                                {fieldErrors.cvv && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{fieldErrors.cvv}</span>}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {form.payMethod !== 'card' && (
                                    <div className="pay-alt-panel" style={{ opacity: isProcessing ? 0.5 : 1 }}>
                                        <span>{form.payMethod === 'paypal' ? '🅿️' : '🍎'}</span>
                                        <p>You'll be redirected to {form.payMethod === 'paypal' ? 'PayPal' : 'Apple Pay'} to complete your payment securely.</p>
                                    </div>
                                )}

                                <p className="booking-secure">🔒 Secured by 256-bit SSL encryption. We never store your card details.</p>

                                <div className="booking-btns">
                                    <button className="btn-outline" onClick={() => navigate(-1)} disabled={isProcessing}>← Back</button>
                                    <button className="btn-primary" onClick={handlePayment} disabled={isProcessing} style={{ minWidth: '200px' }}>
                                        {isProcessing ? 'Processing Payment...' : `Pay $${total.toLocaleString()} →`}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 4: Details (Customer Info) */}
                        {step === 4 && (
                            <div className="booking-section fade-in-up">
                                <h2>Customer Information</h2>
                                <div style={{ background: 'var(--primary-fixed)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', color: 'var(--primary)', fontWeight: 600 }}>
                                    ✅ Payment successfully processed. Please fill in traveler details to confirm booking.
                                </div>
                                <p className="booking-note">Please enter details exactly as they appear on your passport.</p>

                                {formError && <div className="form-error" style={{ color: 'var(--error)', background: '#ffebee', padding: '0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', fontWeight: 600 }}>{formError}</div>}

                                <div className="booking-fields">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>First Name *</label>
                                            <input type="text" placeholder="John" value={form.firstName} onChange={e => set('firstName', e.target.value)} style={{ borderColor: fieldErrors.firstName ? 'var(--error)' : '' }} />
                                            {fieldErrors.firstName && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{fieldErrors.firstName}</span>}
                                        </div>
                                        <div className="form-group">
                                            <label>Last Name *</label>
                                            <input type="text" placeholder="Smith" value={form.lastName} onChange={e => set('lastName', e.target.value)} style={{ borderColor: fieldErrors.lastName ? 'var(--error)' : '' }} />
                                            {fieldErrors.lastName && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{fieldErrors.lastName}</span>}
                                        </div>
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Email Address *</label>
                                            <input type="email" placeholder="example@email.com" value={form.email} onChange={e => set('email', e.target.value)} style={{ borderColor: fieldErrors.email ? 'var(--error)' : '' }} />
                                            {fieldErrors.email && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{fieldErrors.email}</span>}
                                        </div>
                                        <div className="form-group">
                                            <label>Phone Number *</label>
                                            <input type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={e => set('phone', e.target.value)} style={{ borderColor: fieldErrors.phone ? 'var(--error)' : '' }} />
                                            {fieldErrors.phone && <span style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{fieldErrors.phone}</span>}
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label>Number of Travelers *</label>
                                        <select value={form.travelers} onChange={e => set('travelers', e.target.value)} style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--outline-variant)' }}>
                                            <option value="1">1 Person</option>
                                            <option value="2">2 People</option>
                                            <option value="3">3 People</option>
                                            <option value="4">4 People</option>
                                            <option value="5">5+ People</option>
                                        </select>
                                    </div>

                                    <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.1rem', marginTop: '1rem', marginBottom: '0.5rem' }}>Additional Travel Details (Optional)</h3>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Passport / ID Number</label>
                                            <input type="text" placeholder="AB123456" value={form.passportNo} onChange={e => set('passportNo', e.target.value)} />
                                        </div>
                                        <div className="form-group">
                                            <label>Nationality</label>
                                            <input type="text" placeholder="e.g. American" value={form.nationality} onChange={e => set('nationality', e.target.value)} />
                                        </div>
                                    </div>
                                </div>
                                <div className="booking-btns">
                                    {/* Cannot go back to payment if payment was just processed */}
                                    <button className="btn-primary" onClick={submitDetails} style={{ marginLeft: 'auto' }}>Confirm Booking</button>
                                </div>
                            </div>
                        )}

                        {/* Step 5: Confirm */}
                        {step === 5 && (
                            <div className="booking-success fade-in-up">
                                <div className="booking-success__icon">✅</div>
                                <h2>Booking Confirmed!</h2>
                                <p>Your journey to <strong>{journey.title}</strong> is confirmed. A receipt and itinerary have been sent to <strong>{form.email || 'your email'}</strong>.</p>
                                <div className="booking-success__ref">
                                    <span>Booking Reference:</span>
                                    <strong>SKY-{Math.random().toString(36).slice(2, 10).toUpperCase()}</strong>
                                </div>
                                <button className="btn-primary" style={{ marginTop: '2rem' }} onClick={() => navigate('/')}>
                                    Back to Home
                                </button>
                            </div>
                        )}
                    </div>

                    {/* ─── SIDEBAR SUMMARY ─── */}
                    {step < 5 && (
                        <aside className="booking-summary">
                            <div className="booking-summary__card">
                                <img src={journey.image} alt={journey.title} className="booking-summary__img" />
                                <div className="booking-summary__body">
                                    <span className="badge badge-primary" style={{ marginBottom: '0.5rem', display: 'inline-flex' }}>🌊 Amalfi, Italy</span>
                                    <h3>{journey.title}</h3>
                                    <div className="booking-summary__details">
                                        <div><span>Check-in</span><strong>{journey.checkin}</strong></div>
                                        <div><span>Check-out</span><strong>{journey.checkout}</strong></div>
                                        <div><span>Duration</span><strong>{journey.nights} nights</strong></div>
                                        <div><span>Guests</span><strong>{journey.guests} adults</strong></div>
                                    </div>
                                </div>
                            </div>

                            <div className="booking-summary__price">
                                <h4>Price Breakdown</h4>
                                <div className="price-row">
                                    <span>${journey.pricePerNight} × {journey.nights} nights</span>
                                    <span>${subtotal.toLocaleString()}</span>
                                </div>
                                <div className="price-row">
                                    <span>Service fee</span>
                                    <span>${journey.serviceFee}</span>
                                </div>
                                <div className="price-row">
                                    <span>Taxes</span>
                                    <span>${journey.taxes}</span>
                                </div>
                                <div className="price-row price-row--total">
                                    <strong>Total</strong>
                                    <strong>${total.toLocaleString()}</strong>
                                </div>
                            </div>

                            <div className="booking-summary__help">
                                <span>🎧</span>
                                <div>
                                    <p><strong>Need help?</strong></p>
                                    <p>Our concierge is available 24/7</p>
                                    <a href="tel:+18005SKYWAY">+1 800 5-SKYWAY</a>
                                </div>
                            </div>
                        </aside>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BookingPage;
