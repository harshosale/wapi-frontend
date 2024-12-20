import { Route, Routes, useNavigate } from "react-router-dom";
import Templates from "./templates/templates";
import Template from "./templates/template";
import Financials from "./financials/financials";
import Analytics from "./analytics/analytics";
import Profile from "./profile/profile";
import Nav from "./nav";
import Home from "./home";
import { useEffect } from "react";
import Auth from "./auth/auth";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "./api";
import Cred from "./creds/cred";

export default function Wapi() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { token } = useSelector((state) => state.token) || {};

  const routeToLogin = () => {
    dispatch({
      type: "TOKEN",
      payload: { token: undefined },
    });
    localStorage.removeItem("TOKEN");
    navigate("/");
  };

  useEffect(() => {
    (async () => {
      if (![null, undefined, ""].includes(token)) {
        let resp = await getUser({ token });
        if (resp?.status === 200)
          dispatch({
            type: "USER",
            payload: resp?.data,
          });
      }
    })();
  }, [token]);

  useEffect(() => {
    dispatch({
      type: "TOKEN",
      payload: { token: localStorage.getItem("TOKEN") },
    });
  }, []);

  const loggedUser = (Comp) => {
    return token ? <Comp routeToLogin={routeToLogin} /> : <Auth />;
  };
  return (
    <>
      <Nav token={token} />
      <Routes>
        <Route path="/" element={loggedUser(Home)} />
        <Route path="/templates" element={loggedUser(Templates)} />
        <Route path="/templates/:id" element={loggedUser(Template)} />
        <Route path="/financials" element={loggedUser(Financials)} />
        <Route path="/analytics" element={loggedUser(Analytics)} />
        <Route path="/profile" element={loggedUser(Profile)} />
        <Route path="/creds" element={loggedUser(Cred)} />
      </Routes>
    </>
  );
}
