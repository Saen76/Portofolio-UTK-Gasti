// tanggal ala kalender game dan tahun footer
const d = new Date();
document.getElementById("tgl").textContent = String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0");
document.getElementById("year").textContent = d.getFullYear();

// menu aktif mengikuti bagian yang sedang dilihat
const links = document.querySelectorAll(".menu a");
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));

// bar skill terisi saat terlihat
const fill = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.style.width = e.target.dataset.w + "%"; fill.unobserve(e.target); } });
}, { threshold: 0.6 });
document.querySelectorAll(".bar i").forEach((i) => fill.observe(i));
