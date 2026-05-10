const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = [window.__toCdnUrl("assets/js/main-Bk9mO-Pc.js"), window.__toCdnUrl("assets/js/vender-BMO-CdLk.js"), window.__toCdnUrl("assets/css/vender-DRDa9OVq.css"), window.__toCdnUrl("assets/css/main-CUEfQq_K.css")]))) => i.map(i => d[i]);
(function () {
    const i = document.createElement("link").relList;
    if (i && i.supports && i.supports("modulepreload")) return;
    for (const e of document.querySelectorAll('link[rel="modulepreload"]')) u(e);
    new MutationObserver(e => {
        for (const t of e) if (t.type === "childList") for (const o of t.addedNodes) o.tagName === "LINK" && o.rel === "modulepreload" && u(o)
    }).observe(document, {childList: !0, subtree: !0});

    function l(e) {
        const t = {};
        return e.integrity && (t.integrity = e.integrity), e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy), e.crossOrigin === "use-credentials" ? t.credentials = "include" : e.crossOrigin === "anonymous" ? t.credentials = "omit" : t.credentials = "same-origin", t
    }

    function u(e) {
        if (e.ep) return;
        e.ep = !0;
        const t = l(e);
        fetch(e.href, t)
    }
})();
const y = "modulepreload", w = function (c, i) {
    return new URL(c, i).href
}, h = {}, g = function (i, l, u) {
    let e = Promise.resolve();
    if (l && l.length > 0) {
        const o = document.getElementsByTagName("link"), r = document.querySelector("meta[property=csp-nonce]"),
            m = (r == null ? void 0 : r.nonce) || (r == null ? void 0 : r.getAttribute("nonce"));
        e = Promise.allSettled(l.map(n => {
            if (n = w(n, u), n in h) return;
            h[n] = !0;
            const a = n.endsWith(".css"), p = a ? '[rel="stylesheet"]' : "";
            if (!!u) for (let f = o.length - 1; f >= 0; f--) {
                const d = o[f];
                if (d.href === n && (!a || d.rel === "stylesheet")) return
            } else if (document.querySelector(`link[href="${n}"]${p}`)) return;
            const s = document.createElement("link");
            if (s.rel = a ? "stylesheet" : y, a || (s.as = "script"), s.crossOrigin = "", s.href = n, m && s.setAttribute("nonce", m), document.head.appendChild(s), a) return new Promise((f, d) => {
                s.addEventListener("load", f), s.addEventListener("error", () => d(new Error(`Unable to preload CSS for ${n}`)))
            })
        }))
    }

    function t(o) {
        const r = new Event("vite:preloadError", {cancelable: !0});
        if (r.payload = o, window.dispatchEvent(r), !r.defaultPrevented) throw o
    }

    return e.then(o => {
        for (const r of o || []) r.status === "rejected" && t(r.reason);
        return i().catch(t)
    })
}, v = window.self !== window.top;
v ? window.top.location.href = window.location.href : g(() => import("./main-Bk9mO-Pc.js").then(c => c.bN), __vite__mapDeps([0, 1, 2, 3]), import.meta.url);
export {g as _};
