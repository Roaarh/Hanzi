import { useState } from "react";
import "../styles/Reservation.css";
import Navbar from "../components/Navbar";
import axios from "axios";


const API_URL = "https://hanzi-1.onrender.com";


function Reservations() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: ""
  });


  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();


    setLoading(true);
    setMessage("");
    setError("");


    try {
      const response = await axios.post(
        `${API_URL}/api/reservations`,
        {
          name: form.name,
          phone: form.phone,
          reservation_date: form.date,
          reservation_time: form.time,
          guests: parseInt(form.guests, 10)
        }
      );


      setMessage(
        `Reservation confirmed. Reference: ${response.data.reservationId}`
      );


      setForm({
        name: "",
        phone: "",
        date: "",
        time: "",
        guests: ""
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Reservation failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="reservation-page">
      <Navbar />


      <div className="reservation-overlay">
        <div className="reservation-box">
          <div className="reservation-header">
            <p className="reservation-eyebrow">Hànzì Shífǔ</p>


            <h1 className="reservation-title">Make a Reservation</h1>


            <p className="reservation-subtitle">
              Reserve your table for an unforgettable dining experience.
            </p>
          </div>


          {message && (
            <p className="reservation-message">{message}</p>
          )}


          {error && (
            <p className="reservation-error">{error}</p>
          )}


          <form className="reservation-form" onSubmit={handleSubmit}>
            <div className="reservation-field">
              <label htmlFor="name">Full Name</label>


              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>


            <div className="reservation-field">
              <label htmlFor="phone">Phone Number</label>


              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
              />
            </div>


            <div className="reservation-row">
              <div className="reservation-field">
                <label htmlFor="date">Date</label>


                <input
                  id="date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>


              <div className="reservation-field">
                <label htmlFor="time">Time</label>


                <input
                  id="time"
                  name="time"
                  type="time"
                  value={form.time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>


            <div className="reservation-field">
              <label htmlFor="guests">Number of Guests</label>


              <input
                id="guests"
                name="guests"
                type="number"
                value={form.guests}
                onChange={handleChange}
                placeholder="Select number of guests"
                min="1"
                max="10"
                required
              />
            </div>


            <button
              type="submit"
              className="reservation-confirm"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Confirm Reservation"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}


export default Reservations;