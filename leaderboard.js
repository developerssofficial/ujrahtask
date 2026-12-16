// UjrahTask - Cheat-Proof Privacy-Safe Leaderboard
(function () {
  const podiumEl = document.getElementById('lb-podium');
  const tbodyEl = document.getElementById('lb-table-body');
  if (!podiumEl || !tbodyEl) return;

  let cachedRows = [];

  function isEn() {
    return window.ujrahI18n && window.ujrahI18n.getLang() === 'en';
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function applyStaticLabels() {
    const en = isEn();
    const map = {
      'hero-title': en ? 'Top Workers Leaderboard' : 'শীর্ষ ওয়ার্কার লিডারবোর্ড',
      'hero-sub': en
        ? 'Honest and verified earners ranked by completed tasks and confirmed payouts (privacy-protected).'
        : 'সততা ও পরিশ্রমের সাথে ভেরিফাইড কাজ সম্পন্নকারী শীর্ষ ওয়ার্কারদের তালিকা (সম্পূর্ণ প্রাইভেসি-সুরক্ষিত)।',
      'privacy-note': en
        ? 'Privacy Policy: User emails and phone numbers are never exposed on the leaderboard. Only verified earnings and completed tasks are counted.'
        : 'নিরাপত্তা নীতি: লিডারবোর্ডে কোনো ইউজারের ইমেইল বা ফোন নম্বর প্রদর্শিত হয় না। কেবল ভেরিফাইড উপার্জন ও সম্পন্ন কাজ গণনা করা হয়।',
      'col-rank': en ? 'Rank' : 'র‍্যাংক',
      'col-worker': en ? 'Worker' : 'ওয়ার্কার',
      'col-tasks': en ? 'Completed Tasks' : 'সম্পন্ন কাজ',
      'col-earned': en ? 'Total Earned' : 'মোট উপার্জন',
      'loading': en ? 'Loading leaderboard...' : 'লিডারবোর্ড লোড হচ্ছে...'
    };
    Object.keys(map).forEach(k => {
      const el = document.querySelector(`[data-lb="${k}"]`);
      if (el) el.textContent = map[k];
    });
  }

  function renderLeaderboard() {
    const en = isEn();
    applyStaticLabels();

    if (!cachedRows || cachedRows.length === 0) {
      podiumEl.innerHTML = '';
      tbodyEl.innerHTML = `
        <tr>
          <td colspan="4" style="text-align: center; padding: 40px; color: var(--text-muted);">
            <i class="fa-solid fa-trophy" style="font-size: 2rem; color: var(--gold); margin-bottom: 10px; display: block;"></i>
            ${en ? 'No verified earnings recorded yet. Complete tasks to claim #1!' : 'এখনো কোনো ভেরিফাইড উপার্জন রেকর্ড হয়নি। প্রথম কাজ সম্পন্ন করে #১ স্থান দখল করুন!'}
          </td>
        </tr>
      `;
      return;
    }

    const top3 = cachedRows.slice(0, 3);
    podiumEl.innerHTML = '';
    top3.forEach(row => {
      const rank = Number(row.rank_pos);
      const card = document.createElement('div');
      card.className = `lb-podium-card${rank === 1 ? ' rank-1' : ''}`;
      card.innerHTML = `
        <div class="lb-rank-badge">#${rank}</div>
        <div class="lb-podium-name">${escapeHtml(row.display_name)}</div>
        <div class="lb-podium-amount">৳ ${Number(row.total_earned || 0).toFixed(2)}</div>
        <div style="font-size: 0.85rem; opacity: 0.85;">
          ${Number(row.completed_count || 0)} ${en ? 'tasks completed' : 'টি কাজ সম্পন্ন'}
        </div>
      `;
      podiumEl.appendChild(card);
    });

    tbodyEl.innerHTML = '';
    cachedRows.forEach(row => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>#${Number(row.rank_pos)}</strong></td>
        <td><strong>${escapeHtml(row.display_name)}</strong></td>
        <td>${Number(row.completed_count || 0)}</td>
        <td><strong style="color: var(--forest-hover);">৳ ${Number(row.total_earned || 0).toFixed(2)}</strong></td>
      `;
      tbodyEl.appendChild(tr);
    });
  }

  async function load() {
    if (window.ujrahAuth && window.ujrahAuth.getLeaderboard) {
      cachedRows = await window.ujrahAuth.getLeaderboard(20);
    }
    renderLeaderboard();
  }

  document.addEventListener('ujrah:langchange', renderLeaderboard);
  document.addEventListener('DOMContentLoaded', load);
})();
