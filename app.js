const toast = document.getElementById('toast');
function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.nrptoast);
  window.nrptoast = setTimeout(() => toast.classList.remove('show'), 2800);
}
document.getElementById('discordLogin').addEventListener('click', () => {
  notify('Login Discord belum dikonfigurasi. OAuth perlu disiapkan di backend.');
});
document.querySelectorAll('[data-feature]').forEach(button => {
  button.addEventListener('click', () => notify(button.dataset.feature + ' akan aktif setelah backend NRP terhubung.'));
});
