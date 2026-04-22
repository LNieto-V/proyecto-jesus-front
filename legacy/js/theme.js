(function(){
  const btn = document.getElementById("themeToggle");
  function apply(theme){
    document.body.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
    if(btn){
      btn.textContent = theme === "dark" ? "☀️ Claro" : "🌙 Oscuro";
    }
  }
  const saved = localStorage.getItem("theme");
  apply(saved || "light");
  if(btn){
    btn.addEventListener("click", ()=>{
      apply(document.body.classList.contains("dark") ? "light" : "dark");
    });
  }
})();
