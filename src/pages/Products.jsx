import React, { useState } from 'react';
import { Sun, Battery, Cpu, ShieldCheck, ArrowRight, Table, Check, Minus } from 'lucide-react';
import './Products.css';

export default function Products({ setCurrentPage }) {
  const [selectedBundle, setSelectedBundle] = useState('standard');

  const products = [
    {
      name: "Helios Peak 420W",
      category: "Solar Panel",
      desc: "Ultra-premium all-black monocrystalline solar module. Optimized for high shade tolerance and superior warm weather efficiency.",
      specs: ["420W Power Rating", "22.8% Efficiency Rating", "All-Black Glass Styling", "25-Yr Performance Guarantee"],
      icon: <Sun className="product-icon solar-color" />
    },
    {
      name: "Helios Bifacial 450W",
      category: "Solar Panel",
      desc: "Double-sided glass panel capturing reflected ground light. Perfect for ground-mounts, flat commercial roofs, or high-albedo setups.",
      specs: ["450W Power Rating", "23.1% Total Efficiency", "Double-Sided Power Capture", "30-Yr Performance Guarantee"],
      icon: <Sun className="product-icon cyan-color" />
    },
    {
      name: "Helios Vault 15",
      category: "Battery Storage",
      desc: "Smart home backup battery using safe Lithium Iron Phosphate (LFP) chemistry. Automatically detects outages and powers critical circuits.",
      specs: ["15 kWh Stored Energy", "5.8 kW Continuous Power Output", "Stackable up to 60 kWh", "10-Yr Full Replacement Warranty"],
      icon: <Battery className="product-icon green-color" />
    },
    {
      name: "Enphase IQ8 Microinverter",
      category: "Smart Inverter",
      desc: "Module-level grid-forming microinverter. Ensures maximum panel-by-panel solar conversion, even in cloudy or shaded situations.",
      specs: ["97.6% Peak Efficiency", "Shade Independent Yields", "Active Power Monitoring App", "25-Yr Product Warranty"],
      icon: <Cpu className="product-icon solar-color" />
    }
  ];

  const bundles = [
    {
      id: 'starter',
      name: "Eco Starter Pack",
      size: "4.8 kW System",
      price: "$8,400",
      priceSub: "after federal tax credits",
      desc: "Ideal for small homes and moderate energy consumers wanting to wipe out baseline daytime usage.",
      features: [
        "12x Helios Peak 420W Panels",
        "Enphase IQ8 Microinverters",
        "Standard Net Metering Link",
        "Mobile App Live Monitoring",
        "No Battery Backup included"
      ]
    },
    {
      id: 'standard',
      name: "Active Grid Pack",
      size: "8.2 kW System",
      price: "$13,800",
      priceSub: "after federal tax credits",
      desc: "Our most popular pack. Engineered to offset 95-100% of average household energy expenditures.",
      features: [
        "20x Helios Peak 420W Panels",
        "Enphase IQ8 Microinverters",
        "Upgraded Electrical Panel Links",
        "Mobile App Live Monitoring",
        "Optional Battery Add-on"
      ],
      popular: true
    },
    {
      id: 'offgrid',
      name: "Off-Grid Shield Pack",
      size: "12.4 kW System + Battery",
      price: "$26,200",
      priceSub: "after federal tax credits",
      desc: "Ultimate grid independence. Massive array paired with smart battery storage to power through outages.",
      features: [
        "30x Helios Peak 420W Panels",
        "Enphase IQ8 Microinverters",
        "1x Helios Vault 15kWh Battery",
        "Automatic Storm Watch Protection",
        "Full Home Backup Panel Setup"
      ]
    }
  ];

  const comparison = {
    features: [
      { name: "System Array Size", starter: "4.8 kW", standard: "8.2 kW", offgrid: "12.4 kW" },
      { name: "Annual Energy Generated", starter: "7,200 kWh", standard: "12,300 kWh", offgrid: "18,600 kWh" },
      { name: "Shade Independent Panels", starter: true, standard: true, offgrid: true },
      { name: "Battery Backup Storage", starter: false, standard: "Optional Upgrade", offgrid: "15 kWh LFP Battery" },
      { name: "Power Outage Protection", starter: false, standard: false, offgrid: "Full Home Backup (<10ms)" },
      { name: "Storm Watch Alerts", starter: false, standard: false, offgrid: true },
      { name: "Warranty Duration", starter: "25 Years", standard: "25 Years", offgrid: "25 Years (Panels) / 10 Years (Battery)" },
      { name: "Estimated ROI Payback", starter: "6.8 Years", standard: "5.4 Years", offgrid: "7.2 Years" }
    ]
  };

  return (
    <div className="products-page animate-fade-in">
      {/* Header */}
      <section className="page-header container">
        <div className="header-badge">
          <ShieldCheck className="badge-icon" />
          <span>Tier 1 Solar Hardware</span>
        </div>
        <h1>Premium Solar Equipment</h1>
        <p className="subtitle">
          Designed for maximum efficiency, safety, and durability. Built to last and backed by a 25-year structural guarantee.
        </p>
      </section>

      {/* Hardware Products Catalog */}
      <section className="catalog-section container">
        <div className="section-title">
          <h2>Core Hardware Catalog</h2>
          <p>We source only high-grade individual items for our residential and commercial builds.</p>
        </div>

        <div className="catalog-grid">
          {products.map((p, idx) => (
            <div key={idx} className="glass-card product-card">
              <div className="product-card-top">
                <div className="product-icon-wrapper">
                  {p.icon}
                </div>
                <span className="product-category">{p.category}</span>
              </div>
              <h3>{p.name}</h3>
              <p className="product-desc">{p.desc}</p>
              <ul className="product-specs">
                {p.specs.map((spec, i) => (
                  <li key={i}>
                    <Check className="check-icon" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Package Bundles Grid */}
      <section className="bundles-section">
        <div className="bundles-container container">
          <div className="section-title">
            <h2>Fully Configured Packages</h2>
            <p>Our pre-engineered packages simplify the path to customized solar setups.</p>
          </div>

          <div className="bundles-grid">
            {bundles.map((b) => (
              <div 
                key={b.id} 
                className={`glass-card bundle-card ${b.popular ? 'popular' : ''} ${selectedBundle === b.id ? 'active-bundle' : ''}`}
                onClick={() => setSelectedBundle(b.id)}
              >
                {b.popular && <span className="popular-badge">Most Popular</span>}
                <span className="bundle-size">{b.size}</span>
                <h3>{b.name}</h3>
                <p className="bundle-desc">{b.desc}</p>
                
                <div className="bundle-price-box">
                  <span className="bundle-price">{b.price}</span>
                  <span className="bundle-price-sub">{b.priceSub}</span>
                </div>

                <ul className="bundle-features">
                  {b.features.map((feat, i) => (
                    <li key={i}>
                      <Check className="check-icon" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  className={`btn ${b.popular ? 'btn-primary' : 'btn-secondary'} bundle-btn`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentPage('contact');
                  }}
                >
                  Configure This Package <ArrowRight className="btn-icon" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* System Comparison Table */}
      <section className="comparison-section container">
        <div className="glass-card comparison-card">
          <div className="comparison-header">
            <div className="comparison-title-box">
              <Table className="compare-icon" />
              <h2>Compare Packages Side-by-Side</h2>
            </div>
            <p>See exactly what is included in each of our home solar solution tiers.</p>
          </div>

          <div className="table-responsive">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Features</th>
                  <th className={selectedBundle === 'starter' ? 'highlight-col' : ''}>Eco Starter</th>
                  <th className={selectedBundle === 'standard' ? 'highlight-col' : ''}>Active Grid</th>
                  <th className={selectedBundle === 'offgrid' ? 'highlight-col' : ''}>Off-Grid Shield</th>
                </tr>
              </thead>
              <tbody>
                {comparison.features.map((feat, idx) => (
                  <tr key={idx}>
                    <td className="feat-name">{feat.name}</td>
                    
                    {/* Eco Starter Column */}
                    <td className={selectedBundle === 'starter' ? 'highlight-col' : ''}>
                      {typeof feat.starter === 'boolean' ? (
                        feat.starter ? <Check className="compare-check" /> : <Minus className="compare-dash" />
                      ) : feat.starter}
                    </td>

                    {/* Active Grid Column */}
                    <td className={selectedBundle === 'standard' ? 'highlight-col' : ''}>
                      {typeof feat.standard === 'boolean' ? (
                        feat.standard ? <Check className="compare-check" /> : <Minus className="compare-dash" />
                      ) : feat.standard}
                    </td>

                    {/* Off-Grid Shield Column */}
                    <td className={selectedBundle === 'offgrid' ? 'highlight-col' : ''}>
                      {typeof feat.offgrid === 'boolean' ? (
                        feat.offgrid ? <Check className="compare-check" /> : <Minus className="compare-dash" />
                      ) : feat.offgrid}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Environmental Banner */}
      <section className="warranty-section container">
        <div className="glass-card warranty-card">
          <h2>The Helios Performance Pledge</h2>
          <p>
            We guarantee that your panels will retain at least 92% of their original electricity generating capacity after 25 years of service. If any component malfunctions, we replace it at absolute zero cost to you.
          </p>
          <button className="btn btn-secondary" onClick={() => setCurrentPage('contact')}>
            Download Warranty Document (PDF)
          </button>
        </div>
      </section>
    </div>
  );
}
