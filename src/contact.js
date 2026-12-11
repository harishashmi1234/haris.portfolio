// Phone, WhatsApp and email as one row of large tap targets. Used on the contact page,
// at the end of case studies, in the footer and in the 3D studio's contact panel.
import { SITE } from './data.js';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = {
  tel: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 9.5c.3 2 2.5 4.2 4.5 4.5l1-1.2 1.8.9c-.3 1-1.2 1.6-2.3 1.4-3-.5-5.6-3.1-6.1-6.1-.2-1.1.4-2 1.4-2.3l.9 1.8z" fill="currentColor"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.8"/>',
};
const svg = (k) => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${ic[k]}</svg>`;

export const contactItems = () => [
  SITE.phone && { k: 'tel', label: 'Call', value: SITE.phone, href: `tel:${SITE.tel}` },
  SITE.whatsapp && { k: 'wa', label: 'WhatsApp', value: SITE.phone, href: SITE.whatsapp, ext: true },
  SITE.email && { k: 'mail', label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
].filter(Boolean);

export const contactRow = (cls = '') => `<ul class="ctrow ${cls}" aria-label="Contact details">${contactItems().map((x) =>
  `<li><a href="${esc(x.href)}"${x.ext ? ' target="_blank" rel="noopener"' : ''}>${svg(x.k)}<span><small>${x.label}</small><b>${esc(x.value)}</b></span></a><button type="button" class="ctcp" data-copy="${esc(x.value)}" aria-label="Copy ${x.label === 'Email' ? 'email address' : 'phone number'}">Copy</button></li>`).join('')}</ul>`;

// one listener for every copy button on the page
addEventListener('click', async (e) => {
  const b = e.target.closest?.('.ctcp'); if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; }
  catch { b.textContent = 'Select it'; }
  setTimeout(() => (b.textContent = 'Copy'), 1600);
});
