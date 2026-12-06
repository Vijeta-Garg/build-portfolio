/* Site engine: renders the header, footer, tile grid (index.html) and project pages (project.html).
   All content comes from projects.js — you shouldn't need to edit this file. */
(function () {
  var P = window.PORTFOLIO;
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ICON = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 5.5h17v13h-17z"/><path d="M4 6l8 7 8-7"/></svg>'
  };

  /* ---------- header + footer ---------- */
  var contact =
    '<a href="' + esc(P.linkedin) + '" target="_blank" rel="noopener">' + ICON.linkedin + '<span>LinkedIn</span></a>' +
    '<a href="mailto:' + esc(P.email) + '">' + ICON.mail + '<span>' + esc(P.email) + '</span></a>';
  document.getElementById("site-header").innerHTML =
    '<nav class="nav"><a class="brand" href="index.html">...</a><div class="contact-links">' + contact + '</div></nav>';
  document.getElementById("site-footer").innerHTML =
    '<span class="fname">Vijeta Garg</span>' +
    '<div class="socials">' +
      '<a href="' + esc(P.linkedin) + '" aria-label="LinkedIn" target="_blank" rel="noopener">' + ICON.linkedin + '</a>' +
      '<a href="mailto:' + esc(P.email) + '" aria-label="Email">' + ICON.mail + '</a>' +
      '<a href="' + esc(P.github) + '" aria-label="GitHub" target="_blank" rel="noopener">' + ICON.github + '</a>' +
    '</div><p class="credit">Design inspired by João Franco\'s open-source portfolio template.</p>';

  var pageUrl = function (p) { return "project.html?id=" + encodeURIComponent(p.id); };
  var awardsOf = function (p) { return p.awards || (p.award ? [p.award] : []); };
  var galleryOf = function (p) {
    if (!p.gallery) return p.image ? [p.image] : [];
    var out = [];
    for (var i = 1; i <= p.gallery.count; i++) out.push(p.gallery.folder + "/" + (i < 10 ? "0" : "") + i + ".jpg");
    return out;
  };
  var chips = function (tags) { return '<div class="chips">' + (tags || []).map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join("") + '</div>'; };
  var pic = function (p) {
    return p.image
      ? '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy"' + ((p.coverFit || (p.gallery && p.gallery.fit)) === "contain" ? ' class="contain"' : '') + '>'
      : '<div class="ph"><span>' + esc(p.icon || "✎") + '</span><em>photo coming soon</em></div>';
  };
  var linkBtns = function (p) {
    return (p.links || []).map(function (l) {
      var icon = /github/i.test(l.label) ? ICON.github : /demo|video/i.test(l.label) ? "▶" : "↗";
      var external = /^https?:/i.test(l.url) ? ' target="_blank" rel="noopener"' : '';
      return '<a class="btn" href="' + esc(l.url) + '"' + external + '>' + icon + ' ' + esc(l.label) + '</a>';
    }).join("");
  };

  /* ---------- home: tile grid ---------- */
  var grid = document.getElementById("tile-grid");
  if (grid) {
    document.getElementById("page-title").textContent = P.title;
    document.getElementById("page-intro").textContent = P.intro;
    grid.innerHTML = P.projects.map(function (p) {
      var aw = awardsOf(p);
      var links = linkBtns(p);
      return '<article class="tile' + (links ? '' : ' tile-nolinks') + '">' +
        '<a class="tile-cover" href="' + pageUrl(p) + '" aria-label="Read more about ' + esc(p.title) + '"></a>' +
        '<div class="tile-pic">' + pic(p) + '</div>' +
        (p.status ? '<span class="status-flag">' + esc(p.status) + '</span>' : '') +
        '<h3>' + esc(p.title) + '</h3>' +
        '<p class="meta">' + esc([p.where, p.when].filter(Boolean).join(" · ")) + '</p>' +
        (aw.length ? '<p class="award">🏆 ' + esc(aw[0]) + (aw.length > 1 ? ' <small>+' + (aw.length - 1) + ' more</small>' : '') + '</p>' : '') +
        '<p class="summary">' + esc(p.summary) + '</p>' +
        chips(p.tags) +
        '<div class="tile-links' + (links ? '' : ' no-links') + '">' + links + '<span class="read-more">read more →</span></div>' +
        '</article>';
    }).join("");
  }

  /* ---------- project page ---------- */
  var detail = document.getElementById("project");
  if (detail) {
    var id = new URLSearchParams(location.search).get("id");
    var idx = -1;
    P.projects.forEach(function (p, i) { if (p.id === id) idx = i; });
    if (idx < 0) {
      document.title = "Not found · " + P.title;
      detail.innerHTML = '<h1 class="page-title">Hmm, no project here</h1><p class="page-intro"><a href="index.html">← back to all projects</a></p>';
      return;
    }
    var p = P.projects[idx];
    document.title = p.title + " · " + P.title;
    var photos = galleryOf(p);
    var captions = (p.gallery && p.gallery.captions) || [];
    var T = p.technical;
    var mmss = function (s) { return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); };
    var technicalHtml = !T ? "" :
      '<section class="media-section" id="technical"><h2 class="section-title">' + esc(T.title || "Technical explanation") + '</h2>' +
      '<div class="yt-frame"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(T.youtube) + '?start=' + (T.start || 0) + '&rel=0" title="' + esc(p.title) + ' demo video" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>' +
      '<p class="yt-alt"><a href="https://www.youtube.com/watch?v=' + esc(T.youtube) + '&t=' + (T.start || 0) + 's" target="_blank" rel="noopener">watch on YouTube ↗</a></p>' +
      '<ol class="tech-steps">' + (T.steps || []).map(function (s) {
        return '<li' + (s.mine ? ' class="mine"' : '') + '>' +
          '<a class="ts" href="https://www.youtube.com/watch?v=' + esc(T.youtube) + '&t=' + s.at + 's" target="_blank" rel="noopener">▶ ' + mmss(s.at) + '</a>' +
          '<h3>' + esc(s.title) + (s.mine ? ' <span class="mine-note">← ' + esc(s.mine) + '</span>' : '') + '</h3>' +
          '<p>' + esc(s.text) + '</p></li>';
      }).join("") + '</ol></section>';
    var blog = (p.blogPosts || []).map(function (b) {
      return '<a href="' + esc(P.blog + b.slug) + '" target="_blank" rel="noopener">' + esc(b.label) + '</a>';
    }).join("");
    var prev = P.projects[(idx - 1 + P.projects.length) % P.projects.length];
    var next = P.projects[(idx + 1) % P.projects.length];

    detail.innerHTML =
      '<p class="back"><a href="index.html">← all projects</a></p>' +
      '<p class="eyebrow">' + esc([p.where, p.when].filter(Boolean).join(" · ")) + '</p>' +
      '<h1 class="page-title">' + esc(p.title) + '</h1>' +
      (p.status ? '<span class="status-note">' + esc(p.status) + '</span>' : '') +
      (awardsOf(p).length ? '<div class="badges">' + awardsOf(p).map(function (a) { return '<span class="badge">🏆 ' + esc(a) + '</span>'; }).join("") + '</div>' : '') +
      chips(p.tags) +
      (linkBtns(p) ? '<div class="link-row">' + linkBtns(p) + '</div>' : '') +
      '<div class="detail-body">' +
        (blog ? '<aside class="margin-note"><span class="mn-head">read the blog post!</span>' + blog + '</aside>' : '') +
        (p.about || [p.summary]).map(function (t) { return '<p class="lead">' + t + '</p>'; }).join("") +
        ((p.highlights || []).length ? '<ul class="highlights">' + p.highlights.map(function (h) { return '<li>' + h + '</li>'; }).join("") + '</ul>' : '') +
      '</div>' +
      technicalHtml +
      (p.demo ? '<section class="media-section" id="demo"><h2 class="section-title">' + esc(p.demo.title || "Demo") + '</h2>' +
        (p.demo.intro ? '<p class="lead">' + esc(p.demo.intro) + '</p>' : '') +
        '<div class="demo-grid">' + p.demo.pairs.map(function (d) {
          return '<figure class="demo-pair"><figcaption>' + esc(d.label) + '</figcaption><div class="demo-vids">' +
            '<div><video src="' + esc(d.actuator) + '" autoplay muted loop playsinline controls></video><span>actuator</span></div>' +
            '<div><video src="' + esc(d.hands) + '" autoplay muted loop playsinline controls></video><span>massage hands</span></div>' +
            '</div></figure>';
        }).join("") + '</div></section>' : '') +
      (photos.length ? '<section class="media-section"><h2 class="section-title">Photos <span class="count">(' + photos.length + ')</span></h2><div class="polaroid-grid' + (p.gallery && p.gallery.fit === "contain" ? ' contain' : '') + '">' +
        photos.map(function (src, i) {
          var c = captions[i];
          return '<button class="polaroid' + (c ? ' has-cap' : '') + '" data-i="' + i + '"><img src="' + esc(src) + '" alt="' + esc(c || p.title + ' photo ' + (i + 1)) + '" loading="lazy">' +
            (c ? '<span class="cap">' + esc(c) + '</span>' : '') + '</button>';
        }).join("") +
        '</div></section>'
        : '<section class="media-section"><h2 class="section-title">Photos</h2><div class="placeholder"><span class="big">' + esc(p.icon || "✎") + '</span>photos coming soon!</div></section>') +
      ((p.videos || []).length ? '<section class="media-section"><h2 class="section-title">Videos</h2><div class="video-grid">' +
        p.videos.map(function (v) { return '<video controls preload="metadata" src="' + esc(v) + '"></video>'; }).join("") + '</div></section>' : '') +
      '<nav class="pager"><a href="' + pageUrl(prev) + '">← ' + esc(prev.title) + '</a><a href="' + pageUrl(next) + '">' + esc(next.title) + ' →</a></nav>';

    /* the page is drawn by JS, so jump to #demo etc. ourselves */
    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) setTimeout(function () { target.scrollIntoView(); }, 0);
    }

    /* lightbox */
    if (photos.length) {
      var lb = document.createElement("div");
      lb.className = "lightbox";
      lb.innerHTML = '<button class="lb-close" aria-label="Close">✕</button><button class="lb-prev" aria-label="Previous">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-next" aria-label="Next">›</button>';
      document.body.appendChild(lb);
      var cur = 0, img = lb.querySelector("img"), cap = lb.querySelector("figcaption");
      var show = function (i) { cur = (i + photos.length) % photos.length; img.src = photos[cur]; cap.textContent = (captions[cur] ? captions[cur] + "  ·  " : "") + (cur + 1) + " / " + photos.length; lb.classList.add("open"); };
      detail.querySelectorAll(".polaroid").forEach(function (b) { b.addEventListener("click", function () { show(+b.dataset.i); }); });
      lb.querySelector(".lb-close").onclick = function () { lb.classList.remove("open"); };
      lb.querySelector(".lb-prev").onclick = function () { show(cur - 1); };
      lb.querySelector(".lb-next").onclick = function () { show(cur + 1); };
      lb.addEventListener("click", function (e) { if (e.target === lb) lb.classList.remove("open"); });
      document.addEventListener("keydown", function (e) {
        if (!lb.classList.contains("open")) return;
        if (e.key === "Escape") lb.classList.remove("open");
        if (e.key === "ArrowLeft") show(cur - 1);
        if (e.key === "ArrowRight") show(cur + 1);
      });
    }
  }
})();
