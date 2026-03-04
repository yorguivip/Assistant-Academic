const API_URL = "http://firts-project.test/api";

function getToken() {
    return localStorage.getItem("token");
}

async function apiFetch(endpoint, options = {}) {
    const headers = options.headers || {};
    headers["Content-Type"] = "application/json";

    const token = getToken();
    if (token) {
    headers["Authorization"] = "Bearer " + token;
}

    const response = await fetch(API_URL + endpoint, {
    ...options,
    headers
});

    if (!response.ok) {
    const error = await response.json();
    throw error;
}

    return response.json();
}