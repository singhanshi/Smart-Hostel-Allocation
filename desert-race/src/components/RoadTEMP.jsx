import "../styles/Road.css";
import Car from "./Car";

export default function RoadTEMP({ car1, car2 }) {
  return (
    <div className="road">
      <div className="finish-line" />

      <Car position={car1} type="car1" />
      <Car position={car2} type="car2" />
    </div>
  );
}
