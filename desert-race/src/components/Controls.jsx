import "../styles/Controls.css";

export default function Controls({ onMove, disabled }) {
  return (
    <div className="controls">
      <button disabled={disabled} onClick={() => onMove(1)}>
        Player 1 TAP
      </button>

      <button disabled={disabled} onClick={() => onMove(2)}>
        Player 2 TAP
      </button>
    </div>
  );
}
