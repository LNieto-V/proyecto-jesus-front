const API_BASE = (window.__ESSMAR_CONFIG__ && window.__ESSMAR_CONFIG__.API_BASE_URL) || "http://127.0.0.1:8000";

async function apiGet(path){
  const res = await fetch(`${API_BASE}${path}`);
  if(!res.ok) throw new Error(await res.text());
  return res.json();
}

async function apiPost(path, data){
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if(!res.ok) throw new Error(await res.text());
  return res.json();
}

async function apiPatch(path, data){
  const res = await fetch(`${API_BASE}${path}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if(!res.ok) throw new Error(await res.text());
  return res.json();
}

async function apiUpload(path, file, field = "photo"){
  const fd = new FormData();
  fd.append(field, file);
  const res = await fetch(`${API_BASE}${path}`, { method: "POST", body: fd });
  if(!res.ok) throw new Error(await res.text());
  return res.json();
}
