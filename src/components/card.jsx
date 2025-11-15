
import Details from "./Details";

function Card(props) {
  const informations = {
    build_year: props.wonder.build_year,
    time_period: props.wonder.time_period,
    location: props.wonder.location,
  };

  // 🔹 Ouvre la page Wikipédia de la merveille
  const openWikipedia = (name) => {
    if (!name) return;
    const url = `https://fr.wikipedia.org/wiki/${encodeURIComponent(name)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // 🔹 Ouvre Google Maps à la position de la merveille
  const openGoogleMaps = (wonder) => {
    if (!wonder || !wonder.google_map) return;
    window.open(wonder.google_map, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="col">
      <div className="card" style={{ width: "18rem" }}>
        <img
          src={props.wonder.image}
          className="card-img-top"
          alt={props.wonder.name}
          width={100}
          height={300}
        />
        <div className="card-body">
          <h5 className="card-title">{props.wonder.name}</h5>
          <p className="card-text">{props.wonder.desc}</p>

          <Details informations={informations} />

          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <button
                type="button"
                className="btn btn-primary w-100"
                onClick={() => openWikipedia(props.wonder.name)}
              >
                Wikipédia
              </button>
            </li>

            <li className="list-group-item">
              <button
                type="button"
                className="btn btn-success w-100"
                onClick={() => openGoogleMaps(props.wonder)}
              >
                Google Maps
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Card;
