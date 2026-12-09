import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Admin-panel.css";


const API_URL = "https://hanzi-1.onrender.com";


export default function AdminReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/api/admin/reservations`
        );


        setReservations(response.data.reservations);
        setLoading(false);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to load reservations."
        );
        setLoading(false);
      }
    };


    fetchReservations();
  }, []);


  const deleteReservation = async (id) => {
    if (!window.confirm("Cancel this reservation?")) {
      return;
    }


    try {
      await axios.delete(
        `${API_URL}/api/admin/reservations/${id}`
      );


      setReservations(
        reservations.filter((reservation) => reservation.id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to cancel reservation."
      );
    }
  };


  if (loading) {
    return (
      <div className="admin-section">
        <h2 className="admin-section-title">Loading...</h2>
      </div>
    );
  }


  return (
    <section className="admin-section">
      <h2 className="admin-section-title">Reservations Management</h2>


      {error && <p className="admin-error">{error}</p>}


      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Phone</th>
              <th>Date</th>
              <th>Time</th>
              <th>Guests</th>
              <th>Actions</th>
            </tr>
          </thead>


          <tbody>
            {reservations.map((reservation) => (
              <tr key={reservation.id}>
                <td>{reservation.id}</td>
                <td>{reservation.name}</td>
                <td>{reservation.phone}</td>
                <td>{reservation.reservation_date}</td>
                <td>{reservation.reservation_time}</td>
                <td>{reservation.guests}</td>
                <td>
                  <button
                    onClick={() => deleteReservation(reservation.id)}
                    className="admin-small-btn danger"
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}