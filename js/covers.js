/* Interactive covers for the landing page's work cards.

   A project opts in with `cover.interactive: { type: "...", ... }` in
   content.js; landing.js then hands the card's media box to the matching
   function below instead of rendering the flat cover image. Each function
   gets (box, spec, ctx) — the media <div>, that `interactive` object, and
   { url } (the case study's address) — and appends its own stage.

   The stage sits above a full-size link to the case study (landing.js adds
   it), and only the interactive bits take pointer events, so a click anywhere
   else on the cover still opens the case study.

   Types:
     "plan-tiers" — Research-system case study: the Silver / Gold / Platinum
       plan cards, fanned out beside a phone. Pointing at a card (or tapping,
       or focusing it) lifts it to the front and the phone shows that plan's
       real purchase screen. It cycles through the plans by itself until the
       visitor takes over (and never, under reduced motion).
     "sticky-notes" (an overlay, set as cover.overlay rather than cover.interactive)
       — draws yellow sticky notes over the flat cover image, which stays exactly
       as it is. They pop in one after another, hold, fade, and repeat; under
       reduced motion they just stay up.
     "swipe-cards" — Vouch: the mascot holding its trophy (it stays still), beside a stack of
       profile cards that can be dragged left (pass) or right (like), swiped
       with the arrow keys, or sent with the Pass / Like buttons. It plays
       itself until the visitor touches it (and never, under reduced motion).
       Fictional profiles — the same ones the case study shows. */
