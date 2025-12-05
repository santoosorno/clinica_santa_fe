// script.js - demo interactions: reservations (localStorage) and login (localStorage)
document.getElementById('year').textContent = new Date().getFullYear();

const modal = document.getElementById('login-modal');
const btnLogin = document.getElementById('btn-login');
const closeLogin = document.getElementById('close-login');
const btnDemo = document.getElementById('btn-demo-login');

btnLogin.addEventListener('click', ()=> openModal());
btnDemo.addEventListener('click', ()=> demoLogin());

closeLogin.addEventListener('click', ()=> closeModal());
modal.addEventListener('click', (e)=> { if(e.target===modal) closeModal(); });

function openModal(){ modal.setAttribute('aria-hidden','false'); }
function closeModal(){ modal.setAttribute('aria-hidden','true'); }

document.getElementById('login-form').addEventListener('submit', function(e){
  e.preventDefault();
  const user = this.user.value.trim();
  const pass = this.pass.value;
  if(!user || !pass){ alert('Completa usuario y contraseña'); return; }
  // Save demo credentials (not secure) in localStorage
  localStorage.setItem('clinica_user', JSON.stringify({user,pass}));
  alert('Sesión iniciada (demo). Usuario guardado localmente.');
  closeModal();
  toggleReserveAccess();
});

function demoLogin(){
  // Pre-fill demo credentials and open modal
  const demo = {user:'demo', pass:'1234'};
  localStorage.setItem('clinica_user', JSON.stringify(demo));
  alert('Demo: credenciales guardadas. Usa Iniciar sesión para ver.');
  openModal();
  toggleReserveAccess();
}

// Reservations: store in localStorage
const form = document.getElementById('reserve-form');
const listEl = document.getElementById('reservas-list');

function loadReservas(){
  const arr = JSON.parse(localStorage.getItem('clinica_reservas')||'[]');
  if(arr.length===0){ listEl.innerHTML = '<p class="small">Aún no hay reservas.</p>'; return; }
  listEl.innerHTML = arr.map((r,i)=>`<div class="card"><strong>${r.name}</strong> — ${r.service} <br><span class="small">${r.datetime} · ${r.phone}</span></div>`).join('');
}
loadReservas();

form.addEventListener('submit', function(e){
  e.preventDefault();
  const fd = new FormData(form);
  const reserva = {
    name: fd.get('name'),
    phone: fd.get('phone'),
    datetime: fd.get('datetime'),
    service: fd.get('service')
  };
  const arr = JSON.parse(localStorage.getItem('clinica_reservas')||'[]');
  arr.push(reserva);
  localStorage.setItem('clinica_reservas', JSON.stringify(arr));
  form.reset();
  loadReservas();
  alert('Reserva guardada localmente. Recuerda: esto es un demo estático (sin backend).');
});

document.getElementById('view-reservas').addEventListener('click', loadReservas);



// --- Login required behavior: prevent reservation unless logged in ---
function isLoggedIn() {
  try { return !!localStorage.getItem('clinica_user'); } catch(e){ return false; }
}

function toggleReserveAccess() {
  const form = document.getElementById('reserve-form');
  const warning = document.getElementById('login-required');
  if (!form) return;
  if (isLoggedIn()) {
    form.classList.remove('disabled');
    if (warning) warning.style.display = 'none';
  } else {
    form.classList.add('disabled');
    if (warning) warning.style.display = 'block';
  }
}

// Open login modal when clicking the button in the warning
document.addEventListener('click', function(e){
  if (e.target && e.target.id === 'open-login-from-warning') {
    openModal();
  }
});

// Run on load
document.addEventListener('DOMContentLoaded', function(){ toggleReserveAccess(); });

// When login form is submitted we call toggleReserveAccess after saving
const originalLoginListener = document.getElementById('login-form');
if (originalLoginListener) {
  // We already attach a submit handler below; ensure toggle runs after login success inside that handler.
}

// Also, listen for storage events (in case of multiple tabs)
window.addEventListener('storage', function(e){
  if (e.key === 'clinica_user') toggleReserveAccess();
});
