// Research feed filters: type + topic, kept in the URL hash so a filtered view can be shared.
(function () {
  var feed = document.querySelector('[data-feed-filters]');
  if (!feed) return;

  var items = Array.prototype.slice.call(feed.querySelectorAll('[data-feed-item]'));
  var months = Array.prototype.slice.call(feed.querySelectorAll('[data-feed-month]'));
  var typeChips = Array.prototype.slice.call(feed.querySelectorAll('[data-feed-type]'));
  var topicChips = Array.prototype.slice.call(feed.querySelectorAll('[data-feed-topic]'));
  var count = feed.querySelector('[data-feed-count]');
  var empty = feed.querySelector('[data-feed-empty]');
  var reset = feed.querySelector('[data-feed-reset]');
  var state = { type: 'all', topic: 'all' };

  function valid(chips, attr, value) {
    return chips.some(function (c) { return c.getAttribute(attr) === value; });
  }

  function readHash() {
    var h = window.location.hash.replace(/^#/, '');
    state.type = 'all';
    state.topic = 'all';
    h.split('&').forEach(function (part) {
      var kv = part.split('=');
      if (kv[0] === 'type' && valid(typeChips, 'data-feed-type', kv[1])) state.type = kv[1];
      if (kv[0] === 'topic' && valid(topicChips, 'data-feed-topic', kv[1])) state.topic = kv[1];
    });
  }

  function writeHash() {
    var parts = [];
    if (state.type !== 'all') parts.push('type=' + state.type);
    if (state.topic !== 'all') parts.push('topic=' + state.topic);
    var url = window.location.pathname + window.location.search + (parts.length ? '#' + parts.join('&') : '');
    history.replaceState(null, '', url);
  }

  function apply() {
    var shown = 0;
    items.forEach(function (el) {
      var okType = state.type === 'all' || el.getAttribute('data-type') === state.type;
      var topics = (el.getAttribute('data-topics') || '').split(' ');
      var okTopic = state.topic === 'all' || topics.indexOf(state.topic) !== -1;
      var show = okType && okTopic;
      el.hidden = !show;
      if (show) shown++;
    });

    // A month label shows only if a card under it is showing.
    months.forEach(function (m) {
      var el = m.nextElementSibling;
      var any = false;
      while (el && !el.hasAttribute('data-feed-month')) {
        if (el.hasAttribute('data-feed-item') && !el.hidden) { any = true; break; }
        el = el.nextElementSibling;
      }
      m.hidden = !any;
    });

    typeChips.forEach(function (c) {
      c.setAttribute('aria-pressed', String(c.getAttribute('data-feed-type') === state.type));
    });
    topicChips.forEach(function (c) {
      c.setAttribute('aria-pressed', String(c.getAttribute('data-feed-topic') === state.topic));
    });

    if (empty) empty.hidden = shown !== 0;
    if (count) {
      count.textContent = (state.type === 'all' && state.topic === 'all')
        ? items.length + ' pieces, newest first'
        : 'Showing ' + shown + ' of ' + items.length;
    }
  }

  typeChips.forEach(function (c) {
    c.addEventListener('click', function () {
      state.type = c.getAttribute('data-feed-type');
      writeHash();
      apply();
    });
  });
  topicChips.forEach(function (c) {
    c.addEventListener('click', function () {
      var t = c.getAttribute('data-feed-topic');
      state.topic = (state.topic === t) ? 'all' : t;
      writeHash();
      apply();
    });
  });
  if (reset) {
    reset.addEventListener('click', function () {
      state.type = 'all';
      state.topic = 'all';
      writeHash();
      apply();
    });
  }
  window.addEventListener('hashchange', function () { readHash(); apply(); });

  readHash();
  apply();
})();
