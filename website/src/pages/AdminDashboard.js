import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Admin-panel.css";


const API_URL = "https://hanzi-1.onrender.com";


export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalReservations: 0
  });


  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsResponse, reservationsResponse] = await Promise.all([
          axios.get(`${API_URL}/api/admin/stats`),
          axios.get(`${API_URL}/api/admin/reservations`)
        ]);


        setStats(statsResponse.data);
        setReservations(reservationsResponse.data.reservations.slice(0, 5));
        setLoading(false);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to load admin dashboard."
        );
        setLoading(false);
      }
    };


    fetchData();
  }, []);


  if (loading) {
    return (
      <div className="admin-section">
        <h2 className="admin-section-title">Loading...</h2>
      </div>
    );
  }


  return (
    <>
      {error && (
        <section className="admin-section">
          <p className="admin-error">{error}</p>
        </section>
      )}


      <section className="admin-stats-grid">
        <div className="admin-stat-card">
          <span className="admin-stat-label">Reservations</span>
          <span className="admin-stat-value">
            {stats.totalReservations}
          </span>
        </div>
      </section>


      <section className="admin-section">
        <h2 className="admin-section-title">Latest Reservations</h2>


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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}