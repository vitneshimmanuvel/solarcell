import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, ChevronDown, ChevronUp, Clock, Calendar } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    bill: '150-250',
    roofType: 'Composite Shingle',
    roofAge: '5-15 Years',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.address) {
      setSubmitted(true);
    }
  };

  const toggleFaq = (idx) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  const faqs = [
    {
      q: "How does the federal solar tax credit work?",
      a: "The Federal Investment Tax Credit (ITC) allows you to deduct 30% of your total solar system installation cost (including panels, mounts, engineering, and batteries) from your federal tax liability. There is no cap on the dollar amount, and it applies directly to systems installed up to 2032."
    },
    {
      q: "Will my panels generate power during cloudy days or storms?",
      a: "Yes, solar panels still generate power on overcast days, though their output is reduced to 10% to 25% of their peak capability. At night, panels do not produce power. To stay energized during grid dropouts, we recommend linking your array to a Helios Vault battery backup."
    },
    {
      q: "Does installing solar increase my property tax valuation?",
      a: "No. In most states (including California), active solar installations are fully exempt from property tax reassessments. However, surveys show that homes with solar panels sell on average 4.1% faster and for higher prices than comparable non-solar properties."
    },
    {
      q: "What maintenance do solar panels require?",
      a: "Solar panels require very minimal maintenance. Because they have no moving parts, they rarely break. Rain naturally washes off most accumulated dust. We recommend checking panel output once a year on your mobile app and spraying them with water during extended dry seasons."
    }
  ];

  return (
    <div className="contact-page animate-fade-in">
      {/* Header */}
      <section className="page-header container">
        <div className="header-badge">
          <Mail className="badge-icon" />
          <span>Consult Our Engineers</span>
        </div>
        <h1>Request Your Custom Quote</h1>
        <p className="subtitle">
          Submit your coordinates below. Our engineering team will perform a satellite layout analysis and prepare a detailed energy report for your property.
        </p>
      </section>

      {/* Main Grid: Form & Info */}
      <section className="contact-main container">
        {/* Contact Form */}
        <div className="glass-card form-card">
          {submitted ? (
            <div className="submission-success animate-fade-in">
              <div className="success-icon-badge">
                <CheckCircle className="check-large" />
              </div>
              <h2>Assessment Request Received!</h2>
              <p>
                Thank you, <strong>{formData.name}</strong>. Our solar design team has initiated a satellite shading analysis for:
              </p>
              <div className="address-result-card">
                <strong>{formData.address}</strong>
              </div>
              <p>
                We will email your custom 3D solar rendering and savings estimation report to <strong>{formData.email}</strong> or call you at <strong>{formData.phone}</strong> within 24 hours.
              </p>
              <button className="btn btn-primary" onClick={() => setSubmitted(false)}>
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="quote-form">
              <h2>Solar Assessment Form</h2>
              <p className="form-sub">Fields marked with * are required for roof coordinate mapping.</p>
              
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="(555) 000-0000"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="address">Project Site Address *</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="123 Sunny Road, City, State"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="bill">Monthly Utility Bill ($)</label>
                  <select
                    id="bill"
                    name="bill"
                    value={formData.bill}
                    onChange={handleInputChange}
                  >
                    <option value="Under 100">Under $100</option>
                    <option value="100-150">$100 - $150</option>
                    <option value="150-250">$150 - $250</option>
                    <option value="250-400">$250 - $400</option>
                    <option value="400+">Over $400</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="roofType">Roof Material Type</label>
                  <select
                    id="roofType"
                    name="roofType"
                    value={formData.roofType}
                    onChange={handleInputChange}
                  >
                    <option value="Composite Shingle">Composite Shingle</option>
                    <option value="Clay/Concrete Tile">Clay/Concrete Tile</option>
                    <option value="Standing Seam Metal">Standing Seam Metal</option>
                    <option value="Flat Concrete/Built-up">Flat Concrete / Built-up</option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="roofAge">Approximate Age of Roof</label>
                  <select
                    id="roofAge"
                    name="roofAge"
                    value={formData.roofAge}
                    onChange={handleInputChange}
                  >
                    <option value="New (Under 5 years)">New (Under 5 years)</option>
                    <option value="Mid-life (5-15 years)">Mid-life (5-15 years)</option>
                    <option value="Aged (15+ years)">Aged (Needs inspection)</option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="message">Special Structural or Battery Requests (Optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="e.g. Please quote standard battery storage / I plan to buy an EV..."
                  ></textarea>
                </div>
              </div>

              <button type="submit" className="btn btn-primary form-submit-btn">
                Generate My Free Energy Report
              </button>
            </form>
          )}
        </div>

        {/* Office details & Service map */}
        <div className="contact-details-col">
          <div className="glass-card office-card">
            <h2>Helios Headquarters</h2>
            <p className="office-desc">Drop by or give us a call. Our showroom features functioning solar grids and battery systems.</p>
            
            <div className="office-info-list">
              <div className="office-info-item">
                <MapPin className="info-icon" />
                <div>
                  <h4>Office Address</h4>
                  <p>100 Solar Way, Suite 400</p>
                  <p>CleanTech Business Park, San Jose, CA 95110</p>
                </div>
              </div>

              <div className="office-info-item">
                <Clock className="info-icon" />
                <div>
                  <h4>Business Hours</h4>
                  <p>Monday - Friday: 8:00 AM - 6:00 PM PST</p>
                  <p>Saturday: 9:00 AM - 4:00 PM PST</p>
                </div>
              </div>

              <div className="office-info-item">
                <Phone className="info-icon" />
                <div>
                  <h4>Contact Channels</h4>
                  <p>Toll-Free: +1 (800) 555-SOLAR</p>
                  <p>Local: (408) 555-4080</p>
                  <p>Email: systems@heliosenergy.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Styled CSS Map indicating service range */}
          <div className="glass-card map-card">
            <h3>Our Service Coverage</h3>
            <p>Providing direct solar installation services across California.</p>
            <div className="coverage-map-visual">
              <div className="map-ocean"></div>
              <div className="map-land">
                <div className="city-point active-hq">
                  <span className="ping-effect"></span>
                  <span className="point-label">San Jose HQ</span>
                </div>
                <div className="city-point">
                  <span className="ping-effect"></span>
                  <span className="point-label">Sacramento</span>
                </div>
                <div className="city-point">
                  <span className="ping-effect"></span>
                  <span className="point-label">Los Angeles</span>
                </div>
                <div className="city-point">
                  <span className="ping-effect"></span>
                  <span className="point-label">San Diego</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="faq-section container">
        <div className="section-title">
          <h2>Frequently Asked Questions</h2>
          <p>Get answers to common queries about switching to green solar energy.</p>
        </div>

        <div className="faq-grid">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`glass-card faq-card ${activeFaq === idx ? 'expanded' : ''}`}
              onClick={() => toggleFaq(idx)}
            >
              <div className="faq-header">
                <h3>{faq.q}</h3>
                {activeFaq === idx ? <ChevronUp className="faq-toggle-icon" /> : <ChevronDown className="faq-toggle-icon" />}
              </div>
              <div className="faq-body">
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
