import { useNavigate } from "react-router-dom";
import { createTemplate, updateTemplate } from "../api";
import Button from "../button";
import { useSelector } from "react-redux";

export default function SaveButton({ id, template }) {
  const navigate = useNavigate();

  const { token } = useSelector((state) => state.token) || {};

  return (
    <Button
      onClick={async () => {
        if (template) {
          if (id === "new") {
            await createTemplate({ template, token });
          } else {
            await updateTemplate({ id, template, token });
          }
        }
        navigate(-1);
      }}
    >
      Save
    </Button>
  );
}
