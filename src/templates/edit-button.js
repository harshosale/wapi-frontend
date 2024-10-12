import editIcon from "../assets/Pencil.svg";
import { Link } from "react-router-dom";

export default function EditButton({ id }) {
  return (
    <Link
      to={`/templates/${id}`}
      state={{ mode: "edit" }}
      style={{
        color: "#025ACE",
        cursor: "pointer",
        textDecoration: "none",
        paddingRight: "20px",
      }}
    >
      <img src={editIcon} alt="delete" style={{ width: 20, height: 20 }} />
    </Link>
  );
}
