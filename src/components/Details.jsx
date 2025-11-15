import React from "react";

function Details({ informations }) {
  if (!informations) return null;

  const { build_year, time_period, location } = informations;

  return (
    <ul className="list-group list-group-flush">
      <li className="list-group-item">Build year: {build_year}</li>
      <li className="list-group-item">Time period: {time_period}</li>
      <li className="list-group-item">Location: {location}</li>
    </ul>
  );
}

export default Details;
