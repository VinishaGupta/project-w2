import { useEffect, useRef, useState } from "react";
import "./App.css";

const ceremonyOptions = [
  "Roka",
  "Shagan",
  "Tilak Ceremony",
  "Engagement Ceremony",
  "Haldi",
  "Bride & Groom Combined Haldi",
  "Mehendi",
  "Bride & Groom Combined Mehendi",
  "Sangeet Night",
  "Day Wedding",
  "Night Wedding",
  "Reception",
  "Other",
];

const guestCountOptions = [
  "Below 100",
  "100 – 300",
  "300 – 500",
  "500 – 800",
  "800 – 1000",
  "1000+",
];

const packageOptions = [
  "Photography",
  "Cinematography",
  "Photography + Cinematography",
  "Complete Wedding Coverage",
  "Custom Package",
];

const budgetOptions = [
  "Below ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹2,00,000",
  "₹2,00,000 – ₹5,00,000",
  "₹5,00,000+",
  "Let's discuss",
];

const weddingImages = {
  hero: "https://images.unsplash.com/photo-1754782921180-674165dec130?auto=format&fit=crop&w=1400&q=85",
  wedding: "https://images.unsplash.com/photo-1753687748127-f8051b69e20b?auto=format&fit=crop&w=1400&q=85",
  haldi: "https://images.pexels.com/photos/17262007/pexels-photo-17262007/free-photo-of-indian-wedding-custom-with-splashing-liquid-on-the-groom.jpeg?auto=compress&cs=tinysrgb&w=1400",
  mehendi: "https://images.pexels.com/photos/36354615/pexels-photo-36354615/free-photo-of-intricate-bridal-mehndi-application-on-arm.jpeg?auto=compress&cs=tinysrgb&w=1400",
};

const portfolioItems = [
  {
    number: "01",
    category: "THE WEDDING COLLECTION",
    title: "Timeless beginnings",
    image: weddingImages.wedding,
    alt: "Traditional Indian wedding ceremony",
    className: "portfolio-large",
  },
  {
    number: "02",
    category: "THE CELEBRATION",
    title: "Golden moments",
    image: weddingImages.haldi,
    alt: "Indian wedding celebration and rituals",
    className: "",
  },
  {
    number: "03",
    category: "THE DETAILS",
    title: "Little things, forever",
    image: weddingImages.mehendi,
    alt: "Intricate Indian bridal mehendi",
    className: "",
  },
];

