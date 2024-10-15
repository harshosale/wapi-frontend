import Button from "../button";
import { sendMessage } from "../api";
import { useSelector } from "react-redux";

export default function SendMessageButton({
  name,
  fetching,
  setFetching,
  data,
}) {
  const { token } = useSelector((state) => state.token) || {};
  const { country_code, mobile_number } =
    useSelector((state) => state.user) || {};

  return (
    <div style={{ paddingRight: "10px" }}>
      <Button
        onClick={async () => {
          setFetching(true);
          await sendMessage({
            token,
            data: {
              params: [{ phone: `${country_code}${mobile_number}`, data }],
              template: name,
            },
          });
          setFetching(false);
        }}
        disabled={fetching}
      >
        test message
      </Button>
    </div>
  );
}
