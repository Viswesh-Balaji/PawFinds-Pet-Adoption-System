import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import "./AdoptForm.css";

function AdoptForm(props) {
  const location = useLocation();
  const navigate = useNavigate();
  // Get pet from location state, fallback to props.pet if provided
  const pet = location.state?.pet || props.pet;

  const [email, setEmail] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [livingSituation, setLivingSituation] = useState("");
  const [previousExperience, setPreviousExperience] = useState("");
  const [familyComposition, setFamilyComposition] = useState("");
  const [formError, setFormError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [ErrPopup, setErrPopup] = useState(false);
  const [SuccPopup, setSuccPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [isPaying, setIsPaying] = useState(false);

  // If no pet is provided, it means user navigated directly to /adopt-form without selecting a pet
  if (!pet) {
    return (
      <div className="adopt-page">
        <div style={{ textAlign: 'center', padding: '100px 20px', minHeight: '60vh', background: 'white', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
          <h2>No Pet Selected</h2>
          <p>Please go back to the Pets page and select a pet you wish to adopt.</p>
          <button onClick={() => navigate('/pets')} className="adopt-submit-btn" style={{marginTop: '20px'}}>Back to Pets</button>
        </div>
      </div>
    );
  }

  const isEmailValid = (email) => {
    const emailPattern = /^[a-zA-Z0-9._-]+@gmail\.com$/;
    return emailPattern.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmailError(false);

    if (
      !email ||
      !phoneNo ||
      !livingSituation ||
      !previousExperience ||
      !familyComposition
    ) {
      setFormError(true);
      return;
    }

    if (!isEmailValid(email)) {
      setEmailError(true);
      return;
    }

    try {

      setIsSubmitting(true)

      const response = await fetch(`http://localhost:5000/form/save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          phoneNo,
          livingSituation,
          previousExperience,
          familyComposition,
          petId: pet._id
        })
      })

      if (!response.ok) {
        setErrPopup(true)
        return;
      } else {
        setShowPayment(true)
      }
    }
    catch (err) {
      setErrPopup(true)
      console.error(err);
      return;
    } finally {
      setIsSubmitting(false)

    }

    setEmailError(false);
    setFormError(false);
    setEmail("");
    setPhoneNo("");
    setLivingSituation("");
    setPreviousExperience("");
    setFamilyComposition("");
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setIsPaying(true);
    // Simulate payment delay
    setTimeout(() => {
      setIsPaying(false);
      setPaymentSuccess(true);
    }, 2000);
  };

  return (
    <div className="adopt-page">
      <div className="adopt-container">
        
        {/* Left Side: Pet Info */}
        <div className="adopt-pet-side">
          <div className="adopt-pet-pic">
            <img src={`http://localhost:5000/images/${pet.filename}`} alt={pet.name} />
          </div>
          <div className="adopt-pet-info">
            <h2>{pet.name}</h2>
            <div className="adoption-fee-tag">
              <span className="fee-label">Adoption Fee</span>
              <span className="fee-amount">$150.00</span>
            </div>
            <p>
              <b><i className="fa fa-paw"></i> Type:</b> {pet.type}
            </p>
            <p>
              <b><i className="fa fa-clock-o"></i> Age:</b> {pet.age}
            </p>
            <p>
              <b><i className="fa fa-map-marker"></i> Location:</b> {pet.area}
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="adopt-form-side">
          {!showPayment && !paymentSuccess ? (
            <>
              <h2>Adoption Application</h2>
              <form onSubmit={handleSubmit}>
                <div className="adopt-input-group">
                  <label>Email Address</label>
                  <input
                    type="text"
                    placeholder="e.g., example@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {emailError && <span className="adopt-error">Please provide a valid @gmail.com address.</span>}
                </div>

                <div className="adopt-input-group">
                  <label>Phone Number</label>
                  <input
                    type="text"
                    placeholder="Your contact number"
                    value={phoneNo}
                    onChange={(e) => setPhoneNo(e.target.value)}
                  />
                </div>

                <div className="adopt-input-group">
                  <label>Pet Living Situation</label>
                  <input
                    type="text"
                    placeholder="House, Apartment, etc."
                    value={livingSituation}
                    onChange={(e) => setLivingSituation(e.target.value)}
                  />
                </div>

                <div className="adopt-input-group">
                  <label>Previous Pet Experience</label>
                  <input
                    type="text"
                    placeholder="Describe any past experience with pets"
                    value={previousExperience}
                    onChange={(e) => setPreviousExperience(e.target.value)}
                  />
                </div>

                <div className="adopt-input-group">
                  <label>Any Other Pets</label>
                  <input
                    type="text"
                    placeholder="Do you currently have any pets?"
                    value={familyComposition}
                    onChange={(e) => setFamilyComposition(e.target.value)}
                  />
                </div>

                {formError && (
                  <span className="adopt-error" style={{display: 'block', marginBottom: '15px'}}>Please fill out all fields.</span>
                )}

                <button disabled={isSubmitting} type="submit" className="adopt-submit-btn">
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </form>
            </>
          ) : !paymentSuccess ? (
            <div className="payment-checkout animate-fade-in">
              <div className="payment-header">
                <h2>Secure Checkout</h2>
                <p>Finalize the adoption fee payment for {pet.name}.</p>
              </div>

              <div className="credit-card-preview">
                <div className="card-top">
                  <div className="card-chip-icon"></div>
                  <i className="fa fa-wifi card-contactless"></i>
                </div>
                <div className="card-mid">
                  <div className="card-num-preview">**** **** **** 4242</div>
                </div>
                <div className="card-bot">
                  <div className="card-holder-info">
                    <span className="card-label">CARD HOLDER</span>
                    <p className="card-val">{email.split('@')[0].toUpperCase() || 'VALUED APPLICANT'}</p>
                  </div>
                  <div className="card-brand">VISA</div>
                </div>
              </div>

              <form onSubmit={handlePayment} className="payment-form-actual">
                <div className="adopt-input-group">
                  <label>Card Number</label>
                  <input type="text" placeholder="4242 4242 4242 4242" required />
                </div>
                <div className="adopt-input-row">
                  <div className="adopt-input-group">
                    <label>Expiry</label>
                    <input type="text" placeholder="MM/YY" required />
                  </div>
                  <div className="adopt-input-group">
                    <label>CVV</label>
                    <input type="password" placeholder="***" required />
                  </div>
                </div>
                <button type="submit" className="adopt-submit-btn pay-btn" disabled={isPaying}>
                  {isPaying ? <><i className="fa fa-spinner fa-spin"></i> Processing...</> : 'Pay $150.00 Now'}
                </button>
              </form>
            </div>
          ) : (
            <div className="adoption-success-screen animate-fade-in">
              <div className="success-check-icon">
                <i className="fa fa-check"></i>
              </div>
              <h2>Payment Completed!</h2>
              <p>Everything is set! You have successfully paid the adoption fee for <b>{pet.name}</b>.</p>
              <div className="receipt-summary">
                <p>Amount Paid: <span>$150.00</span></p>
                <p>Status: <span className="status-success">Confirmed</span></p>
              </div>
              <p className="success-note">We've sent a receipt and the next steps to <b>{email}</b>.</p>
              <button className="adopt-submit-btn" onClick={() => navigate('/pets')}>
                Return to Gallery
              </button>
            </div>
          )}

          {/* Popups for error only */}
          {ErrPopup && (
            <div className="popup">
              <div className="popup-content">
                <h4>Oops!... Connection Error.</h4>
              </div>
              <button onClick={(e) => (setErrPopup(!ErrPopup))} className="close-btn">
                Close <i className="fa fa-times"></i>
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default AdoptForm;
