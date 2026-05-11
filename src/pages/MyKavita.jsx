import React, { useEffect, useState } from "react";
import KavitaCard from "../components/KavitaCard";

function MyKavita() {

  const [kavitaList, setKavitaList] = useState([]);
  const [selectedTitle, setSelectedTitle] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedKavita, setSelectedKavita] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("kavita")) || [];
    setKavitaList(data);
  }, []);

  const deleteKavita = (id) => {

    const updated = kavitaList.filter((kavita) => kavita.id !== id);

    setKavitaList(updated);

    localStorage.setItem("kavita", JSON.stringify(updated));
  };

  const filteredKavita = kavitaList.filter((kavita) => {

    if (selectedTitle === "") {
      return false;
    }

    if (selectedTitle === "all") {

      if (category === "All") {
        return true;
      }

      return kavita.category === category;
    }

    return kavita.title === selectedTitle &&
      (category === "All" || kavita.category === category);

  });

  return (
    <div className="container">

      {/* SHOW KAVITA LIST */}

      {selectedKavita === null && (

        <>
          <h1 className="kavita-title">My Kavita Collection</h1>

          <div className="search-filter">

            <select
              value={selectedTitle}
              onChange={(e) => setSelectedTitle(e.target.value)}
            >

              <option value="">Select Kavita</option>
              <option value="all">All Kavita</option>
              <option value="तुझ्यात आनंद">तुझ्यात आनंद</option>
              <option value="राधा-कृष्ण प्रेम">राधा-कृष्ण प्रेम</option>
              <option value="प्रेम">प्रेम</option>
              <option value="तुझी आठवण">तुझी आठवण</option>
              <option value="खोटी आशा">खोटी आशा</option>
              <option value="मनाचा प्रश्न">मनाचा प्रश्न</option>
              <option value="मैत्री">मैत्री</option>
              <option value="आयुष्याचं पुस्तक">आयुष्याचं पुस्तक</option>

            </select>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Love">Love</option>
              <option value="Sad">Sad</option>
              <option value="Friendship">Friendship</option>
              <option value="Motivation">Motivation</option>
              <option value="Life">Life</option>
            </select>

          </div>

          <div className="kavita-list">

            {filteredKavita.map((kavita) => (
              <KavitaCard
                key={kavita.id}
                kavita={kavita}
                deleteKavita={deleteKavita}
                setSelectedKavita={setSelectedKavita}
              />
            ))}

          </div>

        </>
      )}

      {/* SHOW FULL KAVITA */}

      {selectedKavita && (

        <div className="full-kavita">

          <h2>{selectedKavita.title}</h2>

          <p>{selectedKavita.content}</p>

          <button
            onClick={() => setSelectedKavita(null)}
          >
            Back
          </button>

        </div>

      )}

    </div>
  );
}

export default MyKavita;