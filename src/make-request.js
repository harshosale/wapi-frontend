import axios from "axios";

export default async function makeRequest({
  payload,
  method,
  url,
  data,
  token,
}) {
  let headers = {
    Authorization: `Bearer ${token}`,
  };
  return await axios({
    baseURL: `http://localhost:8888`,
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
      return r?.data;
    });
}
