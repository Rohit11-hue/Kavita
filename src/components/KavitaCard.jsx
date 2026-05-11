import React from "react";

function KavitaCard({ kavita, deleteKavita, setSelectedKavita }) {

  return (
    <div className="kavita-card">

      <h2>{kavita.title}</h2>

      <p className="category">{kavita.category}</p>

      <p className="date">{kavita.date}</p>

      <p className="kavita-text">
        {kavita.content.substring(0,120)}...
      </p>

      <button
        className="read-btn"
        onClick={() => setSelectedKavita(kavita)}
      >
        Read More
      </button>

      <button
        className="delete-btn"
        onClick={() => deleteKavita(kavita.id)}
      >
        Delete
      </button>

    </div>
  );
}

export default KavitaCard;