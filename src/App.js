import React, { useState, useEffect } from 'react';
import './App.css';

// Import images from assets
import inverterImg from './components/assets/1212-UTL-Taqnia-Home-Inverter.jpg';
import lithiumBatteryImg from './components/assets/ULIBES-12.8V100AH-LP100-WM.png';
import ssTankImg from './components/assets/header-1.webp';
import tubularBatteryImg from './components/assets/tubular.png';
import waterHeaterImg from './components/assets/waterheater.jpeg';
import logoImg from './components/assets/logo.png';

// Product data
const products = [
  {
    id: 1,
    name: 'Solar Panels',
    description: 'High-efficiency monocrystalline panels with industry-leading energy conversion rates. Perfect for residential and commercial installations.',
    image: '/solar_panels_1769541540709.png',
    badge: 'Bestseller',
    features: ['400W-600W', '25-Year Warranty', '22% Efficiency'],
    price: '₹15,000',
    unit: '/panel'
  },
  {
    id: 2,
    name: 'UPS Systems',
    description: 'Reliable uninterruptible power supply systems for homes and offices. Never experience power cuts again with our advanced inverter technology.',
    image: inverterImg,
    badge: 'Popular',
    features: ['1-10 kVA', 'Pure Sine Wave', 'LCD Display'],
    price: '₹8,500',
    unit: '/unit'
  },
  {
    id: 3,
    name: 'Lithium-Ion Batteries',
    description: 'Next-generation energy storage solutions with superior lifespan and fast charging capabilities. Ideal for solar setups and backup power.',
    image: lithiumBatteryImg,
    badge: 'Premium',
    features: ['5000+ Cycles', 'Lightweight', 'BMS Protected'],
    price: '₹25,000',
    unit: '/unit'
  },
  {
    id: 4,
    name: 'Lead Acid Batteries',
    description: 'Durable and cost-effective power storage for industrial and residential applications. Trusted technology with proven reliability.',
    image: tubularBatteryImg,
    badge: null,
    features: ['100-200 Ah', 'Deep Cycle', 'Low Maintenance'],
    price: '₹8,000',
    unit: '/unit'
  },
  {
    id: 5,
    name: 'Solar Water Heaters',
    description: 'Harness the sun\'s energy for hot water all year round. Evacuated tube technology for maximum efficiency even on cloudy days.',
    image: waterHeaterImg,
    badge: 'Eco-Friendly',
    features: ['100-500 LPD', 'Evacuated Tubes', 'Anti-Freeze'],
    price: '₹18,000',
    unit: '/system'
  },
  {
    id: 6,
    name: 'Stainless Steel Water Tanks',
    description: 'Premium grade SS304/SS316 water storage tanks. Hygienic, durable, and corrosion-resistant for clean water storage.',
    image: ssTankImg,
    badge: null,
    features: ['500-10000L', 'SS304/SS316', 'Food Grade'],
    price: '₹12,000',
    unit: '/tank'
  }
];

const whyUsData = [
  { icon: '🏆', title: 'Premium Quality', description: 'Only the highest quality products from trusted global manufacturers with rigorous quality testing.' },
  { icon: '🛡️', title: 'Replacement Assurance', description: 'Industry-leading warranty coverage on all products, giving you complete peace of mind.' },
  { icon: '🔧', title: 'Expert Installation', description: 'Professional installation by certified technicians ensuring optimal performance and safety.' },
  { icon: '💰', title: 'Best Prices', description: 'Competitive pricing with flexible payment options and financing available for large projects.' },
  { icon: '📞', title: '24/7 Support', description: 'Round-the-clock customer support and maintenance services to keep your systems running.' },
  { icon: '🌍', title: 'Eco-Friendly', description: 'Contributing to a greener planet with sustainable and renewable energy solutions.' }
];

