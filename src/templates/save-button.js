import { useNavigate } from "react-router-dom";
import { createTemplate, updateTemplate } from "../api";
import Button from "../button";
import { useSelector } from "react-redux";

export default function SaveButton({
  id,
  template,
  setErrors,
  fetching,
  setFetching,
}) {
  const navigate = useNavigate();

  const { token } = useSelector((state) => state.token) || {};

  return (
    <Button
      disabled={fetching}
      onClick={async () => {
        let resp;
        if (template) {
          if ((template?.name || undefined) === undefined)
            setErrors({ name: "Name is required" });
          else if (!/^\w+$/.test(template.name))
            setErrors({
              name: "Name should only contain alphabets and underscrores",
            });
          else if ((template?.content || undefined) === undefined)
            setErrors({ content: "Content is required" });
          else if (id === "new") {
            setFetching(true);
            resp = await createTemplate({ template, token });
            setFetching(false);
          } else {
            setFetching(true);
            resp = await updateTemplate({ id, template, token });
            setFetching(false);
          }
          if ([201, 202].includes(resp?.status)) navigate(-1);
        }
      }}
    >
      Save
    </Button>
  );
}
