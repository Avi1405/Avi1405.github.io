'use strict';

const root = document.documentElement;
const theme = document.querySelector('.theme');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');

function syncTheme() {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : systemTheme.matches;
  theme.setAttribute('aria-pressed', String(dark));
  theme.title = dark ? 'Use light mode' : 'Use dark mode';
  document.querySelector('meta[name="theme-color"]').content = dark ? '#101e30' : '#faf8f1';
}
syncTheme();
theme.hidden = false;
theme.addEventListener('click', () => {
  root.dataset.theme = theme.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
  syncTheme();
  try { localStorage.setItem('at-theme', root.dataset.theme); } catch {}
});
systemTheme.addEventListener('change', syncTheme);

const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
const tools = document.querySelector('.tools');
const mobileLayout = matchMedia('(max-width:640px)');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.hidden = false;
document.querySelector('.mast').classList.add('enhanced');
function syncNavigation() {
  const focusOnLink = nav.contains(document.activeElement);
  const focusOnMenu = document.activeElement === menu;
  setMenu(false);
  // Match keyboard traversal to the visible order at each breakpoint.
  if (mobileLayout.matches) {
    tools.after(nav);
    if (focusOnLink) menu.focus();
  } else {
    tools.before(nav);
    if (focusOnMenu) nav.querySelector('a').focus();
  }
}
syncNavigation();
mobileLayout.addEventListener('change', syncNavigation);
menu.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  setMenu(open);
  if (open) nav.querySelector('a').focus();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (nav.classList.contains('open') && !nav.contains(event.target) && !menu.contains(event.target)) {
    setMenu(false);
  }
});

const approval = document.getElementById('allow');
const result = document.querySelector('output');
function report(state, heading, message) {
  result.dataset.state = state;
  result.querySelector('strong').textContent = heading;
  result.querySelector('span').textContent = message;
}
function showPolicy() {
  if (approval.checked) report('allowed', 'Visible', 'The agent can now call orders_getOrder.');
  else report('hidden', 'Hidden', 'The agent can’t discover this operation.');
}
approval.addEventListener('change', showPolicy);
window.addEventListener('pageshow', showPolicy);
document.getElementById('run').addEventListener('click', () => {
  if (approval.checked) report('allowed', 'Allowed · 200 OK', 'Order A-100 · Shipped · $49.99');
  else report('blocked', 'Blocked by policy', 'No request reached the Orders API.');
});

const emailButton = document.querySelector('.email');
emailButton.hidden = false;
emailButton.addEventListener('click', () => {
  const address = ['antigen_backing.4s', 'icloud.com'].join('@');
  const link = document.createElement('a');
  link.href = 'mailto:' + address;
  link.className = 'email-link text-link';
  link.textContent = address;
  emailButton.replaceWith(link);
  link.focus();
});

// Keep development and private previews out of production analytics.
function loadProductionAnalytics() {
  if (location.origin !== 'https://avinashtomar.com') return;
  if (document.querySelector('script[data-cf-beacon], script[src^="https://static.cloudflareinsights.com/beacon.min.js"]')) return;
  const beacon = document.createElement('script');
  beacon.async = true;
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.dataset.cfBeacon = JSON.stringify({ token: '4cd3cb75cd994c8990a3264694175a2e' });
  document.head.append(beacon);
}
loadProductionAnalytics();
