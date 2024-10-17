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
      return r;
    })
    .catch((r) => {
      if (routeToLogin && r?.status === 401) routeToLogin();
      if ([400, 422, 403, 500].includes(r?.status)) {
        if (typeof r?.response?.data?.detail == "string")
          alert(r?.response?.data?.detail);
        else
          alert(
            r?.response?.data?.detail
              ?.map((d) => `${d?.loc?.[1]} : ${d?.msg}`)
              ?.join("\n")
          );
      }

      return r?.response;
    });
}
