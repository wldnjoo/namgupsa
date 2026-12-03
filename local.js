// Static preview: never submit membership, registration, or comment data.
document.addEventListener('submit',function(event){event.preventDefault();event.stopImmediatePropagation();alert('정적 복제본입니다. 로그인·회원가입·접수·게시글 전송은 지원하지 않습니다.');},true);
document.addEventListener('click',function(event){const a=event.target.closest('a');if(a&&/\/(?:bbs|shop)\/(?:write|delete|logout|cart|order|register_form|password|scrap|good)[^/]*\.php/.test(a.getAttribute('href')||'')){event.preventDefault();event.stopImmediatePropagation();alert('정적 복제본에서는 서버 기능을 사용할 수 없습니다.');}},true);

// The static calendar contains exactly December, January, and February.
function setupLocalCalendars() {
  const months = [[2025, 11], [2026, 0], [2026, 1]];
  const main = document.querySelector('#calendar');
  const schedule = document.querySelector('#schedule');
  [main, schedule].filter(Boolean).forEach(function (container) {
    const isMain = container === main;
    const table = container.querySelector(isMain ? '#calendar_table' : '.calendar table');
    if (!table) return;
    let heading, previous, next;
    if (isMain) {
      heading = container.querySelector('.cal_title h2');
      previous = container.querySelector('.cal_prev');
      next = container.querySelector('.cal_next');
    } else {
      const title = container.querySelector('.fg_month_title');
      heading = title;
      const controls = title.parentElement;
      controls.classList.add('schedule-calendar-navigation');
      title.setAttribute('role', 'heading');
      title.setAttribute('aria-level', '2');
      title.setAttribute('aria-live', 'polite');
      controls.querySelectorAll('.fg_prev, [data-calendar-step]').forEach(a => a.remove());
      previous = document.createElement('button');
      next = document.createElement('button');
      previous.type = next.type = 'button';
      previous.className = next.className = 'fg_prev calendar-nav-button';
      controls.insertBefore(previous, title); title.after(next);
    }
    previous.dataset.calendarStep = '-1'; next.dataset.calendarStep = '1';
    let index = 1;
    function render() {
      const [year, month] = months[index];
      heading.textContent = isMain ? year + '.' + String(month + 1).padStart(2, '0') : year + '년 ' + (month + 1) + '월';
      table.setAttribute('aria-label', year + '년 ' + (month + 1) + '월 일정');
      const body = table.tBodies[0] || table.createTBody();
      body.replaceChildren();
      const first = new Date(year, month, 1).getDay();
      const days = new Date(year, month + 1, 0).getDate();
      const weeks = Math.max(isMain ? 5 : 0, Math.ceil((first + days) / 7));
      for (let cell = 0; cell < weeks * 7; cell++) {
        if (cell % 7 === 0) body.insertRow();
        const td = body.rows[body.rows.length - 1].insertCell();
        const day = cell - first + 1;
        if (cell % 7 === 0) td.className = 'sunday';
        if (cell % 7 === 6) td.className = 'saturday';
        if (!isMain) { td.style.height = '80px'; td.style.verticalAlign = 'top'; td.style.width = '14.285%'; }
        const dateCell = isMain ? document.createElement('div') : td;
        if (isMain) { dateCell.className = 'calendar-date'; td.append(dateCell); }
        if (day >= 1 && day <= days) {
          const span = document.createElement('span'); span.textContent = day;
          if (cell % 7 === 0) span.style.color = 'red';
          if (cell % 7 === 6) span.style.color = 'blue';
          dateCell.append(span);
        }
      }
      [[previous, index === 0, '이전 달'], [next, index === 2, '다음 달']].forEach(([a, disabled, label]) => {
        a.setAttribute('aria-label', label); a.setAttribute('aria-disabled', String(disabled));
        if (a.tagName === 'BUTTON') a.disabled = disabled;
        else if (disabled) { a.removeAttribute('href'); a.setAttribute('tabindex', '-1'); }
        else { a.setAttribute('href', '#'); a.removeAttribute('tabindex'); }
      });
      container.dataset.calendarMonth = year + '-' + String(month + 1).padStart(2, '0');
    }
    previous.addEventListener('click', function (event) { event.preventDefault(); if (index > 0) { index--; render(); } });
    next.addEventListener('click', function (event) { event.preventDefault(); if (index < 2) { index++; render(); } });
    render();
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupLocalCalendars);
else setupLocalCalendars();
