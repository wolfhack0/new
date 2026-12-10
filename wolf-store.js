(function () {
  'use strict';
  function initWolfStoreUI() {
    var panel = document.getElementById('wolf-games-panel');
    var games = document.getElementById('wolf-games-btn');
    var close = document.getElementById('wolf-games-close');
    var home = document.getElementById('wolf-home-btn');
    var engine = document.querySelector('.wolf-engine-window');
    var status = document.getElementById('wolf-status');
    var statusTitle = document.getElementById('wolf-status-title');
    var statusMessage = document.getElementById('wolf-status-message');
    var progress = document.getElementById('wolf-progress-fill');
    if (!panel || !games || !close || !home) return;
    function setPage(page) {
      var isGames = page === 'games';
      document.body.classList.toggle('wolf-games-active', isGames);
      panel.classList.toggle('is-open', isGames);
      panel.setAttribute('aria-hidden', isGames ? 'false' : 'true');
      games.classList.toggle('is-active', isGames);
      home.classList.toggle('is-active', !isGames);
      if (isGames) {
        games.setAttribute('aria-current', 'page');
        home.removeAttribute('aria-current');
      } else {
        home.setAttribute('aria-current', 'page');
        games.removeAttribute('aria-current');
      }
    }
    function showGames() { setPage('games'); }
    function hideGames() { setPage('edit'); }
    function showStatus(mode, title, message) {
      if (!status) return;
      status.classList.remove('is-hidden', 'is-success', 'is-failure');
      if (mode === 'success') status.classList.add('is-success');
      if (mode === 'failure') status.classList.add('is-failure');
      status.setAttribute('aria-hidden', 'false');
      statusTitle.textContent = title;
      statusMessage.textContent = message;
      progress.style.width = mode === 'success' ? '100%' : (mode === 'failure' ? '100%' : '8%');
    }
    function hideStatus() {
      if (!status) return;
      status.classList.add('is-hidden');
      status.setAttribute('aria-hidden', 'true');
    }
    window.wolfStoreStatus = showStatus;
    var launchControl = document.getElementById('ps-logo-container');
    if (launchControl) launchControl.addEventListener('click', function () {
      showStatus('loading', 'جاري التشغيل...', 'يرجى الانتظار');
      if (progress) progress.style.width = '8%';
    });
    var runButton = document.getElementById('exploitRun');
    if (runButton) runButton.addEventListener('click', function () {
      showStatus('loading', 'جاري التشغيل...', 'يرجى الانتظار');
      if (progress) progress.style.width = '8%';
    });
    games.addEventListener('click', function () { hideStatus(); showGames(); });
    close.addEventListener('click', hideGames);
    home.addEventListener('click', function () {
      hideGames();
      hideStatus();
      if (engine) engine.scrollTop = 0;
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { hideGames(); hideStatus(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initWolfStoreUI);
  else initWolfStoreUI();
}());
