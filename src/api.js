import makeRequest from "./make-request";

export async function getUser({ token, routeToLogin }) {
  return await makeRequest({
    url: "/users/",
    method: "GET",
    token,
    routeToLogin,
  });
}

export async function logUser({ data }) {
  return await makeRequest({
    url: "/login",
    method: "POST",
    data,
  });
}

export async function createUser({ data, token, routeToLogin }) {
  return await makeRequest({
    url: "/users/",
    method: "POST",
    data,
    token,
    routeToLogin,
  });
}

export async function getQr({ token, routeToLogin }) {
  return await makeRequest({ url: "/qrs/", method: "GET", token, routeToLogin });
}

export async function generateQr({ token, routeToLogin }) {
  return await makeRequest({
    url: "/qrs/",
    method: "POST",
    token,
    routeToLogin,
  });
}

export async function sendMessage({ token, data, routeToLogin }) {
  return await makeRequest({
    url: "/messages/",
    method: "POST",
    token,
    data,
    routeToLogin,
  });
}

export async function logOutQr({ token, routeToLogin }) {
  return await makeRequest({
    url: "/qrs/",
    method: "DELETE",
    token,
    routeToLogin,
  });
}

export async function getTemplates({ token, routeToLogin }) {
  return await makeRequest({
    url: "/templates/",
    method: "GET",
    token,
    routeToLogin,
  });
}

export async function getTemplate({ id, token, routeToLogin }) {
  return await makeRequest({
    url: `/templates/${id}`,
    method: "GET",
    token,
    routeToLogin,
  });
}

export async function deleteTemplate({ id, token, routeToLogin }) {
  return await makeRequest({
    url: `/templates/${id}`,
    method: "DELETE",
    token,
    routeToLogin,
  });
}

export async function activateTemplate({ id, token, routeToLogin }) {
  return await makeRequest({
    url: `/templates/${id}/mark-active`,
    method: "PUT",
    data: { status: 1 },
    token,
    routeToLogin,
  });
}

export async function updateTemplate({ id, template, token, routeToLogin }) {
  return await makeRequest({
    url: `/templates/${id}`,
    method: "PUT",
    data: { ...template },
    token,
    routeToLogin,
  });
}

export async function createTemplate({ template, token, routeToLogin }) {
  return await makeRequest({
    url: "/templates/",
    method: "POST",
    data: { ...template },
    token,
    routeToLogin,
  });
}

export async function uploadFile({ file, token, routeToLogin }) {
  const formData = new FormData();
  formData.append("file", file);
  return await makeRequest({
    url: "/files/",
    method: "POST",
    data: formData,
    token,
    routeToLogin,
  });
}

export async function getFile({ id, token, routeToLogin }) {
  return await makeRequest({
    url: `/files/${id}`,
    method: "GET",
    token,
    routeToLogin,
  });
}
