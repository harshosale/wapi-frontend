import Button from "../button";
import deleteIcon from "../assets/delete.svg";
import { activateTemplate, deleteTemplate } from "../api";
import { useSelector } from "react-redux";

export default function DeleteButton({ id, fetchData, status }) {
  const { token } = useSelector((state) => state.token) || {};

  return (
    <Button
      onClick={async () => {
        if (status) {
          await deleteTemplate({ id, token });
        } else {
          await activateTemplate({ id, token });
        }
        fetchData();
      }}
    >
      {status ? (
        <img src={deleteIcon} alt="delete" style={{ width: 20, height: 20 }} />
      ) : (
        "activate"
      )}
    </Button>
  );
}
