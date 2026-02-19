import "../styles/Car.css";

export default function Car({ position, type }) {
  return (
    <div
      className={`car ${type}`}
      style={{ left: `${position}%` }}
    >
      {type === "car1" ? "🚗" : "🚙"}
    </div>
  );
}

