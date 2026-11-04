(function () {
  'use strict';
  document.querySelectorAll('math[display="block"]').forEach(function (math) {
    var wrapper = document.createElement('div');
    wrapper.className = 'report-math-scroll';
    wrapper.tabIndex = 0;
    wrapper.setAttribute('role', 'region');
    wrapper.setAttribute('aria-label', document.documentElement.lang.indexOf('zh') === 0 ? '公式' : 'Equation');
    math.before(wrapper);
    wrapper.appendChild(math);
  });
  // Keep wide data tables readable without widening the entire report.
  document.querySelectorAll('table').forEach(function (table, index) {
    var parent = table.parentElement;
    var scrollParent = parent;
    while (scrollParent && scrollParent !== document.body) {
      if (/auto|scroll/.test(getComputedStyle(scrollParent).overflowX)) break;
      scrollParent = scrollParent.parentElement;
    }
    if (!scrollParent || scrollParent === document.body) {
      parent = document.createElement('div');
      parent.className = 'report-table-scroll';
      table.before(parent);
      parent.appendChild(table);
    } else {
      parent = scrollParent;
      parent.classList.add('report-table-scroll');
    }
    if (!parent.hasAttribute('tabindex')) parent.tabIndex = 0;
    if (!parent.hasAttribute('role')) parent.setAttribute('role', 'region');
    if (!parent.hasAttribute('aria-label') && !parent.hasAttribute('aria-labelledby')) {
      var caption = table.querySelector('caption');
      parent.setAttribute('aria-label', caption ? caption.textContent.trim() :
        (document.documentElement.lang.indexOf('zh') === 0 ? '数据表格 ' : 'Data table ') + (index + 1));
    }
  });
  var key = 'research-journal-theme';
  var root = document.documentElement;
  var button = document.getElementById('report-theme-control');
  if (!button) return;
  function preferred() {
    try { var saved = localStorage.getItem(key); if (saved === 'dark' || saved === 'light') return saved; } catch (_) {}
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function apply(theme) {
    root.dataset.theme = theme;
    var dark = theme === 'dark';
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', 'Switch to ' + (dark ? 'light' : 'dark') + ' theme');
    button.querySelector('[data-theme-label]').textContent = dark ? 'Light' : 'Dark';
  }
  button.addEventListener('click', function () {
    var theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(key, theme); } catch (_) {}
    apply(theme);
  });
  apply(preferred());
  // Apply after legacy report initializers so every report shares one preference.
  window.addEventListener('load', function () { apply(preferred()); }, { once: true });
}());
