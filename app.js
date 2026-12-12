(function () {
  var V = window.VIDEOS || {};
  document.querySelectorAll('.video[data-part]').forEach(function (el) {
    var id = V[el.dataset.part]; if (!id) return;
    el.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '" title="YouTube video" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
  });
  document.querySelectorAll('a.watch[data-part]').forEach(function (a) {
    var id = V[a.dataset.part]; if (id) a.href = 'https://www.youtube.com/watch?v=' + id + '&t=' + a.dataset.t + 's';
  });
})();
