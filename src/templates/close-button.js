import { Link } from "react-router-dom";

import crossIcon from "../assets/X.svg";

export default function CloseButton({ id }) {
  return (
    <Link style={{ cursor: "pointer" }} to="/templates">
      <img src={crossIcon} alt="Logo" style={{ width: 30, height: 30 }} />
    </Link>
  );
}
