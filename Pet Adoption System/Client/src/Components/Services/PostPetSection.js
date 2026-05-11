import React, { useState, useEffect } from "react";
import postPet from "./images/postPet.png";
import "./PostPetSection.css";

const PostPetSection = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [area, setArea] = useState("");
  const [justification, setJustification] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [formError, setFormError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [ageError, setAgeError] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [type, setType] = useState("None");
  const [picture, setPicture] = useState(null);
  const [fileName, setFileName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false); 

  useEffect(() => {
    if (!isSubmitting) {
      setEmailError(false);
      setAgeError(false);
      setFormError(false);
    }
  }, [isSubmitting]);

  const togglePopup = () => {
    setShowPopup(!showPopup);
  };

  const isEmailValid = (email) => {
    const emailPattern = /^[a-zA-Z0-9._-]+@gmail\.com$/;
    return emailPattern.test(email);
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setPicture(selectedFile);
      setFileName(selectedFile.name);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !name ||
      !age ||
      !area ||
      !justification ||
      !email ||
      !phone ||
      !fileName ||
      type === "None" ||
      ageError
    ) {
      setFormError(true);
      return;
    }

    if (!isEmailValid(email)) {
      setEmailError(true);
      return;
    }

    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("age", age);
    formData.append("area", area);
    formData.append("justification", justification);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("type", type);

    if (picture) {
      formData.append("picture", picture);
    }

    try {
        const response = await fetch(
          `http://localhost:5000/services`,
          {
            method: "POST",
            body: formData,
          }
        );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      console.log("Form submitted successfully");

      setEmailError(false);
      setFormError(false);
      setName("");
      setAge("");
      setArea("");
      setJustification("");
      setEmail("");
      setPhone("");
      setPicture(null);
      setFileName("");
      togglePopup();
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="post-pet-section-modern">
      <div className="post-pet-hero">
        <div className="post-pet-hero-content">
          <h2 className="post-pet-title">Give a Pet a New Life</h2>
          <p className="post-pet-subtitle">
            Sometimes circumstances change, and you can no longer care for your pet. 
            We are here to help them find a loving, forever home where they will be cherished.
          </p>
        </div>
        <div className="post-pet-hero-image">
          <img src={postPet} alt="Pet Looking for a Home" />
        </div>
      </div>

      <div className="post-pet-form-container">
        <form onSubmit={handleSubmit} encType="multipart/form-data">
          
          <h3 className="section-title">Pet Details</h3>
          <div className="form-grid">
            <div className="input-box-modern">
              <label>Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter pet's name"
              />
            </div>

            <div className="input-box-modern">
              <label>Age</label>
              <input
                type="text"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="e.g., 2 years"
              />
            </div>

            <div className="input-box-modern">
              <label>Type</label>
              <select
                value={type}
                onChange={(event) => setType(event.target.value)}
              >
                <option value="None">Select type</option>
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Rabbit">Rabbit</option>
                <option value="Bird">Bird</option>
                <option value="Fish">Fish</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="input-box-modern">
              <label>Location</label>
              <input
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="City, State"
              />
            </div>

            <div className="input-box-modern full-width">
              <label>Upload Picture</label>
              <label className="file-input-label-modern">
                <span>{fileName || "📁 Click to browse image"}</span>
                <input
                  className="file-input-modern"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </label>
            </div>

            <div className="input-box-modern full-width">
              <label>Why are you giving this pet up?</label>
              <textarea
                value={justification}
                onChange={(e) => setJustification(e.target.value)}
                placeholder="Please explain the situation..."
              ></textarea>
            </div>
          </div>

          <h3 className="section-title">Your Contact Information</h3>
          <div className="form-grid">
            <div className="input-box-modern">
              <label>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@gmail.com"
              />
            </div>

            <div className="input-box-modern">
              <label>Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 234 567 8900"
              />
            </div>
          </div>

          {emailError && (
            <p className="error-message">Please provide a valid Gmail address.</p>
          )}
          {formError && (
            <p className="error-message">Please fill out all fields correctly before submitting.</p>
          )}

          <button type="submit" className="submit-btn-modern" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Pet for Adoption"}
          </button>
        </form>

        {showPopup && (
          <>
            <div className="overlay" onClick={togglePopup}></div>
            <div className="popup-modern">
              <h4>Application Submitted Successfully!</h4>
              <p style={{marginBottom: "20px", color: "#555"}}>We'll review your submission and get in touch with you shortly.</p>
              <button onClick={togglePopup} className="close-btn-modern">
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default PostPetSection;
