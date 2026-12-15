(() => {
  'use strict';
  if(location.hostname !== '833310.myshoptet.com') return;
  const media='https://cdn.jsdelivr.net/gh/Adatelier/clovecina@e8695fc423fd92dbc25c1e83cfdb600332543282/dist/nihozaro/media/';
  const covers={'nihozaro-uniwersalna-2':44,'nihozaro-dla-par':47,'nihozaro-rodzice-i-dzieci':50,'nihozaro-nastolatek':53};
  const getId=url=>covers[new URL(url,location.href).pathname.split('/').filter(Boolean).pop()];
  function setImage(img,url,alt,w,h){
    if (!img) return;
    img.removeAttribute('srcset');img.removeAttribute('data-src');img.removeAttribute('data-micro-image');
    Object.assign(img,{src:url,alt,width:w,height:h});
  }
  const cover=id=>media+'gallery-'+id+'-01.webp';
  function ready(){
    const logo=document.querySelector('#header .site-name a');
    if(logo){logo.setAttribute('aria-label','Nihozaro');setImage(logo.querySelector('img'),media+'nihozaro.webp','Nihozaro',1000,129)}
    const pid=getId(location.href), hero=document.querySelector('.p-image .p-main-image');
    if(pid&&hero&&hero.querySelector('img[src*="missing_images"]')){
      const title=document.querySelector('h1')?.textContent.trim()||'Nihozaro';
      hero.href=cover(pid);hero.dataset.alt=title;setImage(hero.querySelector('img'),hero.href,title,1000,750);
    }
    function list(){
      document.querySelectorAll('.product a.image[href] img[src*="missing_images"],.product a.image[href] img[data-src*="missing_images"]').forEach(img=>{
        const link=img.closest('a'),id=getId(link.href);
        if(id)setImage(img,cover(id),link.closest('.product').querySelector('.name')?.textContent.trim()||'Nihozaro',1000,750);
      });
    }
    list();document.addEventListener('ShoptetDOMPageContentLoaded',list);
    const desc=document.querySelector('.basic-description');if(!desc)return;
    desc.classList.add('custom-description');
    const native=()=>document.querySelector('#product-detail-form .p-to-cart-block .add-to-cart-button');
    const buttons=desc.querySelectorAll('.custom-add-to-cart button');
    for(const button of buttons){
      if(!native()){button.disabled=true;button.title='Produkt niedostępny w sprzedaży w sklepie testowym'}
      button.addEventListener('click',()=>{let target=native();if(!target)return;if(target.disabled||target.getAttribute('aria-disabled')==='true')target.scrollIntoView({block:'center'});else target.click()})
    }
    let modal;
    desc.addEventListener('click',ev=>{
      const a=ev.target.closest('a.clv-card-zoom');if(!a||ev.ctrlKey||ev.metaKey||!window.HTMLDialogElement)return;
      ev.preventDefault();
      if(!modal){
        modal=document.createElement('dialog');modal.className='clv-zoom';modal.setAttribute('aria-label','Podgląd karty');
        const close=document.createElement('button');close.type='button';close.setAttribute('aria-label','Zamknij podgląd');close.textContent='×';
        modal.append(close,document.createElement('img'));document.body.append(modal);
        modal.addEventListener('click',ev=>{if(ev.target===modal||ev.target===close)modal.close()});
      }
      const pic=modal.querySelector('img');pic.alt=a.querySelector('img').alt;pic.src=a.href;modal.showModal()
    })
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();

;(()=>{if(location.hostname!=="833310.myshoptet.com"||!document.body.classList.contains("type-product"))return;
var turskyYoutubeVideosEnabled = true;

/** Managed YouTube embeds: only iframe[data-youtube-src]. No dependencies. */
function fixYoutubeVideos() {
  if (window.turskyYoutubeVideos) {
    window.turskyYoutubeVideos.refresh();
    return window.turskyYoutubeVideos;
  }
  const config = {
    visibleRatio: 0.3,
    preloadDistance: 200, // Prepare only when the visitor approaches the video.
    unloadDelay: 1200,
  };
  const records = new Map();
  const listeners = [];
  let active = null;
  let frame = 0;
  let destroyed = false;
  let apiPromise = null;
  let cancelApiWait = null;
  let serial = 0;

  // Polling avoids overwriting another addon's onYouTubeIframeAPIReady callback.
  function loadAPI() {
    if (window.YT && window.YT.Player) return Promise.resolve();
    if (apiPromise) return apiPromise;
    apiPromise = new Promise((resolve, reject) => {
      let finished = false;
      let poll;
      let timeout;
      function finish(error) {
        if (finished) return;
        finished = true;
        clearInterval(poll);
        clearTimeout(timeout);
        cancelApiWait = null;
        if (error) reject(error);
        else resolve();
      }
      cancelApiWait = () => finish(new Error("YouTube manager stopped"));
      poll = setInterval(() => {
        if (window.YT && window.YT.Player) finish();
      }, 100);
      timeout = setTimeout(
        () => finish(new Error("YouTube API timeout")),
        20000
      );
      if (
        !document.querySelector(
          'script[src="https://www.youtube.com/iframe_api"], script[src="https://www.youtube.com/player_api"]'
        )
      ) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        script.addEventListener(
          "error",
          () => {
            script.remove();
            finish(new Error("YouTube API unavailable"));
          },
          { once: true }
        );
        document.head.appendChild(script);
      }
    }).catch((error) => {
      apiPromise = null;
      throw error;
    });
    return apiPromise;
  }

  function listen(target, name, callback, options) {
    target.addEventListener(name, callback, options);
    listeners.push(() => target.removeEventListener(name, callback, options));
  }
  function schedule() {
    if (!frame && !destroyed) frame = requestAnimationFrame(update);
  }
  function geometry(record) {
    const rect = record.box.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    if (
      !rect.width ||
      !rect.height ||
      !record.box.getClientRects().length ||
      getComputedStyle(record.box).visibility === "hidden"
    )
      return { ratio: 0, near: false };
    // The observer's ratio also accounts for clipping by overflow ancestors.
    const area =
      Math.max(0, Math.min(rect.right, width) - Math.max(rect.left, 0)) *
      Math.max(0, Math.min(rect.bottom, height) - Math.max(rect.top, 0));
    return {
      ratio:
        record.intersection === null
          ? area / (rect.width * rect.height)
          : record.intersection,
      near:
        rect.bottom > -config.preloadDistance &&
        rect.top < height + config.preloadDistance &&
        rect.right > 0 &&
        rect.left < width,
    };
  }
  const observer =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const record = records.get(entry.target);
              if (record) record.intersection = entry.intersectionRatio;
            });
            schedule();
          },
          { threshold: Array.from({ length: 101 }, (_, i) => i / 100) }
        )
      : null;

  function saveTime(record) {
    if (!record.ready || !record.player) return;
    try {
      const value = record.player.getCurrentTime();
      if (Number.isFinite(value)) record.time = value;
    } catch (_) {
      /* Player may have been removed by another script. */
    }
  }
  function setButton(record, message) {
    record.button.setAttribute("aria-label", message);
    record.button.title = message;
    record.caption.textContent = message;
  }
  function loadPoster(record) {
    if (record.posterStarted || destroyed) return;
    record.posterStarted = true;
    const id = record.url.pathname.split("/").pop();
    const sources = ["maxresdefault", "sddefault", "hqdefault"].map(
      (name) => "https://i.ytimg.com/vi/" + id + "/" + name + ".jpg"
    );
    const custom = record.original.getAttribute("data-youtube-poster");
    if (custom) {
      try {
        const url = new URL(custom, location.href);
        if (
          url.protocol === "https:" ||
          (url.protocol === "http:" && location.protocol === "http:")
        )
          sources.unshift(url.href);
      } catch (_) {
        /* Use the automatic thumbnail instead. */
      }
    }
    let index = 0;
    function next() {
      if (destroyed || !record.box.isConnected || index >= sources.length) {
        record.box.classList.add("is-poster-fallback");
        return;
      }
      record.poster.src = sources[index++];
    }
    record.poster.onload = () => {
      if (destroyed || !record.box.isConnected) return;
      // YouTube may return a tiny placeholder for unavailable resolutions.
      if (record.poster.naturalWidth <= 120) {
        next();
        return;
      }
      record.box.classList.add("has-poster");
      record.box.classList.remove("is-poster-fallback");
    };
    record.poster.onerror = next;
    next();
  }
  function unload(record) {
    clearTimeout(record.unloadTimer);
    record.unloadTimer = null;
    clearTimeout(record.readyTimer);
    clearTimeout(record.playTimer);
    saveTime(record);
    record.generation++;
    record.ready = false;
    if (record.player) {
      try {
        record.player.destroy();
      } catch (_) {
        /* Already detached. */
      }
    }
    record.player = null;
    record.box
      .querySelectorAll("iframe, .jt-youtube__mount")
      .forEach((el) => el.remove());
    record.box.classList.remove("is-loading", "is-ready", "is-error");
    record.box.setAttribute("aria-busy", "false");
    setButton(record, "Odtwórz film");
    record.button.hidden = false;
    if (active === record) active = null;
  }
  function pause(record) {
    if (record.ready) {
      saveTime(record);
      try {
        record.player.pauseVideo();
      } catch (_) {
        /* Detached player. */
      }
    }
    if (!record.unloadTimer)
      record.unloadTimer = setTimeout(() => {
        record.unloadTimer = null;
        unload(record);
      }, config.unloadDelay);
  }
  function play(record) {
    clearTimeout(record.unloadTimer);
    record.unloadTimer = null;
    if (!record.ready || record.failed || record.userPaused || record.blocked)
      return;
    try {
      if (record.player.getPlayerState() === 1) return;
      record.player.mute();
      record.player.playVideo();
    } catch (_) {
      /* Wait for the next ready event. */
    }
  }
  function fail(record, message) {
    unload(record);
    record.failed = true;
    record.box.classList.add("is-error");
    setButton(record, message);
    record.button.hidden = false;
  }
  function mount(record) {
    active = record;
    const generation = ++record.generation;
    loadPoster(record);
    record.box.classList.remove("is-error", "is-ready");
    record.box.classList.add("is-loading");
    record.box.setAttribute("aria-busy", "true");
    setButton(record, "Wczytywanie filmu…");
    loadAPI()
      .then(() => {
        if (
          destroyed ||
          active !== record ||
          generation !== record.generation ||
          document.hidden
        )
          return;
        const iframe = record.original.cloneNode(false);
        iframe.removeAttribute("data-youtube-src");
        iframe.removeAttribute("id");
        iframe.id = "jt-youtube-player-" + ++serial;
        iframe.title = record.original.title || "YouTube video";
        iframe.setAttribute(
          "allow",
          "autoplay; encrypted-media; picture-in-picture; fullscreen"
        );
        iframe.setAttribute(
          "referrerpolicy",
          "strict-origin-when-cross-origin"
        );
        const url = new URL(record.url.href);
        const params = {
          autoplay: "0",
          mute: "1",
          playsinline: "1",
          enablejsapi: "1",
          origin: location.origin,
          loop: "0",
        };
        Object.entries(params).forEach(([key, value]) =>
          url.searchParams.set(key, value)
        );
        url.searchParams.delete("playlist");
        url.searchParams.set("start", String(Math.floor(record.time)));
        iframe.src = url.href;
        record.box.appendChild(iframe);
        record.readyTimer = setTimeout(() => {
          if (generation === record.generation)
            fail(record, "Nie udało się wczytać filmu. Spróbuj ponownie");
        }, 20000);
        record.player = new YT.Player(iframe, {
          events: {
            onReady(event) {
              if (generation !== record.generation || destroyed) return;
              clearTimeout(record.readyTimer);
              record.ready = true;
              event.target.mute();
              if (!record.wanted) {
                // Prepare the player without starting offscreen playback.
                if (event.target.cueVideoById)
                  event.target.cueVideoById({
                    videoId: record.url.pathname.split("/").pop(),
                    startSeconds: record.time,
                  });
                record.box.classList.remove("is-loading");
                record.box.setAttribute("aria-busy", "false");
                setButton(record, "Odtwórz film");
              }
              // API ready does not mean that the video is already playing.
              // Keep the poster over the player until PLAYING is reported.
              record.playTimer = setTimeout(() => {
                if (
                  destroyed ||
                  generation !== record.generation ||
                  !record.wanted ||
                  record.box.classList.contains("is-ready")
                )
                  return;
                record.blocked = true;
                record.box.classList.remove("is-loading");
                record.box.setAttribute("aria-busy", "false");
                setButton(record, "Odtwórz film");
                record.button.hidden = false;
              }, 15000);
              schedule();
            },
            onStateChange(event) {
              if (generation !== record.generation || destroyed) return;
              if (event.data === 1) {
                if (active !== record || !record.wanted || document.hidden)
                  event.target.pauseVideo();
                else {
                  clearTimeout(record.playTimer);
                  record.box.classList.remove("is-loading", "is-error");
                  record.box.classList.add("is-ready");
                  record.box.setAttribute("aria-busy", "false");
                  record.blocked = false;
                  record.userPaused = false;
                  record.button.hidden = true;
                }
              }
              if (event.data === 2 && record.wanted && !document.hidden)
                record.userPaused = true;
              if (event.data === 0 && record.wanted && !document.hidden) {
                record.time = 0;
                event.target.seekTo(0, true);
                event.target.playVideo();
              }
            },
            onAutoplayBlocked() {
              if (generation !== record.generation) return;
              record.blocked = true;
              clearTimeout(record.playTimer);
              record.box.classList.remove("is-loading", "is-ready");
              record.box.setAttribute("aria-busy", "false");
              setButton(record, "Odtwórz film");
              record.button.hidden = false;
            },
            onError() {
              if (generation === record.generation)
                fail(record, "Film jest niedostępny. Spróbuj ponownie");
            },
          },
        });
      })
      .catch(() => {
        if (!destroyed && generation === record.generation)
          fail(record, "Nie udało się wczytać filmu. Spróbuj ponownie");
      });
  }
  function update() {
    frame = 0;
    if (destroyed) return;
    let best = null;
    let bestRatio = 0;
    let nearest = null;
    let nearestDistance = Infinity;
    records.forEach((record) => {
      const view = geometry(record);
      record.ratio = view.ratio;
      if (view.near && !document.hidden) loadPoster(record);
      if (view.near && !record.failed && !document.hidden) {
        const rect = record.box.getBoundingClientRect();
        const distance = Math.max(
          0,
          rect.top - window.innerHeight,
          -rect.bottom
        );
        if (
          distance < nearestDistance ||
          (distance === nearestDistance && record === active)
        ) {
          nearest = record;
          nearestDistance = distance;
        }
      }
      if (
        !document.hidden &&
        !record.failed &&
        view.ratio >= config.visibleRatio &&
        view.ratio > bestRatio
      ) {
        best = record;
        bestRatio = view.ratio;
      }
    });
    // Keep the current video on equal visibility to avoid unnecessary switching.
    if (
      active &&
      !active.failed &&
      !document.hidden &&
      active.ratio >= config.visibleRatio &&
      active.ratio >= bestRatio - 0.05
    )
      best = active;
    records.forEach((record) => {
      const wasWanted = record.wanted;
      record.wanted = record === best;
      if (wasWanted && !record.wanted) record.userPaused = false;
    });
    const target = best || (window.scrollY > 0 ? nearest : null);
    if (active && active !== target) {
      if (target || document.hidden) unload(active);
      else pause(active);
    }
    if (target) {
      if (active !== target) mount(target);
      else if (best) play(best);
      else {
        // Keep one nearby player prepared, but never play it below the visibility threshold.
        clearTimeout(target.unloadTimer);
        target.unloadTimer = null;
        if (target.ready && target.player.getPlayerState() === 1) {
          saveTime(target);
          target.player.pauseVideo();
        }
      }
    }
  }

  function refresh() {
    records.forEach((record) => {
      if (!record.box.isConnected) {
        unload(record);
        observer?.unobserve(record.box);
        records.delete(record.box);
      }
    });
    document.querySelectorAll("iframe[data-youtube-src]").forEach((iframe) => {
      let url;
      try {
        url = new URL(iframe.getAttribute("data-youtube-src"), location.href);
      } catch (_) {
        return;
      }
      if (
        url.protocol !== "https:" ||
        !/^(www\.)?(youtube\.com|youtube-nocookie\.com)$/.test(url.hostname) ||
        !/^\/embed\/[\w-]{11}$/.test(url.pathname)
      )
        return;
      if (iframe.hasAttribute("src"))
        console.warn(
          "YouTube: remove src from the HTML to prevent initial requests.",
          iframe
        );
      const rect = iframe.getBoundingClientRect();
      const box = document.createElement("div");
      box.className = "jt-youtube";
      // Absolute embeds already have a sized parent; retain that existing layout.
      const absolute = getComputedStyle(iframe).position === "absolute";
      if (absolute) box.classList.add("jt-youtube--fill");
      else {
        const width = Number(iframe.getAttribute("width")) || rect.width || 16;
        const height =
          Number(iframe.getAttribute("height")) || rect.height || 9;
        box.style.aspectRatio = width + " / " + height;
        box.style.maxWidth = width > 16 ? width + "px" : "100%";
      }
      const button = document.createElement("button");
      button.type = "button";
      button.className = "jt-youtube__button";
      button.setAttribute("aria-label", "Odtwórz film");
      const cover = document.createElement("div");
      cover.className = "jt-youtube__cover";
      cover.setAttribute("aria-hidden", "true");
      const poster = document.createElement("img");
      poster.className = "jt-youtube__poster";
      poster.alt = "";
      poster.decoding = "async";
      poster.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      cover.appendChild(poster);
      const caption = document.createElement("span");
      caption.className = "jt-youtube__caption";
      caption.setAttribute("aria-hidden", "true");
      caption.textContent = "Odtwórz film";
      iframe.replaceWith(box);
      box.append(cover, button, caption);
      const record = {
        original: iframe,
        box,
        button,
        caption,
        poster,
        posterStarted: false,
        url,
        player: null,
        ready: false,
        wanted: false,
        time: Math.max(0, Number(url.searchParams.get("start")) || 0),
        generation: 0,
        intersection: null,
        failed: false,
        blocked: false,
        userPaused: false,
        unloadTimer: null,
      };
      records.set(box, record);
      observer?.observe(box);
      button.addEventListener("click", () => {
        if (document.hidden || geometry(record).ratio < config.visibleRatio)
          return;
        record.failed = false;
        record.blocked = false;
        record.userPaused = false;
        if (active === record && record.ready) {
          record.wanted = true;
          record.box.classList.add("is-loading");
          record.box.setAttribute("aria-busy", "true");
          setButton(record, "Wczytywanie filmu…");
          play(record);
        } else schedule();
      });
    });
    schedule();
  }
  // Coalesce Shoptet/AJAX DOM changes. Only child changes are observed.
  const mutations = new MutationObserver((changes) => {
    if (
      changes.some((change) =>
        [...change.addedNodes, ...change.removedNodes].some(
          (node) =>
            node.nodeType === 1 &&
            (node.matches?.("iframe[data-youtube-src], .jt-youtube") ||
              node.querySelector?.("iframe[data-youtube-src], .jt-youtube"))
        )
      )
    )
      refresh();
  });
  mutations.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
  listen(window, "scroll", schedule, { passive: true, capture: true });
  listen(window, "resize", schedule, { passive: true });
  listen(document, "visibilitychange", schedule);
  listen(window, "pagehide", () => {
    if (active) unload(active);
  });
  listen(window, "pageshow", schedule);
  ["ShoptetDOMContentLoaded", "ShoptetDOMPageContentLoaded"].forEach((name) =>
    listen(document, name, refresh)
  );
  listen(document, "DOMContentLoaded", refresh, { once: true });
  const controller = {
    refresh,
    config,
    status: () =>
      [...records.values()].map((r) => ({
        video: r.url.pathname.split("/").pop(),
        visible: r.ratio,
        loaded: !!r.player,
        time: r.time,
        blocked: r.blocked,
      })),
    destroy() {
      destroyed = true;
      cancelAnimationFrame(frame);
      cancelApiWait?.();
      mutations.disconnect();
      observer?.disconnect();
      listeners.forEach((remove) => remove());
      records.forEach((record) => {
        unload(record);
        record.poster.onload = record.poster.onerror = null;
        record.box.replaceWith(record.original);
      });
      records.clear();
      delete window.turskyYoutubeVideos;
    },
  };
  window.turskyYoutubeVideos = controller;
  refresh();
  return controller;
}

