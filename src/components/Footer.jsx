import React, { useState } from 'react';
import { BatteryCharging, Mail, Phone, MapPin, Send, ArrowRight, ShieldCheck, Leaf } from 'lucide-react';
import './Footer.css';

export default function Footer({ setCurrentPage }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const navigateTo = (pageId) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-top container">
        {/* Company Info */}
        <div className="footer-col brand-col">
          <div className="footer-logo" onClick={() => navigateTo('home')}>
            <BatteryCharging className="logo-icon" />
            <span>HELIOS<span className="logo-accent">ENERGY</span></span>
          </div>
          <p className="brand-desc">
            Empowering homeowners and businesses to transition to clean, affordable solar energy. Leading the green revolution, one roof at a time.
          </p>
          <div className="contact-info">
            <div className="contact-item">
              <Phone className="contact-icon" />
              <span>+1 (800) 555-SOLAR</span>
            </div>
            <div className="contact-item">
              <Mail className="contact-icon" />
              <span>info@heliosenergy.com</span>
            </div>
            <div className="contact-item">
              <MapPin className="contact-icon" />
              <span>100 Solar Way, CleanTech Park, CA</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col links-col">
          <h3>Quick Links</h3>
          <ul>
            <li onClick={() => navigateTo('home')}>Home</li>
            <li onClick={() => navigateTo('what-we-do')}>What We Do</li>
            <li onClick={() => navigateTo('products')}>Products & Options</li>
            <li onClick={() => navigateTo('contact')}>Contact Us</li>
          </ul>
        </div>

        {/* Solutions Links */}
        <div className="footer-col links-col">
          <h3>Our Solutions</h3>
          <ul>
            <li onClick={() => navigateTo('what-we-do')}>Residential Solar</li>
            <li onClick={() => navigateTo('what-we-do')}>Commercial Installation</li>
            <li onClick={() => navigateTo('products')}>Helios Vault Battery</li>
            <li onClick={() => navigateTo('contact')}>Request Custom Quote</li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="footer-col newsletter-col">
          <h3>Stay Empowered</h3>
          <p>Subscribe to receive solar guides, savings calculations, and environmental news.</p>
          
          {subscribed ? (
            <div className="newsletter-success animate-fade-in">
              <ShieldCheck className="success-icon" />
              <span>Thanks for subscribing! Check your inbox soon.</span>
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn-newsletter" aria-label="Subscribe">
                <Send className="send-icon" />
              </button>
            </form>
          )}

          <div className="badges-container">
            <div className="sustainability-badge">
              <Leaf className="badge-icon" />
              <span>100% Green Energy</span>
            </div>
            <div className="sustainability-badge">
              <ShieldCheck className="badge-icon" />
              <span>25 Year Warranty</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container container">
          <p className="copyright">&copy; {new Date().getFullYear()} Helios Energy Inc. All rights reserved.</p>
          <div className="legal-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#cookies">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
