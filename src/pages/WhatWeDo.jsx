import React, { useState } from 'react';
import { Calendar, FileText, Wrench, CheckCircle, Leaf, Car, Flame, Trees, ArrowRight, HelpCircle } from 'lucide-react';
import './WhatWeDo.css';

export default function WhatWeDo({ setCurrentPage }) {
  const [activeStep, setActiveStep] = useState(0);
  const [systemSize, setSystemSize] = useState(8); // Default 8 kW system

  // Calculations based on EPA averages
  // 1 kW of solar produces approx 1,500 kWh of clean electricity per year.
  // 1 kWh of solar offsets approx 0.85 lbs of CO2.
  const co2OffsetTons = parseFloat(((systemSize * 1500 * 0.85) / 2000).toFixed(1));
  const treesPlanted = Math.round(co2OffsetTons * 16.5);
  const gasMilesAvoided = Math.round(co2OffsetTons * 2400);
  const coalAvoidedLbs = Math.round(co2OffsetTons * 980);

  const steps = [
    {
      title: "1. Shading Analysis & Design",
      desc: "Our solar engineers use satellite layout mapping to analyze your roof's orientation, pitch, and shading from surrounding foliage. We design a 3D model optimizing solar panel placement for maximum irradiance.",
      icon: <Calendar className="step-icon" />
    },
    {
      title: "2. Permitting & Engineering",
      desc: "We manage the entire bureaucratic journey. Our engineering team prepares structural and electrical blueprints, files local HOA requests, submits municipal building permits, and applies for utility grid interconnection approvals.",
      icon: <FileText className="step-icon" />
    },
    {
      title: "3. Precision Installation",
      desc: "Our certified in-house solar technicians install premium roof mounts, lay waterproof flashing, mount panels, and run conduit lines to your inverter and storage panel. Installations are typically completed in just 1-2 days.",
      icon: <Wrench className="step-icon" />
    },
    {
      title: "4. System Activation (PTO)",
      desc: "Following local municipal inspection, your utility company grants Permission to Operate (PTO) and swaps your old power meter for a bidirectional net-metering device. You flip the switch and start generating clean, free power!",
      icon: <CheckCircle className="step-icon" />
    }
  ];

  return (
    <div className="what-we-do-page animate-fade-in">
      {/* Page Header */}
      <section className="page-header container">
        <div className="header-badge">
          <Leaf className="badge-icon" />
          <span>Our Technology & Process</span>
        </div>
        <h1>The Path to Clean Energy</h1>
        <p className="subtitle">
          We handle everything from initial 3D shading simulations to final electrical sign-off, ensuring your transition to solar is flawless.
        </p>
      </section>

      {/* Interactive Process Journey */}
      <section className="process-section container">
        <div className="section-title text-left">
          <h2>Your Installation Journey</h2>
          <p>Step-by-step layout of how we bring solar power to your property.</p>
        </div>

        <div className="process-container">
          {/* Left: Step navigation list */}
          <div className="process-nav">
            {steps.map((step, idx) => (
              <button
                key={idx}
                className={`process-step-btn ${activeStep === idx ? 'active' : ''}`}
                onClick={() => setActiveStep(idx)}
              >
                <div className="step-indicator-circle">
                  {idx + 1}
                </div>
                <div className="step-btn-text">
                  <h3>{step.title}</h3>
                </div>
              </button>
            ))}
          </div>

          {/* Right: Step detailed card */}
          <div className="process-detail-card glass-card">
            <div className="detail-icon-header">
              {steps[activeStep].icon}
              <h3>Step {activeStep + 1} of 4</h3>
            </div>
            <h2>{steps[activeStep].title.substring(3)}</h2>
            <p className="detail-desc">{steps[activeStep].desc}</p>
            <div className="detail-timeline-indicator">
              <span className="timeline-dot completed"></span>
              <span className={`timeline-dot ${activeStep >= 1 ? 'completed' : ''}`}></span>
              <span className={`timeline-dot ${activeStep >= 2 ? 'completed' : ''}`}></span>
              <span className={`timeline-dot ${activeStep >= 3 ? 'completed' : ''}`}></span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Technology Deep Dive */}
      <section className="tech-section">
        <div className="tech-container container">
          <div className="section-title">
            <h2>The Technology We Use</h2>
            <p>We source only Tier-1 hardware components to maximize longevity and solar conversion rates.</p>
          </div>

          <div className="tech-grid">
            <div className="glass-card tech-card">
              <h3>Bifacial Solar Panels</h3>
              <p>
                Our premium monocrystalline modules capture sunlight from both sides. The back surface absorbs ground reflection (albedo), increasing energy yields by up to 20% compared to standard panels.
              </p>
              <div className="tech-stat">
                <span className="stat-num">22.8%</span>
                <span className="stat-label">Peak Efficiency</span>
              </div>
            </div>

            <div className="glass-card tech-card">
              <h3>Enphase IQ8 Microinverters</h3>
              <p>
                Unlike single-string legacy inverters, microinverters operate independently under every single panel. If one panel faces shade or dirt, the rest of the array continues operating at maximum output.
              </p>
              <div className="tech-stat">
                <span className="stat-num">99.5%</span>
                <span className="stat-label">Grid Reliability</span>
              </div>
            </div>

            <div className="glass-card tech-card">
              <h3>Smart Battery Integration</h3>
              <p>
                Integrated with smart control systems that read weather forecasts. If a severe storm is detected, batteries automatically charge to 100% capacity to protect your home against storm outages.
              </p>
              <div className="tech-stat">
                <span className="stat-num">&lt; 10ms</span>
                <span className="stat-label">Outage Switchover</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Carbon Calculator */}
      <section className="carbon-section container">
        <div className="glass-card carbon-card">
          <div className="carbon-header">
            <h2>Your Environmental Impact</h2>
            <p>Drag the slider to adjust your target solar system size and see the annual carbon offsetting equivalents.</p>
          </div>

          <div className="carbon-calculator-body">
            <div className="slider-box">
              <div className="slider-info">
                <span>Planned System Size</span>
                <span className="system-size-badge">{systemSize} kW</span>
              </div>
              <input
                type="range"
                min="4"
                max="24"
                step="1"
                value={systemSize}
                onChange={(e) => setSystemSize(Number(e.target.value))}
                className="range-input"
              />
              <p className="kwh-produced-note">Estimated to generate ~ {systemSize * 1500} kWh of electricity per year.</p>
            </div>

            <div className="carbon-stats-grid">
              <div className="carbon-stat-item">
                <div className="icon-circle green-bg">
                  <Leaf className="stat-icon green-color" />
                </div>
                <div className="stat-info">
                  <span className="stat-title">CO2 Displaced</span>
                  <span className="stat-value">{co2OffsetTons} Tons/yr</span>
                </div>
              </div>

              <div className="carbon-stat-item">
                <div className="icon-circle green-bg">
                  <Trees className="stat-icon green-color" />
                </div>
                <div className="stat-info">
                  <span className="stat-title">Trees Grown (10yrs)</span>
                  <span className="stat-value">{treesPlanted} Trees</span>
                </div>
              </div>

              <div className="carbon-stat-item">
                <div className="icon-circle cyan-bg">
                  <Car className="stat-icon cyan-color" />
                </div>
                <div className="stat-info">
                  <span className="stat-title">Gas Miles Avoided</span>
                  <span className="stat-value">{gasMilesAvoided.toLocaleString()} Mi</span>
                </div>
              </div>

              <div className="carbon-stat-item">
                <div className="icon-circle flame-bg">
                  <Flame className="stat-icon flame-color" />
                </div>
                <div className="stat-info">
                  <span className="stat-title">Coal Burn Swapped</span>
                  <span className="stat-value">{coalAvoidedLbs.toLocaleString()} lbs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="cta-bottom container">
        <div className="glass-card cta-bottom-card">
          <h2>Ready to unlock energy independence?</h2>
          <p>Let's map your roof coordinates and calculate your exact savings structure.</p>
          <button className="btn btn-primary" onClick={() => setCurrentPage('contact')}>
            Consult our Team <ArrowRight className="btn-icon" />
          </button>
        </div>
      </section>
    </div>
  );
}