function setYoutubeVideosEnabled(enabled) {
  turskyYoutubeVideosEnabled = enabled === true;
  if (turskyYoutubeVideosEnabled) {
    document
      .querySelectorAll("iframe[data-jt-youtube-original-src]")
      .forEach((iframe) => {
        iframe.setAttribute(
          "data-youtube-src",
          iframe.getAttribute("data-jt-youtube-original-src")
        );
        iframe.removeAttribute("src");
        iframe.removeAttribute("data-jt-youtube-original-src");
      });
    fixYoutubeVideos();
  } else {
    // Disconnect observers and restore original embeds before restoring src.
    if (window.turskyYoutubeVideos) window.turskyYoutubeVideos.destroy();
    document.querySelectorAll("iframe[data-youtube-src]").forEach((iframe) => {
      const src = iframe.getAttribute("data-youtube-src");
      if (!src) return;
      // Keep a reversible copy without leaving data-youtube-src on the iframe.
      iframe.setAttribute("data-jt-youtube-original-src", src);
      iframe.removeAttribute("data-youtube-src");
      iframe.setAttribute("src", src);
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    function () {
      setYoutubeVideosEnabled(turskyYoutubeVideosEnabled);
    },
    { once: true }
  );
} else {
  setYoutubeVideosEnabled(turskyYoutubeVideosEnabled);
}



/* Universal product description rendering: conservative, reversible containment. */
(function () {
  if (new URLSearchParams(location.search).get('clv-render') === '0') return;
  if (!window.CSS || !CSS.supports('content-visibility','auto') ||
      !CSS.supports('contain-intrinsic-size','auto none auto 100px')) return;
  const excluded = [
    'iframe','video','audio','embed','object','canvas','script','style',
    '[data-youtube-src]','.jt-youtube','[class*="youtube" i]',
    '[id*="video" i]','[id*="videa" i]','[class*="video" i]',
    '.swiper','.swiper-container','.swiper-wrapper','[class*="carousel" i]',
    '[class*="slider" i]','[class*="slick" i]','form','button','input',
    'select','textarea','details','[contenteditable]','[role="button"]',
    '[role="dialog"]','[aria-live]','[tabindex]','.custom-add-to-cart',
    '.clv-reading-cart','.rate-wrapper','.sticky','[class*="sticky" i]'
  ].join(',');
  const changed = new Map();
  let stopped = false;
  function reset() {
    stopped = true;
    for (const [el, props] of changed) {
      for (const [name,value,priority] of props) {
        if (value) el.style.setProperty(name,value,priority);
        else el.style.removeProperty(name);
      }
      delete el.dataset.clvRenderOptimized;
    }
    changed.clear();
  }
  function init() {
    if (stopped || !document.body.classList.contains('type-product')) return;
    if (matchMedia('print').matches || location.hash) return;
    const desc = document.querySelector('.basic-description');
    if (!desc || !desc.getClientRects().length) return;
    const candidates = [];
    for (const el of desc.children) {
      if (el.matches('div[id^="clv-"]') &&
          Array.from(el.children).some(c=>c.matches('section,.book-split'))) {
        candidates.push(...Array.from(el.children).filter(c=>c.matches('section,.book-split')));
      } else if (el.matches('section,p,ul,ol,figure')) candidates.push(el);
    }
    const selected = [];
    for (const el of candidates) {
      if (el.matches(excluded) || el.querySelector(excluded)) continue;
      if (el.contains(document.activeElement)) continue;
      if (el.style.contentVisibility || el.style.containIntrinsicSize) continue;
      if (!Array.from(el.querySelectorAll('img')).every(img=>img.complete && img.naturalWidth>0)) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top < innerHeight*2 || rect.height < 180 || rect.width < 1) continue;
      const css = getComputedStyle(el);
      if (css.position !== 'static' || !['block','flow-root','flex','grid'].includes(css.display) ||
          css.contentVisibility !== 'visible' || css.contain !== 'none' ||
          css.transform !== 'none' || css.writingMode !== 'horizontal-tb') continue;
      // Preserve margins and avoid changing margin collapse or clipping in plain paragraphs.
      // Only contain blocks that already establish a formatting context or have nonzero
      // top/bottom padding/borders; other blocks remain untouched.
      const px = key=>parseFloat(css[key])||0;
      if (css.display==='block' && css.overflowX==='visible' && css.overflowY==='visible' &&
          (!(px('paddingTop')+px('borderTopWidth')) || !(px('paddingBottom')+px('borderBottomWidth')))) continue;
      const h=rect.height-['paddingTop','paddingBottom','borderTopWidth','borderBottomWidth'].reduce((sum,k)=>sum+px(k),0);
      if (h<=0) continue;
      selected.push({el,h});
    }
    // Batch layout reads before writes; never mutate the product gallery or DOM order.
    for (const {el,h} of selected) {
      const props=['contain-intrinsic-size','content-visibility'].map(name=>[name,el.style.getPropertyValue(name),el.style.getPropertyPriority(name)]);
      changed.set(el,props);
      el.style.setProperty('contain-intrinsic-size','auto none auto '+h+'px');
      el.style.setProperty('content-visibility','auto');
      el.dataset.clvRenderOptimized='1';
    }
    if (!changed.size) return;
    // Restore if containment changes total document layout significantly.
    const after=desc.getBoundingClientRect().height;
    if (Math.abs(after-beforeHeight)>2) reset();
  }
  let beforeHeight=0;
  function run(){
    if(stopped)return;
    const desc=document.querySelector('.basic-description');
    if(!desc)return;
    beforeHeight=desc.getBoundingClientRect().height;
    init();
  }
  function schedule(){
    if(!document.body.classList.contains('type-product'))return;
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(run);
    else run();
  }
  // Width changes invalidate measured sizes; mobile address-bar height changes do not.
  let width=innerWidth;
  window.addEventListener('resize',()=>{if(innerWidth!==width)reset()},{passive:true});
  window.addEventListener('beforeprint',reset,{once:true});
  window.addEventListener('hashchange',reset,{once:true});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',schedule,{once:true});
  else schedule();
})();

(function () {
  function initUni2IconPagination() {
    document.querySelectorAll('#clv-uni2-popis > section > .edition-tiles:has(> .edition-tile:first-child img:is([src*="prinasa-pravdu.webp"], [src*="mceclip1-2.webp"]))')
      .forEach(addPagination);
  }

  function addPagination(track) {
    const cards = Array.from(track.children);
    const pagination = document.createElement('div');
    pagination.className = 'clv-uni2-icon-pagination';
    pagination.setAttribute('role', 'group');
    pagination.setAttribute('aria-label', 'Przewijanie kart');
    track.after(pagination);

    let positions = [];
    let active = -1;
    let frame = 0;
    function goTo(index) {
      if (positions[index] === undefined) return;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      track.scrollTo({ left: positions[index], behavior: reducedMotion ? 'instant' : 'smooth' });
    }

    function arrow(label, symbol, direction) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'clv-uni2-icon-arrow';
      button.setAttribute('aria-label', label);
      button.textContent = symbol;
      button.addEventListener('click', () => goTo(active + direction));
      pagination.append(button);
      return button;
    }

    const previous = arrow('Poprzednie karty', '‹', -1);
    const dots = cards.map((_, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'clv-uni2-icon-dot';
      button.setAttribute('aria-label', `Pokaż grupę kart ${index + 1}`);
      button.addEventListener('click', () => goTo(index));
      pagination.append(button);
      return button;
    });
    const next = arrow('Następne karty', '›', 1);

    function syncActive() {
      frame = 0;
      const nearest = positions.reduce((best, position, index) =>
        Math.abs(position - track.scrollLeft) < Math.abs(positions[best] - track.scrollLeft) ? index : best, 0);
      previous.disabled = nearest === 0;
      next.disabled = nearest >= positions.length - 1;
      if (nearest === active) return;
      dots[active]?.removeAttribute('aria-current');
      dots[nearest].setAttribute('aria-current', 'true');
      active = nearest;
    }

    function measure() {
      const max = track.scrollWidth - track.clientWidth;
      const start = cards[0].offsetLeft;
      const stops = cards.map(card => Math.min(max, card.offsetLeft - start));
      positions = stops.filter((stop, index) => !index || stop - stops[index - 1] > 1);
      const visible = positions.length > 1;
      previous.hidden = !visible;
      next.hidden = !visible;
      dots.forEach((dot, index) => { dot.hidden = !visible || index >= positions.length; });
      syncActive();
    }

    track.addEventListener('scroll', () => {
      if (!frame) frame = requestAnimationFrame(syncActive);
    }, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    measure();
    window.addEventListener('load', measure, { once: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUni2IconPagination, { once: true });
  } else {
    initUni2IconPagination();
  }
})();

})();