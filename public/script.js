// Booking link for every "Book a call" button. Change it here; the href in index.html
// is only a fallback for visitors without JavaScript.
const BOOKING_URL = "https://calendly.com/emanuel-ypgh/30min";

document.querySelectorAll("[data-booking]").forEach((link) => {
  link.href = BOOKING_URL;
});

// Pod toggle. Both pods live on this page; the hash (#growth-pods or #build-pods)
// picks which one is shown, so each pod still has its own shareable link.
const pods = [...document.querySelectorAll("[data-pod]")];
const podLinks = [...document.querySelectorAll("[data-pod-link]")];

function showPod(id, scroll) {
  const active = pods.find((pod) => pod.id === id) || pods[0];
  pods.forEach((pod) => {
    pod.hidden = pod !== active;
  });
  podLinks.forEach((link) => {
    if (link.dataset.podLink === active.id) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
  document.title = active.dataset.title;
  if (scroll) window.scrollTo({ top: 0, behavior: "instant" });
}

// Any link to a pod's hash switches pods in place, without the browser's own jump
// to the anchor.
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  const id = link && link.getAttribute("href").slice(1);
  if (!id || !pods.some((pod) => pod.id === id)) return;
  event.preventDefault();
  if (location.hash !== "#" + id) history.pushState(null, "", "#" + id);
  showPod(id, true);
});

const podFromHash = () => showPod(location.hash.slice(1), false);
podFromHash();
// Back/forward and direct links: let the browser finish its anchor jump, then
// return to the top of the pod.
const toTop = () => setTimeout(() => window.scrollTo({ top: 0, behavior: "instant" }), 0);
window.addEventListener("hashchange", () => { podFromHash(); toTop(); });
if (pods.some((pod) => "#" + pod.id === location.hash)) window.addEventListener("load", toTop);

// Fade sections in as they scroll into view. Only sections that start below the
// fold are hidden, so nothing visible on load is delayed.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px" }
  );

  document.querySelectorAll(".pod:not([hidden]) > section").forEach((section) => {
    if (section.getBoundingClientRect().top > window.innerHeight) {
      section.classList.add("reveal");
      observer.observe(section);
    }
  });
}
