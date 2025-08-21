import Toggle from "./Toggle";
import Button from "./Button";

function Card({ extensions, onRemove, updateItem }) {
  const { logo, name, description, isActive, id } = extensions;

  const handleChange = (nextChecked) => {
    updateItem(id, nextChecked);
  };

  return (
    <div className="card-container">
      <span className="card-grid">
      <img className="logo" src={logo} alt={`${name} logo`} />
      <span className="card-text">
        <h3>{name}</h3>
      <p>{description}</p>
      </span>
      </span>
      <span className="button-toggle">
      <Button onClick={onRemove} text="Remove" />
      <Toggle handleChange={handleChange} isActive={isActive} />
      </span>
    </div>
  );
}

export default Card;
