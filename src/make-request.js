import axios from "axios";
import { APP_VARIABLES } from "./constants";

export default async function makeRequest({
  payload,
  method,
  url,
  data,
  token,
  routeToLogin,
}) {
  let headers = {
    Authorization: `Bearer ${token}`,
  };
  return await axios({
    baseURL: APP_VARIABLES.baseURL,
    timeout: 20000,
    headers,
    cancelToken: axios.CancelToken.source().token,
    method,
    url,
    params: payload,
    data,
  })
    .then((r) => {
      return r?.data;
    })
    .catch((r) => {
      if (routeToLogin && r?.status === 401) routeToLogin();
      if (r?.status === 400) alert(r?.response?.data?.detail);

      return r?.response;
    });
}