// Brands data by category
const brandsData = [
  {
    category: 'Solar Panels',
    image: '/solar_panels_1769541540709.png',
    brands: ['Adani', 'UTL', 'Gautam', 'Waaree', 'Rayzon']
  },
  {
    category: 'Batteries',
    image: lithiumBatteryImg,
    brands: ['UTL', 'FLYON', 'EXIDE', 'HYKON', 'LUMINOUS']
  },
  {
    category: 'Solar Water Heaters',
    image: waterHeaterImg,
    brands: ['HYKON', 'EAGLE', 'DISOL', 'SUPREME', 'TATA', "HEL"]
  },
  {
    category: 'Inverters',
    image: inverterImg,
    brands: ['SINEX', 'HYKON', 'UTL', 'EXIDE', 'Amaron']
  },
  {
    category: 'Stainless Steel Tanks',
    image: ssTankImg,
    brands: ['Steelex', 'Tiaka', 'Amptech']
  }
];

// Navbar Component
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 80;
      const targetPosition = element.offsetTop - navHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <button onClick={() => scrollTo('hero')} className="logo">
          <img src={logoImg} alt="AmpZun" className="logo-image" />
          <span className="logo-text">AmpZun</span>
        </button>
        
        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li><button onClick={() => scrollTo('products')}>Products</button></li>
          <li><button onClick={() => scrollTo('why-us')}>Why Us</button></li>
          <li><button onClick={() => scrollTo('contact')}>Contact</button></li>
        </ul>
        
        <button onClick={() => scrollTo('contact')} className="nav-cta">Get Quote</button>
        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}