function ThemedSelect({
  id,
  name,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  required = false,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSelect = (optionValue) => {
    onChange({
      target: { name, value: optionValue },
    });
    setOpen(false);
  };

  return (
    <div
      ref={rootRef}
      className={`themed-select ${open ? "is-open" : ""}`}
    >
      {/* Hidden native select preserves browser required validation */}
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        tabIndex={-1}
        aria-hidden="true"
        className="themed-select-native"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <button
        type="button"
        className={`themed-select-trigger ${value ? "has-value" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((previous) => !previous)}
      >
        <span>{value || placeholder}</span>
        <svg
          className="themed-select-chevron"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul className="themed-select-menu" role="listbox">
          {options.map((option) => {
            const isSelected = value === option;
            return (
              <li
                key={option}
                role="option"
                aria-selected={isSelected}
                className={`themed-select-option ${isSelected ? "is-selected" : ""}`}
                onClick={() => handleSelect(option)}
              >
                <span>{option}</span>
                {isSelected && <span className="themed-select-mark">✧</span>}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function App() {
  const [ceremonies, setCeremonies] = useState([
    { id: 1, name: "", date: "" },
  ]);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    guestCount: "",
    budget: "",
    package: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  // Subtle reveal animation when sections enter the viewport
  useEffect(() => {
    const elements = document.querySelectorAll(".scroll-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("is-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const addCeremony = () => {
    setCeremonies((previous) => [
      ...previous,
      { id: Date.now() + Math.random(), name: "", date: "" },
    ]);
  };

  const removeCeremony = (id) => {
    if (ceremonies.length === 1) return;

    setCeremonies((previous) =>
      previous.filter((ceremony) => ceremony.id !== id)
    );
  };

  const updateCeremony = (id, field, value) => {
    setCeremonies((previous) =>
      previous.map((ceremony) =>
        ceremony.id === id
          ? { ...ceremony, [field]: value }
          : ceremony
      )
    );
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const booking = {
      ...formData,
      ceremonies,
      submittedAt: new Date().toISOString(),
    };

    // Demo only: this does not send the enquiry to a server.
    console.log("Wedding booking enquiry:", booking);

    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="website">

      {/* Background effects */}
      <div className="ambient ambient-one"></div>
      <div className="ambient ambient-two"></div>
      <div className="grain"></div>

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-symbol">✧</span>
          <span>EVERAFTER</span>
          <small>WEDDING STORIES</small>
        </a>

        <div className="nav-links">
          <a
            href="https://www.instagram.com/dreamy_frames.official/"
            target="_blank"
            rel="noreferrer"
          >
            REELS
          </a>

          <a href="#highlights">HIGHLIGHTS</a>

          <a href="#booking" className="nav-button">
            BOOK YOUR DATE <span>↗</span>
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">
            <span></span> PRESERVING YOUR FOREVER
          </p>

          <h1>
            Every love story
            <br />
            deserves to be <i>remembered.</i>
          </h1>

          <p className="hero-description">
            Timeless photographs. Beautiful emotions.
            Unforgettable celebrations. We capture the little
            moments that become your greatest memories.
          </p>

          <div className="hero-actions">
            <a href="#booking" className="gold-button">
              LET'S PLAN YOUR WEDDING <span>↗</span>
            </a>

            <a href="#portfolio" className="text-link">
              EXPLORE OUR WORK ↓
            </a>
          </div>

          <div className="hero-bottom">
            <span>WEDDINGS · PEOPLE · EMOTIONS</span>
            <span>EST. 2026</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image">
            <img
              src={weddingImages.hero}
              alt="Indian bride and groom in traditional wedding attire"
            />

            <div className="image-overlay"></div>

            <div className="image-caption">
              {/* <span>01 / 03</span> */}
              <p>A celebration of forever.</p>
            </div>
          </div>

          <div className="floating-note">
            <span>✧</span>
            <div>
              <strong>Made of memories</strong>
              <small>Captured with love</small>
            </div>
          </div>
        </div>

        <div className="vertical-text">
          LOVE IN EVERY FRAME — 2026
        </div>
      </section>

      {/* Introduction */}
      <section className="intro-section scroll-reveal" id="about">
        <p className="eyebrow">BEYOND PHOTOGRAPHY</p>

        <h2>
          We don't just capture weddings.
          <br />
          We capture <i>how they felt.</i>
        </h2>

        <p>
          From the nervous smiles before the ceremony to the
          happy tears during the vows, every emotion deserves
          a place in your story.
        </p>
      </section>

      {/* Portfolio */}
      <section
        className="portfolio-section scroll-reveal"
        id="portfolio"
      >
        <div id="highlights" className="section-heading">
          <div>
            <p className="eyebrow">A GLIMPSE INTO FOREVER</p>
            <h2>
              Stories we've <i>captured.</i>
            </h2>
          </div>

          <span>01 — OUR PORTFOLIO</span>
        </div>

        <div className="portfolio-grid">
          {portfolioItems.map((item) => (
            <article
              className={`portfolio-card ${item.className}`}
              key={item.number}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
              />

              <div className="portfolio-overlay">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <small>EXPLORE THE STORY ↗</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Booking */}
      <section
        className="booking-section scroll-reveal"
        id="booking"
      >
        <div className="booking-header">
          <p className="eyebrow">INQUIRE & RESERVE</p>

          <h2>
            Book Your <i>Celebration.</i>
          </h2>

          <p>
            We document a curated number of intimate and
            multi-day Indian weddings each season. Share your
            details and ceremony schedule below.
          </p>
        </div>

        {submitted ? (
          <div className="success-message">
            <div className="success-icon">✧</div>

            <h2>Thank you for reaching out!</h2>

            <p>
              Your enquiry has been recorded in this demo.
              We look forward to hearing your story.
            </p>

            <button
              className="gold-button"
              onClick={() => setSubmitted(false)}
            >
              SUBMIT ANOTHER ENQUIRY
            </button>
          </div>
        ) : (
          <form className="booking-form" onSubmit={handleSubmit}>

            {/* Personal details */}
            <div className="form-section-title">
              <span>01</span>
              <h3>YOUR DETAILS</h3>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="fullName">FULL NAME *</label>
                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  placeholder="Your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">EMAIL ADDRESS *</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">PHONE NUMBER *</label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[0-9+\-\s()]{7,20}"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="location">DESIRED LOCATION *</label>
                <input
                  id="location"
                  type="text"
                  name="location"
                  placeholder="City, venue or destination"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Ceremonies */}
            <div className="form-section-title ceremony-title">
              <span>02</span>
              <h3>CEREMONIES & DATES</h3>
            </div>

            <p className="form-hint">
              Add each ceremony you are planning and the day
              it falls on. Leave a date blank if it is not
              finalized yet.
            </p>

            <div className="ceremony-list">
              {ceremonies.map((ceremony, index) => (
                <div className="ceremony-row" key={ceremony.id}>
                  <div className="form-group ceremony-select">
                    <label htmlFor={`ceremony-${ceremony.id}`}>
                      CEREMONY {index + 1}
                    </label>

                    <ThemedSelect
                      id={`ceremony-${ceremony.id}`}
                      name={`ceremony-${ceremony.id}`}
                      value={ceremony.name}
                      onChange={(event) =>
                        updateCeremony(
                          ceremony.id,
                          "name",
                          event.target.value
                        )
                      }
                      options={ceremonyOptions}
                      placeholder="Select a ceremony"
                      required
                    />
                  </div>

                  <div className="form-group ceremony-date">
                    <label htmlFor={`date-${ceremony.id}`}>
                      EVENT DATE
                    </label>

                    <input
                      id={`date-${ceremony.id}`}
                      type="date"
                      value={ceremony.date}
                      onChange={(event) =>
                        updateCeremony(
                          ceremony.id,
                          "date",
                          event.target.value
                        )
                      }
                    />
                  </div>

                  {ceremonies.length > 1 && (
                    <button
                      type="button"
                      className="remove-ceremony"
                      onClick={() => removeCeremony(ceremony.id)}
                      aria-label="Remove ceremony"
                      title="Remove ceremony"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              className="add-ceremony"
              onClick={addCeremony}
            >
              <span>+</span> ADD ANOTHER CEREMONY
            </button>

            {/* Celebration details */}
            <div className="form-section-title">
              <span>03</span>
              <h3>YOUR CELEBRATION</h3>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="guestCount">
                  EXPECTED GUEST COUNT
                </label>

                <ThemedSelect
                  id="guestCount"
                  name="guestCount"
                  value={formData.guestCount}
                  onChange={handleChange}
                  options={guestCountOptions}
                  placeholder="Select guest count"
                />
              </div>

              <div className="form-group">
                <label htmlFor="package">
                  PHOTOGRAPHY PACKAGE
                </label>

                <ThemedSelect
                  id="package"
                  name="package"
                  value={formData.package}
                  onChange={handleChange}
                  options={packageOptions}
                  placeholder="Choose a package"
                />
              </div>

              <div className="form-group">
                <label htmlFor="budget">ESTIMATED BUDGET</label>

                <ThemedSelect
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  options={budgetOptions}
                  placeholder="Select your budget"
                />
              </div>
            </div>

            {/* Message */}
            <div className="form-section-title">
              <span>04</span>
              <h3>TELL US YOUR STORY</h3>
            </div>

            <div className="form-group message-group">
              <label htmlFor="message">
                YOUR VISION & EXPECTATIONS
              </label>

              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell us about your wedding, your vision, special requirements or anything else we should know..."
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <div className="form-footer">
              <p>
                By submitting, you agree to be contacted
                regarding your wedding enquiry.
              </p>

              <button
                type="submit"
                className="gold-button submit-button"
              >
                SEND YOUR ENQUIRY <span>↗</span>
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="footer-brand">
          EVERAFTER ✧
        </a>

        <p>Every moment deserves to last forever.</p>

        <div className="footer-bottom">
          <span>© 2026 EVERAFTER PHOTOGRAPHY</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>

      {/* Floating contact */}
      <a
        className="floating-contact"
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
      >
        <span>◉</span> CONTACT US
      </a>
    </div>
  );
}

export default App;