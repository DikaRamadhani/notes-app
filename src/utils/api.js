const BASE_URL = 'https://notes-api.dicoding.dev/v1';

function getAccessToken() {
  return localStorage.getItem('accessToken');
}

function putAccessToken(accessToken) {
  localStorage.setItem('accessToken', accessToken);
}

function removeAccessToken() {
  localStorage.removeItem('accessToken');
}

async function fetchWithAuth(url, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  const token = getAccessToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const response = await fetch(`${BASE_URL}${url}`, { ...options, headers });
  return response.json();
}

async function register({ name, email, password }) {
  const response = await fetch(`${BASE_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });
  return response.json();
}

async function login({ email, password }) {
  const response = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return response.json();
}

async function getUserLoggedIn() {
  return fetchWithAuth('/users/me');
}

async function addNote({ title, body }) {
  return fetchWithAuth('/notes', {
    method: 'POST',
    body: JSON.stringify({ title, body }),
  });
}

async function getActiveNotes() {
  return fetchWithAuth('/notes');
}

async function getArchivedNotes() {
  return fetchWithAuth('/notes/archived');
}

async function getNote(id) {
  return fetchWithAuth(`/notes/${id}`);
}

async function deleteNote(id) {
  return fetchWithAuth(`/notes/${id}`, { method: 'DELETE' });
}

async function archiveNote(id) {
  return fetchWithAuth(`/notes/${id}/archive`, { method: 'POST' });
}

async function unarchiveNote(id) {
  return fetchWithAuth(`/notes/${id}/unarchive`, { method: 'POST' });
}

export {
  getAccessToken,
  putAccessToken,
  removeAccessToken,
  register,
  login,
  getUserLoggedIn,
  addNote,
  getActiveNotes,
  getArchivedNotes,
  getNote,
  deleteNote,
  archiveNote,
  unarchiveNote,
};
