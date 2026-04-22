async function syncOffline(noticeEl){
  const items = await offlineAll();
  if(!items.length){
    if(noticeEl) noticeEl.textContent = "No hay datos pendientes.";
    return;
  }
  try{
    const payload = { items: items.map(x => ({ type: x.type, payload: x.payload })) };
    const res = await apiPost("/sync/batch", payload);
    await offlineClear();
    if(noticeEl) noticeEl.textContent = `✅ Sincronizado: ${res.count} operaciones.`;
  }catch(err){
    console.error(err);
    if(noticeEl) noticeEl.textContent = "❌ Error al sincronizar.";
  }
}

window.addEventListener("online", ()=>{
  const notice = document.getElementById("notice");
  if(notice) syncOffline(notice);
});
