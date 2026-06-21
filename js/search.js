// clkcb.com - 搜索功能
// 轻量级关键词搜索，无外部依赖
(function() {
  'use strict';
  var searchIndex = [];
  var indexScript = document.getElementById('search-index');
  if (indexScript) {
    try { searchIndex = JSON.parse(indexScript.textContent); }
    catch(e) { console.error('Search index parse failed:', e); }
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function highlightText(text, query) {
    if (!query || !text) return text;
    var words = query.trim().split(/\s+/).filter(function(w) { return w.length > 0; });
    var result = text;
    words.forEach(function(word) {
      var re = new RegExp('(' + escapeRegex(word) + ')', 'gi');
      result = result.replace(re, '<span class="search-highlight">$1</span>');
    });
    return result;
  }

  function getScore(item, query) {
    var q = query.toLowerCase();
    var s = 0;
    if (item.title.toLowerCase().includes(q)) s += 100;
    if (item.tags && item.tags.toLowerCase().includes(q)) s += 50;
    if (item.summary && item.summary.toLowerCase().includes(q)) s += 30;
    if (item.content && item.content.toLowerCase().includes(q)) {
      s += 10;
      var re = new RegExp(escapeRegex(q), 'g');
      var cnt = (item.content.toLowerCase().match(re) || []).length;
      s += Math.min(cnt, 20);
    }
    return s;
  }

  function doSearch(query) {
    if (!query || query.trim().length === 0) return searchIndex;
    var q = query.trim();
    var scored = searchIndex.map(function(item) {
      return { item: item, score: getScore(item, q) };
    }).filter(function(s) { return s.score > 0; });
    scored.sort(function(a, b) { return b.score - a.score; });
    return scored.map(function(s) { return s.item; });
  }

  function renderResults(results, query) {
    var container = document.getElementById('search-results');
    var stats = document.getElementById('search-stats');
    if (!container) return;

    if (!query || query.trim().length === 0) {
      if (stats) stats.textContent = '';
      container.innerHTML = '<div class="search-empty"><div class="empty-icon">\uD83D\uDD0D</div><p>\u8F93\u5165\u5173\u952E\u8BCD\u641C\u7D22\u6587\u7AE0\u548C\u89C6\u9891</p></div>';
      return;
    }

    if (results.length === 0) {
      if (stats) stats.textContent = '\u672A\u627E\u5230\u7ED3\u679C';
      container.innerHTML = '<div class="search-empty"><div class="empty-icon">\uD83D\uDE15</div><p>\u6CA1\u6709\u627E\u5230\u4E0E "' + query + '" \u76F8\u5173\u7684\u5185\u5BB9</p></div>';
      return;
    }

    if (stats) stats.textContent = '\u627E\u5230 ' + results.length + ' \u4E2A\u7ED3\u679C';

    var html = '';
    results.forEach(function(item) {
      var tagClass = item.type === 'video' ? 'video' : 'article';
      var tagName = item.type === 'video' ? '\u89C6\u9891' : '\u6587\u7AE0';
      var link = item.type === 'video' ? 'videos/' + item.slug + '.html' : 'posts/' + item.slug + '.html';
      html += '<div class="card">';
      html += '<span class="card-tag ' + tagClass + '">' + tagName + '</span>';
      html += '<h3 class="card-title"><a href="' + link + '">' + highlightText(item.title, query) + '</a></h3>';
      html += '<div class="card-meta">' + item.date + '</div>';
      html += '<div class="card-summary">' + highlightText(item.summary, query) + '</div>';
      html += '</div>';
    });
    container.innerHTML = html;
  }

  function handleSearch() {
    var input = document.getElementById('search-input');
    if (!input) return;
    var query = input.value;
    var results = doSearch(query);
    renderResults(results, query);
  }

  window.blogSearch = { search: doSearch, render: handleSearch, highlight: highlightText };

  var input = document.getElementById('search-input');
  if (input) {
    input.addEventListener('input', function() {
      handleSearch();
      var val = input.value.trim();
      if (val) {
        var url = new URL(window.location);
        url.searchParams.set('q', val);
        history.replaceState(null, '', url);
      } else {
        var url2 = new URL(window.location);
        url2.searchParams.delete('q');
        history.replaceState(null, '', url2);
      }
    });
    var urlParams = new URLSearchParams(window.location.search);
    var q = urlParams.get('q');
    if (q) { input.value = q; handleSearch(); }
  }
})();
