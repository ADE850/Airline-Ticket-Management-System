import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchForm() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    // navigate to results with query params
    const q = new URLSearchParams({ from, to, date }).toString();
    navigate(`/results?${q}`);
  };

  return (
    <form className="card p-3" onSubmit={handleSearch} style={{ maxWidth: 900 }}>
      <div className="row g-2 align-items-end">
        <div className="col-md-3">
          <label className="form-label small">From</label>
          <input className="form-control" value={from} onChange={e => setFrom(e.target.value)} placeholder="City or airport" />
        </div>
        <div className="col-md-3">
          <label className="form-label small">To</label>
          <input className="form-control" value={to} onChange={e => setTo(e.target.value)} placeholder="City or airport" />
        </div>
        <div className="col-md-3">
          <label className="form-label small">Date</label>
          <input className="form-control" type="date" value={date} onChange={e => setDate(e.target.value)} />
        </div>
        <div className="col-md-3">
          <button className="btn btn-primary w-100">Search</button>
        </div>
      </div>
    </form>
  );
}