// Hero Component
function Hero() {
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 80;
      window.scrollTo({ top: element.offsetTop - navHeight, behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h2 className="hero-company-name">AmpZun Solar Solutions</h2>
          {/* <span className="hero-badge">Sustainable Energy Solutions</span> */}
          <h1>Let the sun work for you <span className="gradient-text">☀️</span></h1>
          <p>Premium solar panels, battery systems, UPS solutions, and water management products. Transform your home or business with reliable, eco-friendly power solutions.</p>
          <div className="hero-buttons">
            <button onClick={() => scrollTo('products')} className="btn-primary">Explore Products</button>
            <button onClick={() => scrollTo('contact')} className="btn-secondary">
              <span>📞</span> Request Quote
            </button>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="hero-products-grid">
            {products.slice(0, 6).map((product, index) => (
              <div key={product.id} className={`hero-product-card hero-card-${index + 1}`}>
                <img src={product.image} alt={product.name} />
                <span className="hero-product-label">{product.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ProductCard Component
function ProductCard({ product }) {
  const openWhatsApp = () => {
    const message = `Hi, I'm interested in ${product.name}. Please provide more details.`;
    const whatsappUrl = `https://wa.me/919747129795?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <article className="product-card">
      <div className="product-image-wrapper">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <img src={product.image} alt={product.name} className="product-image" />
      </div>
      <div className="product-content">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-features">
          {product.features.map((feature, index) => (
            <span key={index} className="feature-tag">{feature}</span>
          ))}
        </div>
        <div className="product-footer">
          <button onClick={openWhatsApp} className="btn-view">Enquire Now</button>
        </div>
      </div>
    </article>
  );
}

// Products Section
function Products() {
  return (
    <section className="products" id="products">
      <div className="container">
        <div className="section-header">
          <h2>Our <span className="gradient-text">Products</span></h2>
          <p>Discover our range of premium energy and water solutions designed for efficiency, durability, and sustainability.</p>
        </div>
        
        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

// WhyUs Section
function WhyUs() {
  return (
    <section className="why-us" id="why-us">
      <div className="container">
        <div className="section-header">
          <h2>Why Choose <span className="gradient-text">AmpZun</span></h2>
          <p>We're committed to delivering excellence in every product and service we offer.</p>
        </div>
        
        <div className="why-us-grid">
          {whyUsData.map((item, index) => (
            <div key={index} className="why-card">
              <div className="why-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Brands Section
function Brands() {
  return (
    <section className="brands" id="brands">
      <div className="container">
        <div className="section-header">
          <h2>Our Trusted <span className="gradient-text">Brands</span></h2>
          <p>We partner with leading manufacturers to bring you the best quality products.</p>
        </div>
        
        <div className="brands-grid">
          {brandsData.map((category, index) => (
            <div key={index} className="brand-card">
              <div className="brand-card-image">
                <img src={category.image} alt={category.category} />
              </div>
              <div className="brand-card-content">
                <h3>{category.category}</h3>
                <p className="brand-subtitle">Authorized Dealer</p>
                <div className="brand-list">
                  {category.brands.map((brand, idx) => (
                    <span key={idx} className="brand-tag">{brand}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact Section
function Contact() {
  const openWhatsApp = () => {
    const message = "Hi, I'm interested in AmpZun products. Please provide more details.";
    const whatsappUrl = `https://wa.me/919747129795?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-header">
          <h2>Get in <span className="gradient-text">Touch</span></h2>
          <p>Ready to power up your home or business? Contact us for a free consultation and quote.</p>
        </div>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-details">
              <div className="contact-item">
                <div className="icon">📍</div>
                <div>
                  <h4>Visit Us</h4>
                  <p>123 Energy Street, Solar City, 600001</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon">📞</div>
                <div>
                  <h4>Call Us</h4>
                  <p>+91 97471 29795</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon">✉️</div>
                <div>
                  <h4>Email Us</h4>
                  <p>info@ampzun.com</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon">⏰</div>
                <div>
                  <h4>Working Hours</h4>
                  <p>Mon - Sat: 9:00 AM - 7:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="whatsapp-cta">
            <div className="whatsapp-icon">💬</div>
            <h3>Enquire via WhatsApp</h3>
            <p>Get instant responses to your queries. Click below to start a conversation with our team.</p>
            <button onClick={openWhatsApp} className="btn-whatsapp">
              <span>📱</span> Chat on WhatsApp
            </button>
            <p className="whatsapp-number">+91 97471 29795</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 80;
      window.scrollTo({ top: element.offsetTop - navHeight, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo">
              <span className="logo-icon">☀️</span>
              <span className="gradient-text">AmpZun</span>
            </div>
            <p>Powering sustainable futures with premium energy solutions for homes and businesses.</p>
            <div className="social-links">
              <a href="https://www.instagram.com/ampzun_solar?igsh=MXZkaWRkeDE3ZmJ2cQ==" target="_blank" rel="noopener noreferrer" className="social-link instagram-link" title="Follow us on Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div className="footer-column">
            <h4>Products</h4>
            <ul>
              <li><button onClick={() => scrollTo('products')}>Solar Panels</button></li>
              <li><button onClick={() => scrollTo('products')}>UPS Systems</button></li>
              <li><button onClick={() => scrollTo('products')}>Li-Ion Batteries</button></li>
              <li><button onClick={() => scrollTo('products')}>Lead Acid Batteries</button></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4>Services</h4>
            <ul>
              <li><button onClick={() => scrollTo('contact')}>Installation</button></li>
              <li><button onClick={() => scrollTo('contact')}>Maintenance</button></li>
              <li><button onClick={() => scrollTo('contact')}>Consultation</button></li>
              <li><button onClick={() => scrollTo('contact')}>Support</button></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              <li><button onClick={() => scrollTo('why-us')}>About Us</button></li>
              <li><button onClick={() => scrollTo('contact')}>Contact</button></li>
              <li><button onClick={() => scrollTo('why-us')}>Careers</button></li>
              <li><button onClick={() => scrollTo('why-us')}>Blog</button></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2026 AmpZun. All rights reserved.</p>
          <div className="footer-links">
            <button onClick={() => scrollTo('why-us')}>Privacy Policy</button>
            <button onClick={() => scrollTo('why-us')}>Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Products />
      <WhyUs />
      <Brands />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
