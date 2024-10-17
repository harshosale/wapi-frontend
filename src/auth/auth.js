import { useState } from "react";
import { createUser, getUser, logUser } from "../api";
import tick from "../assets/CheckCircle.svg";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

export default function Auth({ routeToLogin }) {
  const { token } = useSelector((state) => state.token) || {};

  const [data, setData] = useState();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return (
    <div
      style={{
        padding: "100px",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
      }}
    >
      <div
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <div
          style={{
            fontWeight: "600",
            fontSize: "larger",
            paddingBottom: "20px",
          }}
        >
          Whatsapp API
        </div>
        <div>
          {[
            "Automate whatsapp messages",
            "Affordable Pricing",
            "With templating Support",
            "24/7 support",
          ].map((val) => (
            <div
              style={{
                alignItems: "center",
                display: "flex",
                paddingBottom: "10px",
                paddingTop: "10px",
              }}
              key={val}
            >
              <img src={tick} alt={val} />
              {val}
            </div>
          ))}
        </div>
      </div>
      <Form
        setData={setData}
        data={data}
        token={token}
        navigate={navigate}
        dispatch={dispatch}
        mode="sign_in"
      />
    </div>
  );
}

const Form = ({
  setData,
  data,
  token,
  navigate,
  dispatch,
  mode = "sign_in",
}) => {
  const isSignIn = mode === "sign_in";
  return (
    <div
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "#f6f6f6",
          borderRadius: 20,
          justifyContent: "center",
          display: "flex",
          flexDirection: "column",
          padding: "20px",
        }}
      >
        {(isSignIn
          ? []
          : [
              {
                label: "Name",
                key: "name",
                placeholder: "Enter Your Name",
              },
              {
                label: "Mobile Number",
                key: "mobile_number",
                placeholder: "Enter Your Whatsapp Number (+91)",
              },
            ]
        )
          .concat([
            {
              label: "Email",
              key: "email",
              type: "email",
              placeholder: "Enter Your Business Email",
            },
            {
              label: "Password",
              key: "password",
              type: "password",
              placeholder: "Enter Your Account Password",
            },
          ])
          .map(({ label, key, placeholder, type }) => (
            <div
              style={{
                padding: "4px",
              }}
              key={label}
            >
              <div
                style={{
                  fontWeight: "600",
                  fontSize: "large",
                  paddingBottom: "8px",
                  paddingTop: "8px",
                }}
              >
                {label}
              </div>

              <input
                style={{
                  fontSize: "large",
                  padding: "4px",
                  minWidth: "60%",
                  borderRadius: 4,
                }}
                type={type}
                value={data?.[key]}
                placeholder={placeholder}
                onChange={(e) => {
                  let val = e.target.value;
                  if (
                    key === "mobile_number" &&
                    !val.includes("+") &&
                    val !== ""
                  ) {
                    val = `+${91}${val}`;
                  }
                  setData((p) => ({ ...p, [key]: val }));
                }}
              />
            </div>
          ))}
        <div
          style={{
            justifyContent: "center",
            display: "flex",
            paddingBottom: "8px",
            paddingTop: "8px",
          }}
        >
          <button
            style={{
              fontSize: "larger",
              width: "fit-content",
              padding: "10px",
              borderRadius: 8,
            }}
            onClick={async () => {
              let access_token, resp;
              if (isSignIn) {
                resp = await logUser({
                  data: {
                    email: data.email,
                    password: data.password,
                  },
                });
              } else {
                resp = await createUser({
                  data: {
                    name: data.name,
                    email: data.email,
                    password: data.password,
                    country_code: data.mobile_number.slice(1, 3),
                    mobile_number: data.mobile_number.slice(3),
                  },
                  token,
                });
              }
              if ([200, 201].includes(resp?.status)) {
                access_token = resp?.data?.access_token;

                localStorage.setItem("TOKEN", String(access_token));
                dispatch({
                  type: "TOKEN",
                  payload: { token: String(access_token) },
                });
                let user = await getUser({ token: String(access_token) });
                dispatch({
                  type: "USER",
                  payload: user,
                });
                navigate("/templates");
              }
            }}
          >
            Start Now
          </button>
        </div>
      </div>
    </div>
  );
};
