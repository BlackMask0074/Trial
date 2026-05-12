function toggleTheme(){
document.body.classList.toggle("light");
}
let views = localStorage.getItem("views") || 0;
views++;
localStorage.setItem("views", views);
document.getElementById("views").innerText = views;