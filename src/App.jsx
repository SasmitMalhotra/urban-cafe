
import { useState } from "react";
import "./App.css";

const menuItems = [
  {
    id: 1,
    name: "Classic Espresso",
    category: "Coffee",
    price: 120,
    image: "espresso.jpg",
    description: "Rich, bold and perfectly balanced.",
  },
  {
    id: 2,
    name: "Cappuccino",
    category: "Coffee",
    price: 180,
    image: "cappuccino.jpg",
    description: "Espresso topped with silky steamed milk.",
  },
  {
    id: 3,
    name: "Signature Latte",
    category: "Coffee",
    price: 190,
    image: "latte.jpg",
    description: "Smooth espresso with creamy milk.",
  },
  {
    id: 4,
    name: "Classic Cold Coffee",
    category: "Cold Drinks",
    price: 220,
    image: "cold-coffee.jpg",
    description: "Chilled, creamy and refreshingly indulgent.",
  },
  {
    id: 5,
    name: "Butter Croissant",
    category: "Bakery",
    price: 150,
    image: "croissant.jpg",
    description: "Golden, flaky and freshly baked.",
  },
  {
    id: 6,
    name: "Grilled Sandwich",
    category: "Food",
    price: 240,
    image: "sandwich.jpg",
    description: "Fresh vegetables, melted cheese and toasted bread.",
  },
  {
    id: 7,
    name: "Italian Pasta",
    category: "Food",
    price: 320,
    image: "pasta.jpg",
    description: "Comforting pasta with our signature sauce.",
  },
  {
    id: 8,
    name: "Chocolate Brownie",
    category: "Bakery",
    price: 180,
    image: "brownie.jpg",
    description: "Rich chocolate with a soft, fudgy centre.",
  },
];

const categories = [
  "All",
  "Coffee",
  "Cold Drinks",
  "Food",
  "Bakery",
];

const gallery = [
  { image: "gallery-1.jpg", title: "Your favourite corner" },
  { image: "gallery-2.jpg", title: "Crafted with care" },
  { image: "gallery-3.jpg", title: "Moments worth sharing" },
];