(function () {
  "use strict";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  var SVG_NS = "http://www.w3.org/2000/svg";
  function icon(pathD, fill) {
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    var path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", pathD);
    if (fill) { path.setAttribute("fill", "currentColor"); path.setAttribute("stroke", "none"); }
    else { path.setAttribute("fill", "none"); path.setAttribute("stroke", "currentColor"); path.setAttribute("stroke-width", "2.4"); path.setAttribute("stroke-linecap", "round"); }
    svg.appendChild(path);
    return svg;
  }
  var ICON_X = "M6 6l12 12M18 6L6 18";
  var ICON_HEART = "M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5.5 6.2 5.5c2 0 3.4 1 4.3 2.4.5.7 1 .7 1.5 0 .9-1.4 2.3-2.4 4.3-2.4 3.2 0 5 3.1 3.7 6.3C19.5 16.4 12 21 12 21z";

  var Covers = window.Covers = window.Covers || {};

  Covers["swipe-cards"] = function (box, spec) {
    var profiles = spec.cards || [];
    if (!profiles.length) return;

    var SWIPE_AT = 64;            // px of horizontal drag that counts as a swipe
    var LEAVE_MS = 380;           // keep in step with .swipe-card.is-leaving in styles.css
    var AUTO_EVERY_MS = 2600;
    var AUTO_PATTERN = [1, -1, 1, 1, -1]; // 1 = like, -1 = pass
    var autoStep = 0;

    var stage = el("div", "cover-stage");
    if (spec.mascot) {
      var mascot = el("img", "cover-stage__mascot");
      mascot.src = spec.mascot;
      mascot.alt = spec.mascotAlt || "";
      mascot.draggable = false;
      stage.appendChild(mascot);
    }

    var deck = el("div", "swipe-deck");
    deck.setAttribute("role", "group");
    deck.setAttribute("aria-label", spec.label || "Interactive demo: swipe the profile cards, or use the Pass and Like buttons");
    var pile = el("div", "swipe-deck__pile");
    var live = el("span", "swipe-deck__live");
    live.setAttribute("role", "status");

    var cards = profiles.map(function (p) {
      var card = el("div", "swipe-card");
      var photo = el("div", "swipe-card__photo");
      var img = el("img");
      img.src = p.image;
      img.alt = "";
      img.draggable = false;
      img.loading = "lazy";
      if (p.pos) img.style.objectPosition = p.pos;
      photo.appendChild(img);

      var info = el("div", "swipe-card__info");
      info.appendChild(el("div", "swipe-card__name", p.name));
      info.appendChild(el("div", "swipe-card__role", p.role));
      var chip = el("div", "swipe-card__chip", "✓ Verified" + (p.vouches ? " · " + p.vouches + (p.vouches === 1 ? " vouch" : " vouches") : ""));
      info.appendChild(chip);

      var like = el("span", "swipe-card__stamp swipe-card__stamp--like", "LIKE");
      var pass = el("span", "swipe-card__stamp swipe-card__stamp--pass", "PASS");
      like.setAttribute("aria-hidden", "true");
      pass.setAttribute("aria-hidden", "true");
      card.setAttribute("aria-label", p.name + ", " + p.role + ". Press the right arrow to like, the left arrow to pass.");
      card.appendChild(photo);
      card.appendChild(info);
      card.appendChild(like);
      card.appendChild(pass);
      pile.appendChild(card);
      return { el: card, profile: p };
    });

    var order = cards.slice();    // order[0] is the card on top
    var busy = false;
    var pausedUntil = 0;
    var hovering = false;
    var visible = false;
    var autoTimer = null;

    function layout() {
      order.forEach(function (c, i) {
        c.el.style.setProperty("--p", Math.min(i, 3));
        var top = i === 0;
        c.el.classList.toggle("is-top", top);
        c.el.tabIndex = top ? 0 : -1;
        c.el.setAttribute("aria-hidden", top ? "false" : "true");
        if (top) c.el.setAttribute("role", "group"); else c.el.removeAttribute("role");
      });
    }
    layout();

    /* dir: 1 = like, -1 = pass. `announce` is false for the self-playing
       demo, so a screen reader isn't narrated a swipe nobody made. */
    function swipe(dir, announce) {
      if (busy) return;
      busy = true;
      var gone = order[0];
      var width = box.getBoundingClientRect().width || 500;
      gone.el.classList.remove("is-dragging");
      gone.el.classList.add("is-leaving");
      gone.el.style.setProperty("--like", dir > 0 ? 1 : 0);
      gone.el.style.setProperty("--pass", dir < 0 ? 1 : 0);
      gone.el.style.transform = "translate(" + (dir * width * 0.55) + "px, " + (-width * 0.03) + "px) rotate(" + (dir * 24) + "deg)";
      gone.el.style.opacity = "0";
      if (announce) live.textContent = (dir > 0 ? "Liked " : "Passed ") + gone.profile.name + ".";

      order.push(order.shift());  // the next card steps up straight away…
      layout();
      window.setTimeout(function () { // …and this one is reset at the back of the pile
        gone.el.classList.add("is-resetting");
        gone.el.classList.remove("is-leaving");
        gone.el.style.transform = "";
        gone.el.style.opacity = "";
        gone.el.style.removeProperty("--like");
        gone.el.style.removeProperty("--pass");
        void gone.el.offsetWidth;
        gone.el.classList.remove("is-resetting");
        busy = false;
      }, LEAVE_MS);
    }

    function userTouched() {
      pausedUntil = Date.now() + 6000;
    }

    /* ---- dragging --------------------------------------------------- */
    var drag = null;
    pile.addEventListener("pointerdown", function (event) {
      var card = event.target.closest && event.target.closest(".swipe-card.is-top");
      if (!card || busy || (event.pointerType === "mouse" && event.button !== 0)) return;
      userTouched();
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, card: card };
      card.classList.add("is-dragging");
      try { card.setPointerCapture(event.pointerId); } catch (err) { /* no active pointer: dragging still works while the pointer stays over the card */ }
    });
    pile.addEventListener("pointermove", function (event) {
      if (!drag || event.pointerId !== drag.id) return;
      drag.dx = event.clientX - drag.x;
      var dy = (event.clientY - drag.y) * 0.3;
      drag.card.style.transform = "translate(" + drag.dx + "px, " + dy + "px) rotate(" + (drag.dx * 0.07) + "deg)";
      drag.card.style.setProperty("--like", clamp(drag.dx / SWIPE_AT, 0, 1));
      drag.card.style.setProperty("--pass", clamp(-drag.dx / SWIPE_AT, 0, 1));
    });
    function endDrag(event) {
      if (!drag || event.pointerId !== drag.id) return;
      var d = drag;
      drag = null;
      userTouched();
      if (event.type === "pointerup" && Math.abs(d.dx) >= SWIPE_AT) {
        swipe(d.dx > 0 ? 1 : -1, true);
      } else {
        d.card.classList.remove("is-dragging");
        d.card.style.transform = "";
        d.card.style.removeProperty("--like");
        d.card.style.removeProperty("--pass");
      }
    }
    pile.addEventListener("pointerup", endDrag);
    pile.addEventListener("pointercancel", endDrag);

    /* ---- keyboard + buttons ---------------------------------------- */
    pile.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") { event.preventDefault(); userTouched(); swipe(1, true); }
      else if (event.key === "ArrowLeft") { event.preventDefault(); userTouched(); swipe(-1, true); }
    });

    var actions = el("div", "swipe-deck__actions");
    var passBtn = el("button", "swipe-btn swipe-btn--pass");
    passBtn.type = "button";
    passBtn.setAttribute("aria-label", "Pass");
    passBtn.appendChild(icon(ICON_X, false));
    var likeBtn = el("button", "swipe-btn swipe-btn--like");
    likeBtn.type = "button";
    likeBtn.setAttribute("aria-label", "Like");
    likeBtn.appendChild(icon(ICON_HEART, true));
    passBtn.addEventListener("click", function () { userTouched(); swipe(-1, true); });
    likeBtn.addEventListener("click", function () { userTouched(); swipe(1, true); });
    actions.appendChild(passBtn);
    actions.appendChild(likeBtn);

    deck.appendChild(pile);
    deck.appendChild(actions);
    deck.appendChild(live);
    stage.appendChild(deck);
    box.appendChild(stage);

    /* ---- self-playing demo ------------------------------------------ */
    function schedule(ms) {
      window.clearTimeout(autoTimer);
      autoTimer = window.setTimeout(autoTick, ms);
    }
    function autoTick() {
      var quiet = Date.now() >= pausedUntil && !hovering && !drag && !box.contains(document.activeElement);
      if (visible && quiet && !document.hidden && !busy) {
        swipe(AUTO_PATTERN[autoStep++ % AUTO_PATTERN.length], false);
        schedule(AUTO_EVERY_MS);
      } else {
        schedule(900);
      }
    }
    if (!reducedMotion()) {
      deck.addEventListener("pointerenter", function () { hovering = true; });
      deck.addEventListener("pointerleave", function () { hovering = false; pausedUntil = Math.max(pausedUntil, Date.now() + 1500); });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          visible = entries[0].isIntersecting;
        }, { threshold: 0.5 }).observe(box);
      } else {
        visible = true;
      }
      schedule(1800);
    }
  };

  Covers["plan-tiers"] = function (box, spec) {
    var tiers = spec.tiers || [];
    if (!tiers.length) return;

    var AUTO_EVERY_MS = 2800;
    var stage = el("div", "cover-stage plan-stage");
    stage.setAttribute("role", "group");
    stage.setAttribute("aria-label", spec.label || "Interactive demo: choose a plan card to see its purchase screen");

    var phone = el("div", "plan-phone");
    var screen = el("div", "plan-phone__screen");
    phone.appendChild(screen);
    phone.appendChild(el("span", "plan-phone__island"));
    stage.appendChild(phone);

    var live = el("span", "swipe-deck__live");
    live.setAttribute("role", "status");

    var items = tiers.map(function (t) {
      var shot = el("img", "plan-phone__shot");
      shot.src = t.screen;
      shot.alt = t.screenAlt || (t.name + " plan purchase screen");
      shot.draggable = false;
      screen.appendChild(shot);

      var card = el("div", "plan-card plan-card--" + t.key);
      var img = el("img");
      img.src = t.card;
      img.alt = "";
      img.draggable = false;
      var hit = el("button", "plan-card__hit");
      hit.type = "button";
      hit.setAttribute("aria-label", t.name + " plan: show its purchase screen");
      card.appendChild(img);
      card.appendChild(hit);
      stage.appendChild(card);
      return { tier: t, card: card, hit: hit, shot: shot };
    });
    stage.appendChild(live);
    box.appendChild(stage);

    var current = -1;
    var pausedUntil = 0;
    var hovering = false;
    var visible = false;
    var autoTimer = null;

    function select(index, announce) {
      if (index === current) return;
      current = index;
      items.forEach(function (it, i) {
        var on = i === index;
        it.card.classList.toggle("is-active", on);
        it.shot.classList.toggle("is-active", on);
        it.hit.setAttribute("aria-pressed", on ? "true" : "false");
        it.shot.setAttribute("aria-hidden", on ? "false" : "true");
      });
      if (announce) live.textContent = "Showing the " + items[index].tier.name + " plan screen.";
    }
    select(clamp(spec.start == null ? items.length - 1 : spec.start, 0, items.length - 1), false);

    function userTouched() { pausedUntil = Date.now() + 6000; }

    items.forEach(function (it, i) {
      it.hit.addEventListener("pointerenter", function (event) {
        if (event.pointerType === "touch") return;
        hovering = true; userTouched(); select(i, false);
      });
      it.hit.addEventListener("pointerleave", function () {
        hovering = false; pausedUntil = Math.max(pausedUntil, Date.now() + 1500);
      });
      it.hit.addEventListener("pointerdown", function (event) {
        if (event.pointerType === "touch") { userTouched(); select(i, true); }
      });
      it.hit.addEventListener("click", function () { userTouched(); select(i, true); });
      it.hit.addEventListener("focus", function () { userTouched(); select(i, false); });
    });

    function schedule(ms) {
      window.clearTimeout(autoTimer);
      autoTimer = window.setTimeout(autoTick, ms);
    }
    function autoTick() {
      var quiet = Date.now() >= pausedUntil && !hovering && !box.contains(document.activeElement);
      if (visible && quiet && !document.hidden) {
        select((current + 1) % items.length, false);
        schedule(AUTO_EVERY_MS);
      } else {
        schedule(900);
      }
    }
    if (!reducedMotion()) {
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          visible = entries[0].isIntersecting;
        }, { threshold: 0.5 }).observe(box);
      } else {
        visible = true;
      }
      schedule(2000);
    }
  };

  Covers["sticky-notes"] = function (box, spec) {
    var notes = spec.notes || [];
    if (!notes.length) return;
    var STAGGER_MS = 1100, HOLD_MS = 2800, GAP_MS = 900;

    var layer = el("div", "cover-stage sticky-layer");
    layer.setAttribute("aria-hidden", "true");
    var els = notes.map(function (n) {
      /* The paper is its own element so its corner can be clipped for the fold
         while the note itself carries the shadow and the folded-over flap. */
      var note = el("div", "sticky-note");
      note.appendChild(el("div", "sticky-note__paper", "\u201C" + n.text + "\u201D"));
      note.style.setProperty("--x", n.x + "cqw");
      note.style.setProperty("--y", n.y + "cqw");
      note.style.setProperty("--w", (n.w || 24) + "cqw");
      note.style.setProperty("--r", (n.r || 0) + "deg");
      layer.appendChild(note);
      return note;
    });
    box.appendChild(layer);

    if (reducedMotion()) { els.forEach(function (n) { n.classList.add("is-shown"); }); return; }

    var visible = false, timer = null, step = 0;
    function later(ms) { window.clearTimeout(timer); timer = window.setTimeout(tick, ms); }
    function tick() {
      if (!visible || document.hidden) { later(700); return; }
      if (step < els.length) {
        els[step].classList.add("is-shown");
        step += 1;
        later(step < els.length ? STAGGER_MS : HOLD_MS);
      } else {
        els.forEach(function (n) { n.classList.remove("is-shown"); });
        step = 0;
        later(GAP_MS);
      }
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }, { threshold: 0.5 }).observe(box);
    } else {
      visible = true;
    }
    later(1200);
  };
})();
