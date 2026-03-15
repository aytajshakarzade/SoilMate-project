/**
 * SoilMate – app.js
 * Navigation, sidebar, header, toast system, global helpers
 */

// ── Sidebar Toggle ──────────────────────────────────────────
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const toggler = document.getElementById('sidebar-toggle');

function openSidebar() {
  sidebar?.classList.add('open');
  overlay?.classList.add('active');
}
function closeSidebar() {
  sidebar?.classList.remove('open');
  overlay?.classList.remove('active');
}
toggler?.addEventListener('click', () => {
  sidebar?.classList.contains('open') ? closeSidebar() : openSidebar();
});
overlay?.addEventListener('click', closeSidebar);

// ── Active Nav Item ─────────────────────────────────────────
(function() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-item[data-page]').forEach(el => {
    if (el.dataset.page === current) el.classList.add('active');
  });
})();

// ── Toast System ────────────────────────────────────────────
const toastContainer = document.getElementById('toast-container');

const ICONS = {
  success: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22C55E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  danger:  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 22 20 2 20"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  warning: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  info:    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
};

window.showToast = function(title, msg = '', type = 'info', duration = 4500) {
  if (!toastContainer) return;
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${ICONS[type] || ICONS.info}</span>
    <div class="toast-body">
      <div class="toast-title">${title}</div>
      ${msg ? `<div class="toast-msg">${msg}</div>` : ''}
    </div>
    <button class="toast-close" onclick="removeToast(this.parentElement)">✕</button>
  `;
  toastContainer.appendChild(toast);
  setTimeout(() => removeToast(toast), duration);
};

window.removeToast = function(el) {
  if (!el) return;
  el.classList.add('removing');
  setTimeout(() => el.remove(), 250);
};

// ── Time & Live Clock ────────────────────────────────────────
function updateClock() {
  const el = document.getElementById('live-clock');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}
updateClock();
setInterval(updateClock, 1000);

// ── Robot Status Mock ────────────────────────────────────────
const robotState = {
  online: true,
  battery: 72,
  speed: 0.35,
  lat: 40.4093,
  lon: 49.8671,
  mode: 'autonomous',
};

window.getRobotState = () => robotState;

// Slowly fluctuate battery / speed for realism
setInterval(() => {
  robotState.battery = Math.max(10, Math.min(100, robotState.battery - 0.1));
  robotState.speed = parseFloat((0.2 + Math.random() * 0.4).toFixed(2));
  document.querySelectorAll('[data-live="battery"]').forEach(el => {
    el.textContent = Math.round(robotState.battery) + '%';
  });
  document.querySelectorAll('[data-live="speed"]').forEach(el => {
    el.textContent = robotState.speed + ' m/s';
  });
}, 3000);

// ── Formatters ───────────────────────────────────────────────
window.fmt = {
  moisture: v => v.toFixed(1) + ' %',
  pH:       v => v.toFixed(2),
  EC:       v => v.toFixed(2) + ' dS/m',
  NDVI:     v => v.toFixed(3),
};
