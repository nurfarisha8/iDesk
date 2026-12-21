import logo from "../assets/logo-mark.png";
import "./Brand.css";

export default function Brand({ size = 40, onDark = false }) {
  return (
    <span className={onDark ? "brand on-dark" : "brand"}>
      <img
        className="brand-mark"
        src={logo}
        alt="iDesk logo"
        style={{
          height: size + 12,
          width: "auto",
          objectFit: "contain",
        }}
      />

      <span className="brand-text">
        <b>i</b>Desk
      </span>
    </span>
  );
}