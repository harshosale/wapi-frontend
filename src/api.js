import makeRequest from "./make-request";

export async function getUser({ token }) {
  return await makeRequest({ url: "/users", method: "GET", token });
}

export async function logUser({ data }) {
  return await makeRequest({ url: "/login", method: "POST", data });
}

export async function createUser({ data, token }) {
  return await makeRequest({ url: "/users", method: "POST", data, token });
}

export async function getQr({ token }) {
  return await makeRequest({ url: "/qrs", method: "GET", token });
}

export async function generateQr({ token }) {
  return await makeRequest({ url: "/qrs", method: "POST", token });
}

export async function sendMessage({ token, data }) {
  return await makeRequest({ url: "/messages", method: "POST", token, data });
}

export async function logOutQr({ token }) {
  return await makeRequest({ url: "/qrs", method: "DELETE", token });
}

export async function getTemplates({ token }) {
  return await makeRequest({ url: "/templates", method: "GET", token });
}

export async function getTemplate({ id, token }) {
  return await makeRequest({ url: `/templates/${id}`, method: "GET", token });
}

export async function deleteTemplate({ id, token }) {
  return await makeRequest({
    url: `/templates/${id}`,
    method: "DELETE",
    token,
  });
}

export async function activateTemplate({ id, token }) {
  return await makeRequest({
    url: `/templates/${id}/mark-active`,
    method: "PUT",
    data: { status: 1 },
    token,
  });
}

export async function updateTemplate({ id, template, token }) {
  return await makeRequest({
    url: `/templates/${id}`,
    method: "PUT",
    data: { ...template },
    token,
  });
}

export async function createTemplate({ template, token }) {
  return await makeRequest({
    url: "/templates",
    method: "POST",
    data: { ...template },
    token,
  });
}
