import { useState, useRef } from 'react';
import { Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState<{
    type: 'success' | 'error' | 'warning' | null;
    message: string;
  }>({ type: null, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);

  const teamMembers = [
    { name: 'Sarah Johnson', role: 'Creative Director', image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Michael Chen', role: 'Lead Producer', image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Emily Rodriguez', role: 'Brand Strategist', image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'David Kim', role: 'Art Curator', image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400' }
  ];

  const portfolioItems = [
    { title: 'Urban Stories', image: 'https://images.pexels.com/photos/1117132/pexels-photo-1117132.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { title: 'Brand Identity', image: 'https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { title: 'Art Exhibition', image: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { title: 'Documentary', image: 'https://images.pexels.com/photos/1081685/pexels-photo-1081685.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { title: 'Commercial', image: 'https://images.pexels.com/photos/1437618/pexels-photo-1437618.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { title: 'Fashion Film', image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=600' }
  ];

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 350;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus({ type: null, message: '' });

    if (!formData.email) {
      setFormStatus({ type: 'warning', message: 'Please fill in at least the email field' });
      return;
    }

    if (!validateEmail(formData.email)) {
      setFormStatus({ type: 'error', message: 'Please enter a valid email address' });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://vernanbackend.ezlab.in/api/contact-us/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (response.status === 200) {
        setFormData(prev => ({ ...prev, message: 'Form Submitted' }));
        setFormStatus({ type: 'success', message: 'Your message has been sent successfully!' });
      } else {
        const errorData = await response.json().catch(() => ({}));
        setFormStatus({
          type: 'error',
          message: errorData.message || 'Something went wrong. Please try again.'
        });
      }
    } catch (error) {
      setFormStatus({
        type: 'error',
        message: 'Network error. Please check your connection and try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">EZ Labs</div>
            <nav className={`nav ${mobileMenuOpen ? 'nav-open' : ''}`}>
              <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
              <a href="#team" onClick={() => setMobileMenuOpen(false)}>Team</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
              <a href="#portfolio" onClick={() => setMobileMenuOpen(false)}>Portfolio</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            </nav>
            <button
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <section id="home" className="hero">
        <div className="container">
          <h1 className="hero-title">Crafting Stories<br />That Inspire</h1>
          <p className="hero-subtitle">Film Production • Branding • Art Curation</p>
          <div className="hero-buttons">
            <button className="btn btn-primary">View Our Work</button>
            <button className="btn btn-secondary">Get In Touch</button>
          </div>
        </div>
      </section>

      <section id="team" className="team-section">
        <div className="container">
          <h2 className="section-title">Meet Our Team</h2>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-card-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-card-content">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">About Us</h2>
          <p className="about-description">
            We are a creative studio specializing in film production, branding, and art curation.
            Our team brings together diverse talents to create compelling visual stories that resonate
            with audiences worldwide. With years of experience and a passion for innovation, we transform
            ideas into extraordinary experiences.
          </p>
          <div className="stats">
            <div className="stat-item">
              <div className="stat-number">85+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">10+</div>
              <div className="stat-label">Awards Won</div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="services-section">
        <div className="container">
          <h2 className="section-title">Our Services</h2>

          <div className="polaroid-grid">
            <div className="polaroid-card polaroid-tilt-left">
              <div className="polaroid-image">
                <img src="https://images.pexels.com/photos/66134/pexels-photo-66134.jpeg?auto=compress&cs=tinysrgb&w=500" alt="Film Production" />
              </div>
              <div className="polaroid-caption">Film Production</div>
            </div>
            <div className="polaroid-card">
              <div className="polaroid-image">
                <img src="https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=500" alt="Branding" />
              </div>
              <div className="polaroid-caption">Branding</div>
            </div>
            <div className="polaroid-card polaroid-tilt-right">
              <div className="polaroid-image">
                <img src="https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=500" alt="Art Curation" />
              </div>
              <div className="polaroid-caption">Art Curation</div>
            </div>
          </div>

          <div className="service-details">
            <div className="service-row">
              <div className="service-image">
                <img src="https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Film Production" />
              </div>
              <div className="service-content">
                <h3>Film Production</h3>
                <p>
                  From concept to completion, we produce high-quality films that captivate audiences.
                  Our experienced team handles every aspect of production, including pre-production planning,
                  cinematography, directing, and post-production editing. Whether it's a commercial,
                  documentary, or narrative film, we bring your vision to life with professional excellence.
                </p>
              </div>
            </div>

            <div className="service-row service-row-reverse">
              <div className="service-image">
                <img src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Branding" />
              </div>
              <div className="service-content">
                <h3>Branding</h3>
                <p>
                  Build a powerful brand identity that stands out in today's competitive market.
                  We develop comprehensive branding strategies that include logo design, brand guidelines,
                  visual identity systems, and marketing collateral. Our approach combines creative thinking
                  with strategic insights to create brands that resonate with your target audience.
                </p>
              </div>
            </div>

            <div className="service-row">
              <div className="service-image">
                <img src="https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Art Curation" />
              </div>
              <div className="service-content">
                <h3>Art Curation</h3>
                <p>
                  Experience curated art collections that inspire and engage. Our art curation services
                  include exhibition planning, artwork selection, installation design, and gallery management.
                  We work with emerging and established artists to create meaningful exhibitions that tell
                  compelling stories and create memorable experiences for visitors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="portfolio-section">
        <div className="container">
          <h2 className="section-title">Our Portfolio</h2>
          <div className="carousel-container">
            <button
              className="carousel-button carousel-button-prev"
              onClick={() => scrollCarousel('left')}
              aria-label="Previous"
            >
              <ChevronLeft size={32} />
            </button>
            <div className="filmstrip" ref={carouselRef}>
              {portfolioItems.map((item, index) => (
                <div key={index} className="filmstrip-item">
                  <img src={item.image} alt={item.title} />
                  <div className="filmstrip-title">{item.title}</div>
                </div>
              ))}
            </div>
            <button
              className="carousel-button carousel-button-next"
              onClick={() => scrollCarousel('right')}
              aria-label="Next"
            >
              <ChevronRight size={32} />
            </button>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email *"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleInputChange}
                className="form-textarea"
                rows={5}
              />
            </div>
            {formStatus.type && (
              <div className={`form-message form-message-${formStatus.type}`}>
                {formStatus.message}
              </div>
            )}
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 EZ Labs. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
