const lang = localStorage.getItem("sharkbite_lang") || "en";

const en = document.getElementById("content-en");
const es = document.getElementById("content-es");

// viejo: intenté con display toggle manual
if (lang === "es") {
  en.style.display = "none";
  es.style.display = "block";
} else {
  en.style.display = "block";
  es.style.display = "none";
}
// console.log("pr loaded");