const initialForm = {
  name: "",
  email: "",
  date: "",
  time: "",
  guests: "2",
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState("All");
  const [form, setForm] = useState(initialForm);
  const [reservation, setReservation] = useState(null);

  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const filteredItems =
    category === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === category);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setReservation(null);
  }

  function handleReservation(event) {
    event.preventDefault();
    setReservation({ ...form });
    setForm(initialForm);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      {/* NAVIGATION */}

      <header className="header">
        <nav className="navbar container">
          <a href="#home" className="logo" onClick={closeMenu}>
            URBAN<span>.</span>
            <small>COFFEE & CULTURE</small>
          </a>

          <button
            className={`menu-toggle ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div
            id="navigation"
            className={`nav-links ${menuOpen ? "open" : ""}`}
          >
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#menu" onClick={closeMenu}>Menu</a>
            <a href="#about" onClick={closeMenu}>Our Story</a>
            <a href="#gallery" onClick={closeMenu}>Gallery</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>

            <a
              href="#reservation"
              className="nav-button"
              onClick={closeMenu}
            >
              Book a Table ↗
            </a>
          </div>
        </nav>
      </header>

      <main>

        {/* HERO */}

        <section className="hero" id="home">
          <div className="hero-overlay"></div>

          <div className="container hero-content">
            <p className="eyebrow hero-eyebrow">
              GOOD COFFEE. BETTER MOMENTS.
            </p>

            <h1>
              Life happens.
              <br />
              <em>Coffee helps.</em>
            </h1>

            <p className="hero-description">
              A little escape from the everyday. Discover
              handcrafted coffee, delicious food and a space
              that feels like home.
            </p>

            <div className="hero-buttons">
              <a href="#menu" className="button button-primary">
                Explore Our Menu ↗
              </a>

              <a
                href="#reservation"
                className="button button-outline"
              >
                Reserve a Table
              </a>
            </div>
          </div>

          <div className="hero-bottom container">
            <span>FRESHLY BREWED, EVERY DAY.</span>
            <a href="#about">SCROLL TO DISCOVER ↓</a>
          </div>
        </section>

        {/* INTRO STRIP */}

        <section className="feature-strip">
          <div className="container feature-grid">
            <div>
              <span>01 /</span>
              <h3>Specialty Coffee</h3>
              <p>Perfectly brewed, thoughtfully sourced.</p>
            </div>

            <div>
              <span>02 /</span>
              <h3>Freshly Made</h3>
              <p>Good food made with good ingredients.</p>
            </div>

            <div>
              <span>03 /</span>
              <h3>Slow Moments</h3>
              <p>A space to relax, connect and unwind.</p>
            </div>
          </div>
        </section>

        {/* ABOUT */}

        <section className="section about" id="about">
          <div className="container about-grid">
            <div className="about-image">
              <img
                src="/images/about.jpg"
                alt="Welcoming Urban Café interior"
                loading="lazy"
              />

              <div className="image-note">
                <span>EST.</span>
                <strong>2024</strong>
              </div>
            </div>

            <div className="about-content">
              <p className="eyebrow">01 — OUR STORY</p>

              <h2>
                More than
                <br />
                <em>just coffee.</em>
              </h2>

              <p>
                Urban Café was imagined as a place where
                conversations flow as freely as coffee.
                Somewhere between the morning rush and
                the evening calm, we created a space
                that belongs to everyone.
              </p>

              <p>
                From carefully crafted espresso to freshly
                prepared comfort food, every detail is
                designed to make your day a little better.
              </p>

              <a href="#gallery" className="text-link">
                Discover our space ↗
              </a>
            </div>
          </div>
        </section>

        {/* MENU */}

        <section className="section menu-section" id="menu">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">02 — THE MENU</p>

              <h2>
                Made to <em>be savoured.</em>
              </h2>

              <p>
                Your everyday favourites, made a little more special.
              </p>
            </div>

            <div className="menu-filters">
              {categories.map((item) => (
                <button
                  key={item}
                  className={`filter-button ${
                    category === item ? "selected" : ""
                  }`}
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="menu-grid">
              {filteredItems.map((item) => (
                <article className="menu-card" key={item.id}>
                  <div className="menu-image">
                    <img
                      src={`/images/${item.image}`}
                      alt={item.name}
                      loading="lazy"
                    />

                    <span className="menu-category">
                      {item.category}
                    </span>
                  </div>

                  <div className="menu-card-content">
                    <div className="menu-card-title">
                      <h3>{item.name}</h3>
                      <span>₹{item.price}</span>
                    </div>

                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* QUOTE */}

        <section className="quote-section">
          <div className="container">
            <p className="eyebrow">THE URBAN PHILOSOPHY</p>

            <h2>
              "Good days begin with coffee.
              <br />
              Great days begin with <em>good company."</em>
            </h2>

            <span>— URBAN CAFÉ</span>
          </div>
        </section>

        {/* GALLERY */}

        <section className="section gallery-section" id="gallery">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">03 — THE EXPERIENCE</p>

              <h2>
                A place to <em>belong.</em>
              </h2>

              <p>
                Come for the coffee. Stay for the atmosphere.
              </p>
            </div>

            <div className="gallery-grid">
              {gallery.map((item) => (
                <figure className="gallery-card" key={item.image}>
                  <img
                    src={`/images/${item.image}`}
                    alt={item.title}
                    loading="lazy"
                  />

                  <figcaption>{item.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* RESERVATION */}

        <section
          className="section reservation-section"
          id="reservation"
        >
          <div className="container reservation-grid">
            <div className="reservation-content">
              <p className="eyebrow">04 — YOUR TABLE AWAITS</p>

              <h2>
                Let's make
                <br />
                <em>some memories.</em>
              </h2>

              <p>
                A coffee date, a catch-up with friends or
                a quiet moment for yourself. There's
                always a place for you at Urban.
              </p>

              <div className="opening-hours">
                <h3>Opening Hours</h3>

                <div>
                  <span>Monday – Friday</span>
                  <span>9 AM – 10 PM</span>
                </div>

                <div>
                  <span>Saturday – Sunday</span>
                  <span>9 AM – 11 PM</span>
                </div>
              </div>
            </div>

            <form
              className="reservation-form"
              onSubmit={handleReservation}
            >
              <h3>Reserve your table</h3>

              <p className="form-intro">
                Plan your next coffee moment.
              </p>

              <div className="form-field">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="date">Date</label>
                  <input
                    id="date"
                    type="date"
                    name="date"
                    min={minDate}
                    value={form.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="time">Time</label>

                  <select
                    id="time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select time</option>

                    {Array.from({ length: 25 }, (_, index) => {
                      const hour = 9 + Math.floor(index / 2);
                      const minute = index % 2 === 0 ? "00" : "30";
                      const period = hour >= 12 ? "PM" : "AM";
                      const display = `${hour % 12 || 12}:${minute} ${period}`;

                      return (
                        <option key={display} value={display}>
                          {display}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="guests">Number of Guests</label>

                <select
                  id="guests"
                  name="guests"
                  value={form.guests}
                  onChange={handleChange}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                    <option key={number} value={number}>
                      {number} {number === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="button reservation-button"
              >
                Preview Reservation ↗
              </button>

              <p className="demo-notice">
                Demo experience — no actual reservation is made.
              </p>

              {reservation && (
                <div className="success-message" role="status">
                  <strong>Reservation preview ready!</strong>

                  <p>
                    Thank you, {reservation.name}. Your selected
                    table is for {reservation.guests} guest(s)
                    on {reservation.date} at {reservation.time}.
                    No booking has been submitted.
                  </p>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="footer" id="contact">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a href="#home" className="logo footer-logo">
              URBAN<span>.</span>
              <small>COFFEE & CULTURE</small>
            </a>

            <p>
              Good coffee, good food and even better company.
              Your little escape from the everyday.
            </p>
          </div>

          <div>
            <h3>Explore</h3>
            <a href="#home">Home</a>
            <a href="#menu">Our Menu</a>
            <a href="#about">Our Story</a>
            <a href="#gallery">Gallery</a>
          </div>

          <div>
            <h3>Visit Us</h3>
            <p>Vadodara, Gujarat</p>
            <p>India</p>
            <p>Daily from 9 AM</p>
            <a href="#reservation">Reserve a Table ↗</a>
          </div>

          <div>
            <h3>Get in Touch</h3>
            <p>Urban Café — Concept Website</p>
            <p>Contact details for demonstration only.</p>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} Urban Café. Concept website.</p>

          <p>
            Designed & Developed by <strong>SASMIT STUDIO.</strong>
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
