/* Damalia – petits comportements du site, sans bibliothèque. */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---- Menu mobile ---- */
  var burger = $(".burger"), menu = $(".menu");
  if (burger && menu) {
    menu.id = menu.id || "menu-principal";
    burger.setAttribute("aria-controls", menu.id);
    var basculer = function (ouvert) {
      menu.classList.toggle("ouvert", ouvert);
      burger.classList.toggle("ouvert", ouvert);
      document.body.classList.toggle("menu-ouvert", ouvert);
      burger.setAttribute("aria-expanded", ouvert);
      burger.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
    };
    basculer(false);
    burger.addEventListener("click", function () { basculer(!menu.classList.contains("ouvert")); });
    /* Refermer quand on choisit un lien, appuie sur Échap ou repasse en grand écran */
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) basculer(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("ouvert")) { basculer(false); burger.focus(); }
    });
    var grandEcran = window.matchMedia("(min-width: 861px)");
    var auChangement = function (mq) { if (mq.matches) basculer(false); };
    if (grandEcran.addEventListener) grandEcran.addEventListener("change", auChangement);
    else if (grandEcran.addListener) grandEcran.addListener(auChangement);
  }

  /* ---- En-tête opaque après défilement ---- */
  var entete = $(".site-header");
  if (entete) {
    var maj = function () { entete.classList.toggle("solide", window.scrollY > 60); };
    window.addEventListener("scroll", maj, { passive: true }); maj();
  }

  /* ---- Slider d'en-tête : défilement auto, flèches, points, glisser ---- */
  $$(".slider").forEach(function (slider) {
    var slides = $$(".slide", slider), n = slides.length, i = 0, minuterie;
    if (n < 2) { if (slides[0]) slides[0].classList.add("actif"); return; }
    var points = $(".points", slider);
    slides.forEach(function (_, k) {
      var b = document.createElement("button");
      b.setAttribute("aria-label", "Image " + (k + 1));
      b.addEventListener("click", function () { aller(k); relancer(); });
      points.appendChild(b);
    });
    function aller(k) {
      slides[i].classList.remove("actif"); points.children[i].classList.remove("actif");
      i = (k + n) % n;
      slides[i].classList.add("actif"); points.children[i].classList.add("actif");
    }
    function relancer() { clearInterval(minuterie); minuterie = setInterval(function () { aller(i + 1); }, 5500); }
    $(".prec", slider).addEventListener("click", function () { aller(i - 1); relancer(); });
    $(".suiv", slider).addEventListener("click", function () { aller(i + 1); relancer(); });
    var x0 = null;
    slider.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { aller(dx < 0 ? i + 1 : i - 1); relancer(); }
      x0 = null;
    });
    aller(0); relancer();
  });

  /* ---- Carrousels horizontaux : flèches ---- */
  $$(".carrousel").forEach(function (c) {
    var piste = $(".piste", c);
    var pas = function () { return piste.clientWidth * 0.9; };
    $(".prec", c).addEventListener("click", function () { piste.scrollBy({ left: -pas() }); });
    $(".suiv", c).addEventListener("click", function () {
      if (piste.scrollLeft + piste.clientWidth >= piste.scrollWidth - 5) piste.scrollTo({ left: 0 });
      else piste.scrollBy({ left: pas() });
    });
  });

  /* ---- Visionneuse : toute image marquée data-zoom s'agrandit ---- */
  var vis = document.createElement("div");
  vis.className = "visionneuse";
  vis.innerHTML = '<button class="fermer" aria-label="Fermer">&times;</button>' +
    '<button class="fleche prec" aria-label="Précédente">&#8249;</button><img alt="">' +
    '<button class="fleche suiv" aria-label="Suivante">&#8250;</button>';
  document.body.appendChild(vis);
  var visImg = $("img", vis), groupe = [], pos = 0;
  function montrer(k) { pos = (k + groupe.length) % groupe.length; visImg.src = groupe[pos].dataset.zoom || groupe[pos].src; visImg.alt = groupe[pos].alt; }
  function fermer() { vis.classList.remove("ouverte"); document.body.style.overflow = ""; }
  document.addEventListener("click", function (e) {
    var img = e.target.closest("img[data-zoom]");
    if (!img) return;
    var conteneur = img.closest("[data-groupe]") || document.body;
    groupe = $$("img[data-zoom]", conteneur).filter(function (x) { return x.offsetParent !== null; });
    montrer(groupe.indexOf(img));
    vis.classList.add("ouverte"); document.body.style.overflow = "hidden";
  });
  $(".fermer", vis).addEventListener("click", fermer);
  $(".prec", vis).addEventListener("click", function () { montrer(pos - 1); });
  $(".suiv", vis).addEventListener("click", function () { montrer(pos + 1); });
  vis.addEventListener("click", function (e) { if (e.target === vis) fermer(); });
  document.addEventListener("keydown", function (e) {
    if (!vis.classList.contains("ouverte")) return;
    if (e.key === "Escape") fermer();
    if (e.key === "ArrowLeft") montrer(pos - 1);
    if (e.key === "ArrowRight") montrer(pos + 1);
  });

  /* ---- Fiche produit : miniatures ---- */
  $$(".produit").forEach(function (p) {
    var grande = $(".principale", p);
    $$(".miniatures img", p).forEach(function (m) {
      m.addEventListener("click", function () {
        grande.src = m.dataset.zoom; grande.dataset.zoom = m.dataset.zoom; grande.alt = m.alt;
        $$(".miniatures img", p).forEach(function (x) { x.classList.toggle("actif", x === m); });
      });
    });
  });

  /* ---- Filtres des variantes (Tibanpoudé) ---- */
  $$("[data-filtres]").forEach(function (bloc) {
    var boutons = $$(".filtres button", bloc), cartes = $$("figure", bloc);
    boutons.forEach(function (b) {
      b.addEventListener("click", function () {
        boutons.forEach(function (x) { x.classList.toggle("actif", x === b); });
        cartes.forEach(function (c) { c.hidden = b.dataset.f !== "tout" && c.dataset.forme !== b.dataset.f; });
      });
    });
  });

  /* ---- Formulaire de contact ---- */
  var form = $("#form-contact");
  if (form) {
    var produit = new URLSearchParams(location.search).get("produit");
    if (produit) form.sujet.value = "Je suis intéressé·e par " + produit;
    form.addEventListener("submit", function (e) {
      var msg = $(".message-form", form);
      if (form.action.indexOf("VOTRE_IDENTIFIANT") !== -1) {
        e.preventDefault();
        var corps = "Nom : " + form.nom.value + "\nE-mail : " + form.email.value + "\n\n" + form.message.value;
        location.href = "mailto:contact@damalia.com?subject=" + encodeURIComponent(form.sujet.value || "Contact site Damalia") + "&body=" + encodeURIComponent(corps);
        return;
      }
      if (!window.fetch) return;
      e.preventDefault();
      msg.className = "message-form"; msg.textContent = "Envoi en cours…";
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error();
          form.reset(); msg.className = "message-form ok"; msg.textContent = "Merci ! Votre message a bien été envoyé, nous vous répondrons rapidement.";
        })
        .catch(function () { msg.className = "message-form erreur"; msg.textContent = "L'envoi a échoué. Écrivez-nous directement à contact@damalia.com."; });
    });
  }

  /* ---- Apparition douce au défilement ---- */
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -60px 0px" });
    $$(".apparait").forEach(function (el) { obs.observe(el); });
  } else {
    $$(".apparait").forEach(function (el) { el.classList.add("visible"); });
  }
})();
