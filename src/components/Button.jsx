function Button({ onClick, text }) {
    return (
      <button className="button-style" onClick={onClick}>
        {text}
      </button>
    );
  }

export default Button;