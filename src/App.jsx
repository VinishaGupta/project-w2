
import { useState } from "react";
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

  const addCeremony = () => {
    setCeremonies((prev) => [
      ...prev,
      { id: Date.now(), name: "", date: "" },
    ]);
  };

  const removeCeremony = (id) => {
    if (ceremonies.length === 1) return;
    setCeremonies((prev) => prev.filter((item) => item.id !== id));
  };

  const updateCeremony = (id, field, value) => {
    setCeremonies((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const booking = {
      ...formData,
      ceremonies,
      submittedAt: new Date().toISOString(),
    };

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
          <a href="https://www.instagram.com/dreamy_frames.official?dmpr=c2hzdmdoaW5uOTZw">REELS</a>
          <a href="#highlights">HIGHLIGHTS</a>
          {/* <a href="#booking">CONTACT</a> */}
          <a href="#booking" className="nav-button">
            BOOK YOUR DATE <span>↗</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content reveal">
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

        <div className="hero-visual reveal">
          <div className="hero-image">
            <div className="image-overlay"></div>
            <div className="image-caption">
              <span>01 / 03</span>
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

        <div className="vertical-text">LOVE IN EVERY FRAME — 2026</div>
      </section>

      {/* Intro Section */}
      <section className="intro-section" id="about">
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

      {/* Portfolio Section */}
      <section className="portfolio-section" id="portfolio">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A GLIMPSE INTO FOREVER</p>
            <h2>Stories we've <i>captured.</i></h2>
          </div>
          <span>01 — OUR PORTFOLIO</span>
        </div>

        <div className="portfolio-grid">
          <div className="portfolio-card portfolio-large">
            <div className="portfolio-placeholder wedding-one">
              <span>THE WEDDING COLLECTION</span>
              <h3>Timeless beginnings</h3>
            </div>
          </div>

          <div className="portfolio-card">
            <div className="portfolio-placeholder wedding-two">
              <span>THE CELEBRATION</span>
              <h3>Golden moments</h3>
            </div>
          </div>

          <div className="portfolio-card">
            <div className="portfolio-placeholder wedding-three">
              <span>THE DETAILS</span>
              <h3>Little things, forever</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="booking-section" id="booking">
        <div className="booking-header">
          <p className="eyebrow">INQUIRE & RESERVE</p>
          <h2>Book Your <i>Celebration.</i></h2>
          <p>
            We document a curated number of weddings each season.
            Tell us about your special day, and let's create
            something beautiful together.
          </p>
        </div>

        {submitted ? (
          <div className="success-message">
            <div className="success-icon">✧</div>
            <h2>Thank you for reaching out!</h2>
            <p>
              Your wedding enquiry has been received on this
              device. We'll look forward to hearing your story.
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
                <label>FULL NAME *</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>EMAIL ADDRESS *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>PHONE NUMBER *</label>
                <input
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
                <label>DESIRED LOCATION *</label>
                <input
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
                    <label>CEREMONY {index + 1}</label>
                    <select
                      value={ceremony.name}
                      onChange={(e) =>
                        updateCeremony(
                          ceremony.id,
                          "name",
                          e.target.value
                        )
                      }
                      required
                    >
                      <option value="">Select a ceremony</option>
                      {ceremonyOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group ceremony-date">
                    <label>EVENT DATE</label>
                    <input
                      type="date"
                      value={ceremony.date}
                      onChange={(e) =>
                        updateCeremony(
                          ceremony.id,
                          "date",
                          e.target.value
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

            {/* Wedding information */}
            <div className="form-section-title">
              <span>03</span>
              <h3>YOUR CELEBRATION</h3>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>EXPECTED GUEST COUNT</label>
                <select
                  name="guestCount"
                  value={formData.guestCount}
                  onChange={handleChange}
                >
                  <option value="">Select guest count</option>
                  <option>Below 100</option>
                  <option>100 – 300</option>
                  <option>300 – 500</option>
                  <option>500 – 800</option>
                  <option>800 – 1000</option>
                  <option>1000+</option>
                </select>
              </div>

              <div className="form-group">
                <label>PHOTOGRAPHY PACKAGE</label>
                <select
                  name="package"
                  value={formData.package}
                  onChange={handleChange}
                >
                  <option value="">Choose a package</option>
                  <option>Photography</option>
                  <option>Cinematography</option>
                  <option>Photography + Cinematography</option>
                  <option>Complete Wedding Coverage</option>
                  <option>Custom Package</option>
                </select>
              </div>

              <div className="form-group">
                <label>ESTIMATED BUDGET</label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                >
                  <option value="">Select your budget</option>
                  <option>Below ₹50,000</option>
                  <option>₹50,000 – ₹1,00,000</option>
                  <option>₹1,00,000 – ₹2,00,000</option>
                  <option>₹2,00,000 – ₹5,00,000</option>
                  <option>₹5,00,000+</option>
                  <option>Let's discuss</option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div className="form-section-title">
              <span>04</span>
              <h3>TELL US YOUR STORY</h3>
            </div>

            <div className="form-group message-group">
              <label>YOUR VISION & EXPECTATIONS</label>
              <textarea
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

              <button type="submit" className="gold-button submit-button">
                SEND YOUR ENQUIRY <span>↗</span>
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="footer-brand">EVERAFTER ✧</a>
        <p>Every moment deserves to last forever.</p>
        <div className="footer-bottom">
          <span>© 2026 EVERAFTER PHOTOGRAPHY</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>

      {/* Floating contact button */}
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
