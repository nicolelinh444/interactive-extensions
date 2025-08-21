import { useState } from "react";
import Card from "../components/Card.jsx";
import data from "../data.js";
import Button from "../components/Button.jsx";

export default function Home() {
  const [cards, setCards] = useState(data);
  const [filters, setFilters] = useState("all");

  function handleRemove(id) {
    setCards((prev) => prev.filter((card) => card.id !== id));
  }

  function updateisActive(id, newisActive) {
    const updateDataSet = cards.map((item) =>
      item.id === id ? { ...item, isActive: newisActive } : item
    );
    setCards(updateDataSet);
  }

  function filterCards(cards, filters) {
    return filters === "all"
      ? cards
      : filters === "active"
      ? cards.filter((card) => card.isActive)
      : cards.filter((card) => !card.isActive);
  }

  return (
    <>
      <div className="header">
        <h2>Extensions</h2>
      </div>
      <div className="filter-header">
        <h1>Extensions List</h1>
        <span className="filter-buttons">
          <Button onClick={() => setFilters("all")} text="All" />
          <Button onClick={() => setFilters("active")} text="Active" />
          <Button onClick={() => setFilters("inactive")} text="Inactive" />
        </span>
      </div>
      <div className="card-list">
        {filterCards(cards, filters).map((extensions) => (
          <Card
            key={extensions.id}
            extensions={extensions}
            onRemove={() => handleRemove(extensions.id)}
            updateItem={updateisActive}
          />
        ))}
      </div>
    </>
  );
}
