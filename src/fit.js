// Thumbnails never crop a design badly: when an image's shape is far from its frame's
// (a square post in a wide card, a wide banner in a 4:3 tile), show the whole image
// over a blurred copy of itself instead of cutting off its headline.
const SEL = '.cov img, .rel img, .pgal img';
function check(img) {
  if (!img.naturalWidth || !img.clientHeight) return;
  img.classList.remove('fit');
  const nr = img.naturalWidth / img.naturalHeight, fr = img.clientWidth / img.clientHeight;
  const off = Math.abs(Math.log(nr / fr)) > 0.12;
  img.classList.toggle('fit', off);
  const box = img.parentElement;
  if (off && getComputedStyle(img).position === 'absolute' && !box.querySelector(':scope > .fitbg')) {
    const bg = document.createElement('i'); bg.className = 'fitbg'; bg.setAttribute('aria-hidden', 'true');
    bg.style.backgroundImage = `url("${img.currentSrc || img.src}")`; box.insertBefore(bg, img);
  }
  box.querySelector(':scope > .fitbg')?.toggleAttribute('hidden', !off);
}
export function fitThumbs(root = document) {
  root.querySelectorAll(SEL).forEach((img) => { if (img.complete) check(img); else img.addEventListener('load', () => check(img), { once: true }); });
}
let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => document.querySelectorAll(SEL).forEach(check), 150); });
