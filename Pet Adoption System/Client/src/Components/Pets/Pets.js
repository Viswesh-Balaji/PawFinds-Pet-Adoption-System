import React, { useEffect, useState } from "react";
import PetsViewer from "./PetsViewer";
import "./Pets.css";

const Pets = () => {
  const [filter, setFilter] = useState("all");
  const [petsData, setPetsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await fetch(`http://localhost:5000/approvedPets`);
        if (!response.ok) {
          throw new Error('An error occurred');
        }
        const data = await response.json();
        setPetsData(data)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchRequests();
  }, [])

  const filteredPets = petsData.filter((pet) => {
    if (filter === "all") return true;
    return String(pet.type || '').toLowerCase() === String(filter).toLowerCase();
  });

  return (
    <div className="pets-page-wrapper">
      <div className="pets-hero-section">
        <h1>Find Your Perfect Companion</h1>
        <p>Browse our list of lovable pets waiting for their forever homes. Use the filter to find the perfect match for your family!</p>
      </div>

      <div className="pets-content-section">
        <div className="pets-filter-container">
          <label htmlFor="pet-filter">Filter by Type: </label>
          <select
            id="pet-filter"
            className="pets-filter-select"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="all">All Pets</option>
            <option value="Dog">Dogs</option>
            <option value="Cat">Cats</option>
            <option value="Rabbit">Rabbits</option>
            <option value="Bird">Birds</option>
            <option value="Fish">Fish</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="modern-pet-container">
          {loading ? (
            <div className="loading-spinner">Loading pets...</div>
          ) : ((filteredPets.length > 0 ) ? (
              filteredPets.map((petDetail, index) => (
                <PetsViewer pet={petDetail} key={index} />
              ))
            ) : (
              <div className="no-pets-message">
                <h2><i className="fa fa-paw"></i> No pets found!</h2>
                <p>We couldn't find any pets matching your criteria. Please check back later.</p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default Pets;
