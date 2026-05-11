import React from "react";
import adoptPet from "./images/adoptPet.png";
import { Link } from "react-router-dom";
import "./AdoptSection.css";

const AdoptSection = () => {
  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };

  return (
    <section className="adopt-section-modern">
      <div className="adopt-hero">
        <div className="adopt-hero-content">
          <h2 className="adopt-title">Open Your Heart & Home</h2>
          <p className="adopt-subtitle">
            Welcome to our pet adoption program! Adopting a pet is a wonderful way
            to bring joy and companionship into your life.
          </p>
          <Link to="/pets">
            <button className="modern-btn" onClick={scrollToTop}>
              Find Your Perfect Pet
            </button>
          </Link>
        </div>
        <div className="adopt-hero-image">
          <img src={adoptPet} alt="Happy Pet" />
        </div>
      </div>

      <div className="adopt-details-container">
        <div className="adopt-card">
          <div className="card-icon">❤️</div>
          <h3>Benefits of Adoption</h3>
          <ul>
            <li>Provide a loving home to a pet in need</li>
            <li>Experience the unconditional love of a pet</li>
            <li>Create lasting memories and cherished moments</li>
          </ul>
        </div>

        <div className="adopt-card">
          <div className="card-icon">📋</div>
          <h3>Adoption Process</h3>
          <ol>
            <li>Fill out an adoption application</li>
            <li>Meet potential pets in person</li>
            <li>Complete the necessary paperwork</li>
          </ol>
        </div>

        <div className="adopt-card">
          <div className="card-icon">🏡</div>
          <h3>Responsibilities</h3>
          <p>
            Adopting a pet comes with responsibilities, including feeding, grooming,
            regular exercise, and providing medical care.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AdoptSection;
