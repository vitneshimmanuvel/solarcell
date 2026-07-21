import React, { useState } from 'react';
import { Sun, Shield, TrendingUp, Sparkles, ArrowRight, Zap, Battery, Eye, CheckCircle2 } from 'lucide-react';
import heroImg from '../assets/solar_villa_hero.png';
import './Home.css';

export default function Home({ setCurrentPage }) {
  // Calculator State
  const [monthlyBill, setMonthlyBill] = useState(150);
  const [sunHours, setSunHours] = useState(5);

  // Calculator Math
  const averageRateKwh = 0.16; // $0.16 per kWh
  const panelWattage = 400; // 400W panels
  const costPerKw = 2800; // $2,800 per kW installation cost before tax credit
  const federalTaxCredit = 0.30; // 30% credit

  const monthlyKwh = monthlyBill / averageRateKwh;
  const dailyKwh = monthlyKwh / 30;
  
  // Required kW = daily kWh / (sun hours * efficiency coefficient)
  const systemSizeKw = parseFloat((dailyKwh / (sunHours * 0.78)).toFixed(1));
  const panelsCount = Math.ceil((systemSizeKw * 1000) / panelWattage);
  
  // Assume solar offsets 90% of their bill
  const monthlySavings = Math.round(monthlyBill * 0.90);
  const annualSavings = monthlySavings * 12;
  
  const grossCost = systemSizeKw * costPerKw;
  const netCost = Math.round(grossCost * (1 - federalTaxCredit));
  
  const paybackYears = parseFloat((netCost / annualSavings).toFixed(1));
  const lifetimeSavings = Math.round((annualSavings * 25) - netCost);

  const testimonials = [
    {
      name: "Marcus Vance",
      location: "San Diego, CA",
      quote: "Helios Energy transformed our utility bill. We went from paying $240 a month to a flat $12 connection fee. The payback period was exactly as calculated!",
      savings: "$2,700/yr Saved",
      rating: 5
    },
    {
      name: "Sarah Lindqvist",
      location: "Phoenix, AZ",
      quote: "Best investment we ever made. The installation was done in one afternoon and the mobile app is incredibly addictive to watch as our home powers itself.",
      savings: "$3,400/yr Saved",
      rating: 5
    }
  ];

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-container container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles className="badge-icon" />
              <span>Smart Energy Independence</span>
            </div>
            <h1>
              Harvest the Sun's Power for a <span className="solar-gradient-text">Sustainable</span> Future
            </h1>
            <p className="hero-subtitle">
              Premium solar panels, smart battery backups, and local expertise. Take control of your electricity bills while reducing your carbon footprint.
            </p>
            <ul className="hero-bullets">
              <li>
                <CheckCircle2 className="bullet-icon" />
                <span>30% Federal Tax Credit Eligible</span>
              </li>
              <li>
                <CheckCircle2 className="bullet-icon" />
                <span>$0 Upfront Financing Options</span>
              </li>
              <li>
                <CheckCircle2 className="bullet-icon" />
                <span>25-Year Industry Leading Warranty</span>
              </li>
            </ul>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={() => setCurrentPage('contact')}>
                Calculate Savings <ArrowRight className="btn-icon" />
              </button>
              <button className="btn btn-secondary" onClick={() => setCurrentPage('products')}>
                Explore Panels
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Metrics Bar */}
      <section className="metrics-section">
        <div className="metrics-container container">
          <div className="metric-card">
            <h2>15k+</h2>
            <p>Homes Empowered</p>
          </div>
          <div className="metric-card">
            <h2>25 Yrs</h2>
            <p>Guaranteed Performance</p>
          </div>
          <div className="metric-card">
            <h2>$1,850</h2>
            <p>Average Annual Savings</p>
          </div>
          <div className="metric-card">
            <h2>0% down</h2>
            <p>Flexible Financing</p>
          </div>
        </div>
      </section>

      {/* Core Solutions Grid */}
      <section className="solutions-section container">
        <div className="section-header">
          <h2>Core Solar Solutions</h2>
          <p>We provide full-spectrum clean energy setups engineered for lifetime performance.</p>
        </div>
        <div className="solutions-grid">
          <div className="glass-card solution-card">
            <div className="solution-icon-wrapper">
              <Sun className="solution-icon solar-color" />
            </div>
            <h3>Residential Solar</h3>
            <p>Tailored rooftop systems customized for your home's architecture, matching roof angles to peak sun paths.</p>
          </div>

          <div className="glass-card solution-card">
            <div className="solution-icon-wrapper">
              <Zap className="solution-icon cyan-color" />
            </div>
            <h3>Commercial Solar</h3>
            <p>Scalable clean energy grids for corporate hubs and industrial estates, locking in flat overhead rates.</p>
          </div>

          <div className="glass-card solution-card">
            <div className="solution-icon-wrapper">
              <Battery className="solution-icon green-color" />
            </div>
            <h3>Smart Battery Backup</h3>
            <p>Store excess daytime solar to power your home through evening peaks and sudden grid outages.</p>
          </div>

          <div className="glass-card solution-card">
            <div className="solution-icon-wrapper">
              <Eye className="solution-icon solar-color" />
            </div>
            <h3>Active Monitoring</h3>
            <p>Real-time dashboard displaying power production, household load, battery storage depth, and offsets.</p>
          </div>
        </div>
      </section>

      {/* Interactive Savings Estimator */}
      <section className="estimator-section">
        <div className="estimator-container container glass-card">
          <div className="estimator-left">
            <h2>Instant Savings Estimator</h2>
            <p className="estimator-desc">
              Adjust the sliders below to check your home's estimated solar capacity, upfront layout costs, and payback timeline.
            </p>

            <div className="slider-group">
              <div className="slider-header">
                <span>Monthly Electric Bill</span>
                <span className="slider-val">${monthlyBill}</span>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                step="10"
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="range-input"
              />
            </div>

            <div className="slider-group">
              <div className="slider-header">
                <span>Daily Sunlight Exposure</span>
                <span className="slider-val">{sunHours} Hours</span>
              </div>
              <input
                type="range"
                min="3"
                max="8"
                step="0.5"
                value={sunHours}
                onChange={(e) => setSunHours(Number(e.target.value))}
                className="range-input"
              />
            </div>

            <div className="estimator-note">
              <Shield className="note-icon" />
              <span>Includes the current 30% Federal Investment Tax Credit (ITC).</span>
            </div>
          </div>

          <div className="estimator-right">
            <div className="results-grid">
              <div className="result-item">
                <span className="result-label">System Size Required</span>
                <span className="result-value cyan-gradient-text">{systemSizeKw} kW</span>
                <span className="result-sub">~ {panelsCount} Panels</span>
              </div>
              
              <div className="result-item">
                <span className="result-label">Est. Monthly Savings</span>
                <span className="result-value solar-gradient-text">${monthlySavings}</span>
                <span className="result-sub">Replaces 90% of bill</span>
              </div>

              <div className="result-item">
                <span className="result-label">Net Installation Cost</span>
                <span className="result-value">${netCost.toLocaleString()}</span>
                <span className="result-sub">After tax credits</span>
              </div>

              <div className="result-item">
                <span className="result-label">Estimated Payback</span>
                <span className="result-value">{paybackYears} Years</span>
                <span className="result-sub">ROI starting Year {Math.ceil(paybackYears)}</span>
              </div>
            </div>

            <div className="totals-box">
              <div>
                <span className="totals-label">25-Year Net Savings</span>
                <h3 className="totals-value solar-gradient-text">${lifetimeSavings.toLocaleString()}</h3>
              </div>
              <button className="btn btn-primary totals-btn" onClick={() => setCurrentPage('contact')}>
                Claim Tax Credit <ArrowRight className="btn-icon" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section container">
        <div className="section-header">
          <h2>Customer Success Stories</h2>
          <p>Read what our solar family has to say about their switch to clean energy.</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t, idx) => (
            <div key={idx} className="glass-card testimonial-card">
              <div className="testimonial-header">
                <div>
                  <h4>{t.name}</h4>
                  <p className="testimonial-loc">{t.location}</p>
                </div>
                <div className="testimonial-badge">{t.savings}</div>
              </div>
              <p className="testimonial-quote">"{t.quote}"</p>
              <div className="stars">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Sun key={i} className="star-icon" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="cta-banner container">
        <div className="cta-content glass-card">
          <h2>Start Your Clean Energy Journey Today</h2>
          <p>Get in touch for a free 3D shading analysis of your roof and an exact quote.</p>
          <button className="btn btn-primary" onClick={() => setCurrentPage('contact')}>
            Get Free Consultation
          </button>
        </div>
      </section>
    </div>
  );
}
