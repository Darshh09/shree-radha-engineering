// ===== EDIT THIS: WhatsApp number with country code, no + or spaces =====
const WHATSAPP_NUMBER = "910000000000";

// Year
document.getElementById("yr").textContent = new Date().getFullYear();

// Nav background on scroll
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Mobile menu
const btn = document.getElementById("menuBtn");
const links = document.getElementById("links");
btn.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  nav.classList.toggle("menu-open", open);
  btn.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  links.classList.remove("open"); nav.classList.remove("menu-open"); btn.setAttribute("aria-expanded", false);
}));

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 80 + "ms";
  io.observe(el);
});

// Gallery: remove figures whose photo is missing
const gallery = document.getElementById("gallery");
const checkEmpty = () => { document.getElementById("galleryEmpty").hidden = gallery.children.length > 0; };
gallery.querySelectorAll("img").forEach(img => {
  const drop = () => { img.closest("figure").remove(); checkEmpty(); };
  if (img.complete && img.naturalWidth === 0) drop(); else img.addEventListener("error", drop);
});

// Enquiry form -> WhatsApp message
document.getElementById("enquiry").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = [
    "New enquiry — Shree Radha Engineering website",
    `Name: ${f.get("name")}`,
    f.get("company") && `Company: ${f.get("company")}`,
    `Phone: ${f.get("phone")}`,
    f.get("location") && `Location: ${f.get("location")}`,
    `Service: ${f.get("service")}`,
    f.get("details") && `Details: ${f.get("details")}`,
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
});
