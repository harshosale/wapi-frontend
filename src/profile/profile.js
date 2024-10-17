import { useEffect, useState } from "react";
import { generateQr, getQr, getUser, logOutQr } from "../api";
import logSuccess from "../assets/CheckCircle.svg";
import logFail from "../assets/XCircle.svg";
import { useDispatch, useSelector } from "react-redux";

export default function Profile({ routeToLogin }) {
  const { token } = useSelector((state) => state.token) || {};
  const dispatch = useDispatch();

  const [user, setUser] = useState();
  const [qr, setQr] = useState();
  const [fetching, setFetching] = useState(false);
  const [pinging, setPinging] = useState(false);

  const fetchQR = async () => {
    let resp = await getQr({ token, routeToLogin });
    if (resp?.status === 200) setQr(resp?.data);
  };

  useEffect(() => {
    if (qr?.logged) clearInterval();
  }, [qr]);

  useEffect(() => {
    (async () => {
      setFetching(true);
      let resp = await getUser({ token, routeToLogin });
      if (resp?.status === 200) setUser(resp?.data);
      await fetchQR();
      setFetching(false);
    })();
  }, []);

  const { name, email, country_code, mobile_number } = user || {};

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: "20px",
      }}
    >
      <div>
        {[
          {
            label: "Name",
            value: name,
          },
          {
            label: "Email",
            value: email,
          },
          {
            label: "Mobile Number",
            value: `+${country_code}${mobile_number}`,
          },
          {
            label: "Whatsapp Logged In",
            value: (
              <div
                style={{
                  alignItems: "center",
                  display: "flex",
                }}
              >
                <img
                  src={qr?.logged ? logSuccess : logFail}
                  style={{
                    width: "30px",
                    height: "30px",
                    paddingRight: "30px",
                  }}
                  alt={qr?.logged ? "Logged In" : "Logged Out"}
                />
                {qr?.logged ? (
                  <button
                    onClick={async () => {
                      setFetching(true);
                      let resp = await logOutQr({ token, routeToLogin });
                      if (resp?.status === 204) {
                        await fetchQR();
                      }
                      setFetching(false);
                    }}
                    disabled={fetching}
                  >
                    Log Out
                  </button>
                ) : (
                  <button
                    onClick={async () => {
                      setFetching(true);
                      let resp = await generateQr({ token, routeToLogin });
                      setFetching(false);
                      if (resp?.status === 201) {
                        const intervalId = setInterval(() => {
                          setPinging(true);
                          fetchQR();
                        }, [1000]);
                        setTimeout(() => {
                          clearInterval(intervalId);
                          setPinging(false);
                        }, [60000]);
                      }
                    }}
                    disabled={fetching || pinging}
                  >
                    Log In Now
                  </button>
                )}
              </div>
            ),
          },
          {
            label: "Account",
            value: (
              <button
                onClick={() => {
                  setFetching(true);
                  localStorage.removeItem("TOKEN");
                  dispatch({
                    type: "TOKEN",
                    payload: {},
                  });
                  setFetching(false);
                }}
                disabled={fetching}
              >
                Log Out
              </button>
            ),
          },
        ].map(({ label, value }) => (
          <RowComp key={label} value={value} label={label} />
        ))}
      </div>
      {!qr?.logged && qr?.content?.split("\n").length > 30 && (
        <pre style={{ padding: "20px" }}>{qr?.content}</pre>
      )}
    </div>
  );
}

const RowComp = ({ value, label }) => {
  return (
    <div style={{ padding: "20px" }}>
      <div style={{ fontWeight: "600", fontSize: "large" }}>{label}</div>
      <div style={{ color: "#667085", fontWeight: "600", padding: "8px" }}>
        {value}
      </div>
    </div>
  );
};
