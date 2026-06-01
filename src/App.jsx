import React from "react";
import "./App.css";

import paris from "./assets/paris.jpeg";
import tokyo from "./assets/tokyo.jpeg";
import bali from "./assets/bali.jpeg";

function App() {
  const destinations = [
    {
      name: "Paris",
      image: paris,
    },
    {
      name: "Tokyo",
      image: tokyo,
    },
    {
      name: "Bali",
      image: bali,
    },
  ];

  return (
    <div className="travel-container">
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">Travel Planner</h1>

        <ul className="nav-links">
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/">Destinations</a>
          </li>
          <li>
            <a href="/">Trips</a>
          </li>
          <li>
            <a href="/">Contact</a>
          </li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h2>Plan Your Dream Journey</h2>
          <p>Discover amazing destinations around the world.</p>
          <button>Start Planning</button>
        </div>
      </section>

      {/* Search Section */}
      <section className="search-section">
        <h3>Find Your Destination</h3>

        <div className="search-box">
          <input
            type="text"
            placeholder="Where do you want to go?"
          />

          <input type="date" />

          <button>Search</button>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="destination-section">
        <h3>Popular Destinations</h3>

        <div className="destination-grid">
          {destinations.map((destination, index) => (
            <div className="card" key={index}>
              <img
                src={destination.image}
                alt={destination.name}
              />

              <div className="card-content">
                <h4>{destination.name}</h4>

                <p>
                  Explore beautiful attractions, culture, food,
                  and unforgettable experiences.
                </p>

                <button>View Details</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready For Your Next Adventure?</h2>

        <p>
          Create personalized travel plans and explore the world
          with confidence.
        </p>

        <button>Plan My Trip</button>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Travel Planner. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;