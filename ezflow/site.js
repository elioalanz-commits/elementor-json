/* EZ Flow: tap-to-open rows, tabs and "Read more" on phones. Text is edited in Elementor; this only adds behaviour by CSS class. */
(function () {
  if (/elementor-preview/.test(location.search)) return; // never inside the Elementor editor
  document.documentElement.classList.add('ez-js');
  document.addEventListener('DOMContentLoaded', function () {
    var phone = matchMedia('(max-width:767px)');
    var each = function (s, f) { [].forEach.call(document.querySelectorAll(s), f); };
    each('.ez-tap', function (row) {
      var sync = function () {
        if (phone.matches) {
          row.setAttribute('role', 'button'); row.tabIndex = 0;
          row.setAttribute('aria-expanded', row.classList.contains('open'));
        } else ['role', 'tabindex', 'aria-expanded'].forEach(function (a) { row.removeAttribute(a); });
      };
      var toggle = function () { row.classList.toggle('open'); sync(); };
      row.addEventListener('click', function (e) { if (phone.matches && !e.target.closest('a')) toggle(); });
      row.addEventListener('keydown', function (e) {
        if (phone.matches && e.target === row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(); }
      });
      phone.addEventListener('change', sync); sync();
    });
    each('.ez-tabs', function (group) {
      var cards = [].filter.call(group.children, function (c) { return c.classList.contains('e-con'); });
      var bar = document.createElement('div'); bar.className = 'ez-tabbar'; bar.setAttribute('role', 'tablist');
      var show = function (i) {
        cards.forEach(function (c, k) { c.classList.toggle('is-on', k === i); bar.children[k].setAttribute('aria-selected', k === i); });
      };
      cards.forEach(function (c, i) {
        var b = document.createElement('button'), h = c.querySelector('h2,h3,h4');
        b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = h ? h.textContent.trim() : String(i + 1);
        b.addEventListener('click', function () { show(i); }); bar.appendChild(b);
      });
      if (cards.length) { group.parentNode.insertBefore(bar, group); show(0); }
    });
    each('.ez-more,.ez-clip', function (box) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'ez-morebtn';
      var label = function (open) { b.textContent = open ? 'Show less' : 'Read more'; b.setAttribute('aria-expanded', open); };
      b.addEventListener('click', function () { label(box.classList.toggle('open')); });
      label(false); box.parentNode.insertBefore(b, box.nextSibling);
    });
  });
})();
