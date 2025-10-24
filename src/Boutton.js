import "./styls.css";
export default function Boutton({titel}) {
  return (
    <div className="div_btn">
      <button className="btn">{titel}</button>
    </div>
  );
}
