(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var e = `assets/door-day.l-c5GrMmK8.avif?v=5`,
  t = `assets/door-day.m-DYV4oVcy.avif?v=5`,
  n = `assets/door-day.s-BzTRk9IX.avif?v=5`,
  r = `assets/door-day.s-BThJcR50.webp?v=5`,
  i = `assets/door-night.l-B29JVIPC.avif?v=5`,
  a = `assets/door-night.m-BjgLI9-y.avif?v=5`,
  o = `assets/door-night.s-wYIFs-SL.avif?v=5`,
  s = `assets/door-night.s-CoZBSli3.webp?v=5`,
  c = `assets/room-dawn.l-C2UMQud7.avif?v=5`,
  l = `assets/room-dawn.m-Dw-3OWpF.avif?v=5`,
  u = `assets/room-dawn.s-DlkE2fis.avif?v=5`,
  d = `assets/room-dawn.s-DgS9nZKM.webp?v=5`,
  f = `assets/room-day.l-BwFPD907.avif?v=5`,
  p = `assets/room-day.m-B4FMX_0I.avif?v=5`,
  m = `assets/room-day.s-yn93QhVs.avif?v=5`,
  h = `assets/room-day.s-BzxG8e-N.webp?v=5`,
  g = `assets/room-night.l-Q9rvYIYm.avif?v=5`,
  _ = `assets/room-night.m-CmG74NDq.avif?v=5`,
  v = `assets/room-night.s-Bi900tJW.avif?v=5`,
  y = `assets/room-night.s-DFkq-n5j.webp?v=5`,
  b = `assets/room-sunset.l-mgTEcpSl.avif?v=5`,
  x = `assets/room-sunset.m-nVoacSEl.avif?v=5`,
  ee = `assets/room-sunset.s-d5tOtPQ5.avif?v=5`,
  S = `assets/room-sunset.s-DbEC0Dd0.webp?v=5`,
  C = `assets/sky-GBZyFg4C.webp`,
  w = {
    "door-day": `data:image/webp;base64,UklGRrABAABXRUJQVlA4IKQBAAAwCQCdASooABcAPrVQoUwnJKMiKqgA4BaJYgC1G45+KEC+KLAxp9oMsDis8DLBEkm9TK53Z92A/5skap0vFkRRHKSNb2uEVOaI1QPITgsrO4sAAP68SwtdPsJccMuc00RdBN0F3MzQ7yMUN6t6+eGKeqx+Hp2tfbx35/BfM3b/PDduZyHf6DfEWSEbanRb2iPbGGGewO2Bik4+VyyvrD4CMfqKFlWuVsi4XhojvcXxxIbrOsD2qVvk+H3BZcrWnO0taYcIOJ4v5384g/idg5kArLrhl44J1ChbSpu3pQjAUiU9tqKrRWvvlLBI587g0suSx9kcVblmyp7hKpFHxvn6JK256tmJFYgVgQMXJTKvt8nzVHTsyqZgpdCnK4F1tPstMoLZK7LRUqIi9kB26EYmvRGTpZjxdlZzdqLdZ1eYnlBdx04wPwVZkwGN5EiTAG0NK+ZxXVw945O20R6J4mvcDwzpH1CfLUNWkIXp2kIeXidJdA2Om7BNKA+MV4ff7serRSwuRNp2qDsMjWkHnSkq7d4m4l+JI3KAKADCQMRxD4u0AAA=`,
    "door-night": `data:image/webp;base64,UklGRrIBAABXRUJQVlA4IKYBAAAQCQCdASooABcAPrVMnkunJCKhqqoA4BaJaACdMoR+MTFrV56Q8QZbLADSms+CG9aQjHuCPTVzN91U6KVNte0RpbZfXao+GuHl/z6ldkuENwAA/uXldprkCG/g3Ee/WpILKKts6jCCGrLzF7hY1ufkS9UrM+CiUm7lNpUl1AFUgzQzZGX/XlZo5b1HI3UXlChQLm4wOoAjo2a6EmIkTdcT0woMhU8ffEwbYh5gEfM10GHZKsIFcfnZk61zzxLVUIICsOCt8HlBFgVSFAwFS7MuEsOZxsEWGfkjOz/S9M34ouv0J6F/ZpxhHQU5sRnWB9jys9/1sTsk5I67A7c5nbjw8y7Lg1ddrlHh+Rqhl61e9mL9sWpX1wkeXQFzeCOkfIgT3DybXlPpW02mOXma9b1oVRaDgzYxCCM9Y132ChdY3qMaiCF5oWPxPA9pSRjwnSAUelVPNuA+v1XQPtpBwT4b3sma/qD/nB0oF1Z/fyv+S6F82LWpfmuyu5bV1mbcB/qjCvpnJ0jNIxdEzAexsi0wSBjFLcJH3kSFIrahDV7kHnDHNFoYAA==`,
    "room-day": `data:image/webp;base64,UklGRsIBAABXRUJQVlA4ILYBAACQCACdASooABcAPrVQnkunJKKhqqoA4BaJZgC7MoSBsOeOOOOLw3fAqglEqFc9f7VabXxDGZtqRSjjVm9uaV9SoE84kCU7oZA3YDRaAAD+QEC7ExPK77Y2hS9cK28Z0I0+vzz4ikCkad4hPnGXJI+unjN9SOayJHP4lqdA19Rm8gyMQHAh14lk9BTHfS3wJkl3Kaps+pWx6iAPt9ooq6SlOTDerpRj0WFHXE+L/PyzHnvshbr79XygEziYAfMZl6m5yFXPqeAtbRpwHALlr9i2MKf5bBjbbNrRdTGEyxr/DY8acnewkWAiQeciG7wd9uE8DEcCyES83iEGQRhfNZMitzJQ+6LIsheGUxpp0QaNbTPpv28hLZWq21mp/gs1ddz5ZycWAhSgP6zmvK7RaP4v02ysr2zQzhZugs1D6UBLvYGkhluGne6zvj6JV/1vczsL4iSHs2M8qMSucEnhQpoYhgoULDIqPfjlqD2T3GV+WHTC8aXO99+aE2dO8Hrwlv9IH1fyrePsxeNX9d3gcL2A33rtUwyX/gO3yiEt2SVaWAjLR1JMxal01YOJAH3QkcH54OdgAAA=`,
    "room-dawn": `data:image/webp;base64,UklGRlgBAABXRUJQVlA4IEwBAACwBwCdASooABcAPrVKnkqnJCKhsBqoAOAWiWYAnTLCRgKwhuzCvETmRxK7N1nWjqrlVC6hCrf6LcgKLYhYO8f5rgfF+cYAAP7vWyvdBs95LFrgOcdfr1+nEjgBNSltXGYOUhJ9Jh1RwPVHQ2SP8sKPJAf25NDWxUJo0XYxIvmi1Yp9nUz/zIK7EWFUjyozu7KN0yAESR06iv38qcln0Y0PXr8/hVhRxCd1Pwq83UYXUMR6crH4WVd8CZXnMdy0PuELxzIPNHnHVpRhb0DSgQhi0CbZQpZTJEMmu2foO3uuUJncmy4/0THclCkuem95sRAUepA8Q6ryFlg73JKpatkW0yH5cH0k0/Z2oMV9sKsEgTlCRJqXQvezC3+1/eFd06OJrrGi5cPm8Pg+ytPgn8CPDLB4B5W8DAWX4k2rSFeZNvLaSbF2HpR0Pc4AAA==`,
    "room-sunset": `data:image/webp;base64,UklGRsQBAABXRUJQVlA4ILgBAACQCQCdASooABcAPrVQoEwnJKMiKqgA4BaJQBaje+lUCF4QtqNmlOKL8MaKbOgntyxQ/qB4RWY15yxHEYrQsTZPSRytNlCIiYCgomJJxpYU5043KGwAAP472M8O1btgI1obLvNdnAF7zHasTPr23tknPoqtDC/EeTb5q4KZ+uiOtDiTINhamsvotkBhIR2m1zFDXw84DVJzvrzDesfQ9Akv5rxVpY54udASM1Zq+oT/BwMjzMSj6sZudgwutVARhICRBqBz/SK2Nw+y7BgH+J1hR378Gv4C3uYfe2K5dIwWPaf7QCfXfg5lC2CxXanRhpOcMhETA+tjCN4Tr1+lwVNo1nS9fUGzuUu0jzYW3paufD/czrg3oWYrQR/Qu1/3PkWoHR5e1AX7kfeW0Ky8vR0CGmWxSTy0SBHXzd3A3FvTgHWQ5oU93UALwjPV8R7PHu3O+RH0oojM8hWW6qmaZ4wGTCKV6DMGu33bzSk+b/fVvCTtp9UjlE3Yjk7WCaTuuncDtPai/p/Gs72nuU73vGbepCyW/iXuGhRTSNN9MZ7rnE7FeI23/mCqEQVbyUJPv2KQ2rAhgAAAAA==`,
    "room-night": `data:image/webp;base64,UklGRiQBAABXRUJQVlA4IBgBAADQBgCdASooABcAPqlImkmmJKIhMA1QwBUJZACdMzKTHKgIXkWUE1bOw/B3j8JRtcFx2yZg2NmqX8xAuDLXoAAA/vXWUxpQ+Lsd/V+W7GSxba9TTz22AYMlSsGBeWjGbAP+YmHlUlXj8fnO2B2rjckPCeJzQ4puSY8bpOB0W2msI0huM+2+JMAeBzUL8oXamCFkPk4z7gHHIwrS9+Hi/7Q/Z5XXVFitLLQpToXo2Dj0zsDKkMjAFebdqB7KnnTIV1RZdbU8jEa3hfVHwijVny43PpYVmG7FAbxTkzdIK4WdlTAvX0dwKQ6E+SgMdJIwXCqbBC45V9H3ghxjv8td7o16b46F2eEJF7Yz60MREdx4mX1xjiZns1gA`,
  },
  te = Object.assign({
    "./shots/door-day.l.avif": e,
    "./shots/door-day.m.avif": t,
    "./shots/door-day.s.avif": n,
    "./shots/door-day.s.webp": r,
    "./shots/door-night.l.avif": i,
    "./shots/door-night.m.avif": a,
    "./shots/door-night.s.avif": o,
    "./shots/door-night.s.webp": s,
    "./shots/room-dawn.l.avif": c,
    "./shots/room-dawn.m.avif": l,
    "./shots/room-dawn.s.avif": u,
    "./shots/room-dawn.s.webp": d,
    "./shots/room-day.l.avif": f,
    "./shots/room-day.m.avif": p,
    "./shots/room-day.s.avif": m,
    "./shots/room-day.s.webp": h,
    "./shots/room-night.l.avif": g,
    "./shots/room-night.m.avif": _,
    "./shots/room-night.s.avif": v,
    "./shots/room-night.s.webp": y,
    "./shots/room-sunset.l.avif": b,
    "./shots/room-sunset.m.avif": x,
    "./shots/room-sunset.s.avif": ee,
    "./shots/room-sunset.s.webp": S,
    "./shots/sky.webp": C,
  }),
  ne = (e, t, n) => te[`./shots/${e}.${t}.${n}`],
  re = (e) => w[e],
  T = null;
function ie() {
  return (
    T ||
    ((T = new Promise((e) => {
      let t = new Image();
      ((t.onload = () => e(t.width === 2)),
        (t.onerror = () => e(!1)),
        (t.src = `data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A=`));
    })),
    T)
  );
}
function ae(e = 4096) {
  let t = Math.min(window.devicePixelRatio || 1, 3),
    n = Math.max(innerWidth, 320),
    r = Math.max(innerHeight, 320),
    i = 1672 * Math.max(n / 1672, r / 941) * t,
    a = navigator.deviceMemory || 4,
    o = navigator.connection && navigator.connection.saveData,
    s =
      matchMedia(`(pointer: coarse)`).matches &&
      Math.min(screen.width, screen.height) < 820,
    c = i > 2900 ? `l` : i > 1900 ? `m` : `s`;
  return (
    s && c === `l` && (c = `m`),
    a <= 2 || o ? (c = `s`) : a <= 4 && c === `l` && (c = `m`),
    e < 3344 && c === `l` && (c = `m`),
    e < 2508 && c === `m` && (c = `s`),
    c
  );
}
async function E(e) {
  if (window.createImageBitmap) {
    let t = await fetch(e);
    if (!t.ok) throw Error(`Could not load ` + e);
    let n = await t.blob();
    try {
      return await createImageBitmap(n, {
        premultiplyAlpha: `none`,
        colorSpaceConversion: `none`,
      });
    } catch {}
  }
  return new Promise((t, n) => {
    let r = new Image();
    ((r.decoding = `async`),
      (r.onload = () => t(r)),
      (r.onerror = () => n(Error(`Could not load ` + e))),
      (r.src = e));
  });
}
async function oe(e, t) {
  return (await ie()) ? ne(e, t, `avif`) : ne(e, `s`, `webp`);
}
var se = async (e, t) => E(await oe(e, t)),
  ce = (e) => E(w[e]),
  le = () => E(C),
  D = (e, t) => [e / 1672, t / 941],
  O = (e, t, n, r) => [e / 1672, t / 941, n / 1672, r / 941],
  k = (...e) => e.map(([e, t]) => D(e, t)),
  A = (e, t, n, r) => k([e, t], [n, t], [n, r], [e, r]),
  ue = [
    `window`,
    `mat`,
    `podcast`,
    `calendar`,
    `table`,
    `moment`,
    `scope`,
    `map`,
    `journal`,
  ],
  de = {
    day: {
      tex: `door-day`,
      focus: [0.6, 0.5],
      focusP: [0.63, 0.5],
      through: D(1130, 500),
      leaf: [938 / 1672, 1052 / 1672, 1262 / 1672],
      arch: [100 / 941, 300 / 941, 216 / 1672],
      foot: 800 / 941,
    },
    night: {
      tex: `door-night`,
      focus: [0.505, 0.5],
      focusP: [0.54, 0.5],
      through: D(950, 500),
      leaf: [741 / 1672, 863 / 1672, 1093 / 1672],
      arch: [92 / 941, 296 / 941, 236 / 1672],
      foot: 806 / 941,
    },
  },
  j = (e, t, n = 0.075) => ({ at: e, r: t, amp: n }),
  M = {
    tex: [`room-day`, `room-dawn`, `room-sunset`, `room-night`],
    home: [0.5, 0.5],
    homeP: [0.7, 0.5],
    enterP: 0.42,
    hot: [
      {
        id: `scope`,
        at: D(1003, 420),
        area: [
          k([942, 424], [1054, 379], [1071, 406], [956, 449]),
          k(
            [986, 430],
            [1016, 430],
            [1054, 592],
            [1034, 600],
            [1006, 634],
            [990, 634],
            [950, 640],
            [930, 638],
          ),
        ],
      },
      { id: `calendar`, at: D(716, 424), area: [A(645, 172, 752, 462)] },
      {
        id: `table`,
        at: D(1391, 636),
        area: [A(1284, 545, 1492, 662), A(1218, 640, 1570, 784)],
      },
      {
        id: `podcast`,
        at: D(398, 468),
        area: [
          A(212, 392, 436, 590),
          A(290, 486, 545, 602),
          A(552, 516, 612, 566),
          A(345, 596, 584, 880),
        ],
      },
      { id: `window`, at: D(1130, 215), area: [A(903, 40, 1340, 478)] },
      { id: `mat`, at: D(954, 812), area: [k([908, 738], [1090, 738], [1064, 884], [814, 884])] },
      { id: `moment`, at: D(838, 186), area: [A(792, 124, 882, 246)] },
      { id: `map`, at: D(1608, 270), area: [A(1556, 202, 1660, 340)] },
      { id: `journal`, at: D(1240, 575), area: [A(1200, 556, 1282, 594)] },
    ],
    near: {
      window: { box: O(905, 60, 1345, 490), p: O(1035, 80, 1335, 480) },
      mat: { box: O(780, 690, 1130, 915), p: O(800, 700, 1100, 905) },
      podcast: {
        side: `right`,
        box: O(215, 385, 625, 610),
        p: O(235, 392, 560, 592),
      },
      calendar: { box: O(585, 165, 790, 470), p: O(560, 165, 790, 465) },
      table: { box: O(1225, 535, 1565, 785), p: O(1265, 535, 1520, 700) },
      moment: { box: O(745, 90, 930, 285), p: O(760, 100, 915, 275) },
      scope: { box: O(915, 365, 1225, 640), p: O(925, 370, 1085, 640) },
      map: { box: O(1500, 160, 1672, 385), p: O(1520, 170, 1672, 375) },
      journal: { box: O(1130, 500, 1360, 640), p: O(1150, 510, 1330, 640) },
    },
    glow: [
      j(D(1333, 616), 0.045),
      j(D(565, 455), 0.032),
      j(D(531, 180), 0.02, 0.03),
      {
        at: D(1316, 380),
        r: 0.075,
        amp: 0.07,
        col: [1, 0.72, 0.38],
        looks: [0, 0, 1, 0],
      },
      {
        at: D(410, 455),
        r: 0.0032,
        amp: 1.2,
        col: [1, 0.1, 0.05],
        live: `podcast`,
      },
    ],
    dust: { box: [0.42, 0.3, 0.98, 0.95], looks: [0.1, 0, 1, 0] },
    sparkle: [0.03, 0.03, 0.97, 0.8],
    moon: [...D(1160, 150), 0.021],
    paper: [D(655.5, 212.5), D(747.7, 242), D(748, 456.4), D(656.5, 454.4)],
  },
  N = 1672,
  P = (e, t, n) => (e < t ? t : e > n ? n : e),
  fe = 0.045,
  pe = 2.35;
function me({ reduced: e = !1 } = {}) {
  let t = 1,
    n = 1,
    r = 0,
    i = !1,
    a = !1,
    o = { x: 0.5, y: 0.5, z: 0 },
    s = { x: 0, y: 0, z: 0 },
    c = { x: 0.5, y: 0.5 },
    l = { x: 0, y: 0, tx: 0, ty: 0 },
    u = null,
    d = !1,
    f = 5.2,
    p = () => t < n * 0.9,
    m = () => (p() ? 1.05 : 1.12),
    h = () => {
      let e = Math.max(t / N, n / 941) * m();
      return [N * e, 941 * e];
    },
    g = (e) => {
      let [r, i] = h(),
        a = Math.exp(e);
      return [t / (r * a), n / (i * a)];
    },
    _ = 1 / 0.955;
  function v(e, r, i = 0) {
    let [a, o] = h(),
      s = r.r - r.l,
      c = r.b - r.t,
      l = P(Math.min(s / ((e[2] - e[0]) * a), c / ((e[3] - e[1]) * o)), 1, pe),
      u = Math.log(l),
      [d, f] = g(u);
    return {
      x: (e[0] + e[2]) / 2 - ((r.l + r.r) / 2 / t - 0.5) * d,
      y: (e[1] + e[3]) / 2 - ((r.t + r.b) / 2 / n - 0.5) * f,
      z: u,
      under: i / n,
    };
  }
  function y(e, t, n = 0) {
    let [r, i] = g(t);
    return [P(e.x, r / 2, 1 - r / 2), P(e.y, i / 2, 1 - i / 2 + n * i)];
  }
  let b = () => {
    let e = u || { ...c, z: 0, under: 0 },
      [t, n] = y(e, e.z, e.under);
    return { x: t, y: n, z: e.z };
  };
  function x() {
    (Object.assign(o, b()), (s.x = s.y = s.z = 0));
  }
  function ee(t) {
    !i && !e && (r += t);
    let n = 1 - Math.exp(-t * 4.5);
    ((l.x += (l.tx - l.x) * n), (l.y += (l.ty - l.y) * n));
    let a = b();
    d && !u && ((o.x = a.x), (o.y = a.y), (s.x = s.y = 0));
    for (let e = Math.min(t, 0.1); e > 0; e -= 1 / 120) {
      let t = Math.min(e, 1 / 120);
      for (let e of [`x`, `y`, `z`])
        ((s[e] += (f * f * (a[e] - o[e]) - 2 * f * s[e]) * t),
          (o[e] += s[e] * t));
    }
  }
  function S() {
    let [t, n] = g(o.z),
      i = Math.exp(-o.z),
      a = u ? 0.5 : 1,
      s = u ? u.under * n : 0,
      c = (t / 2) * _,
      d = (n / 2) * _,
      f = Math.max(0, 0.5 - c),
      m = Math.max(0, 0.5 - d),
      h = Math.min(f, p() ? 0.03 : 0.06) * i * a,
      v = Math.min(m, 0.05) * i * a,
      y = o.x + l.x * h + (e ? 0 : Math.sin(r * 0.13) * 0.0014 * i),
      b = o.y + l.y * v + (e ? 0 : Math.cos(r * 0.11) * 0.001 * i);
    return {
      x: P(y, Math.min(c, 0.5), Math.max(1 - c, 0.5)),
      y: P(b, Math.min(d, 0.5), Math.max(1 - d, 0.5) + s),
      w: t,
      h: n,
      tx: -l.x * fe * a,
      ty: -l.y * fe * a,
    };
  }
  function C(e, r, i = S()) {
    let a = (e - i.x) / i.w,
      o = (r - i.y) / i.h,
      s = 1 - (i.tx * a + i.ty * o);
    return [(a / s + 0.5) * t, (o / s + 0.5) * n];
  }
  function w(e, r, i = S()) {
    let a = e / t - 0.5,
      o = r / n - 0.5,
      s = 1 + i.tx * a + i.ty * o;
    return [i.x + (a * i.w) / s, i.y + (o * i.h) / s];
  }
  return {
    step: ee,
    view: S,
    project: C,
    unproject: w,
    snap: x,
    frame: v,
    get upright() {
      return p();
    },
    get near() {
      return u;
    },
    resize(e, r) {
      ((t = e), (n = r), a || ((a = !0), x()));
    },
    setHome(e, t) {
      ((c.x = e), (c.y = t));
    },
    from(e, t) {
      (x(),
        (o.z = Math.log(t)),
        e != null && (o.x = e),
        ([o.x, o.y] = y(o, o.z)));
    },
    goNear(t) {
      ((u = t), e && x());
    },
    goHome() {
      (u && p() && (c.x = o.x), (u = null), ([c.x, c.y] = y(c, 0)), e && x());
    },
    lean(e, t) {
      i || ((l.tx = P(e, -1, 1)), (l.ty = P(t, -1, 1)));
    },
    hold(e) {
      (e && !i && ((l.tx = l.x), (l.ty = l.y)), (i = e));
    },
    drag(e, r) {
      if (u) return;
      d = !0;
      let [i, a] = g(0);
      [c.x, c.y] = y({ x: c.x - (e / t) * i, y: c.y - (r / n) * a }, 0);
    },
    release(e, r) {
      if (!d) return;
      d = !1;
      let [i, a] = g(0);
      [c.x, c.y] = y(
        { x: c.x - ((e * 0.22) / t) * i, y: c.y - ((r * 0.22) / n) * a },
        0,
      );
    },
    get still() {
      let e = b();
      return (
        Math.abs(o.x - e.x) + Math.abs(o.y - e.y) + Math.abs(o.z - e.z) < 0.004
      );
    },
  };
}
var he = (e, t, n) => {
    let r = P((n - e) / (t - e), 0, 1);
    return r * r * (3 - 2 * r);
  },
  ge = (e, t, n) => e + (t - e) * n,
  _e = (e) => new Promise((t) => setTimeout(t, e)),
  ve = 3.1,
  ye = 0.4,
  be = 2.5,
  xe = `attribute vec2 aP; varying vec2 vS; void main(){ vS = vec2(aP.x * 0.5, -aP.y * 0.5); gl_Position = vec4(aP, 0.0, 1.0); }`,
  Se = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vS;
uniform vec4 uView;     // centre x,y and width,height of what is on screen, in picture units
uniform vec2 uTilt;     // how far the sheet is turned
uniform float uAlpha, uTime, uAspect;
uniform vec4 uG[6];     // glow: x, y, radius, strength
uniform vec4 uGC[6];    // glow: colour, kind (0 flame flicker, 1 added light)
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float soft(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
vec2 seen(){ return uView.xy + vS * uView.zw / (1.0 + dot(uTilt, vS)); }
vec3 glows(vec3 col, vec2 p){
  for (int i = 0; i < 6; i++) {
    vec4 g = uG[i];
    if (g.w == 0.0) continue;
    vec2 dd = (p - g.xy) * vec2(uAspect, 1.0);
    float f = exp(-dot(dd, dd) / (g.z * g.z)), fi = float(i);
    if (uGC[i].a < 0.5) col *= 1.0 + g.w * f * (sin(uTime * 9.1 + fi * 2.1) * sin(uTime * 5.3 + fi * 4.7) + 0.5 * sin(uTime * 13.7 + fi));
    else col += uGC[i].rgb * (g.w * f * (0.72 + 0.28 * sin(uTime * 2.4 + fi)));
  }
  return col;
}
vec4 done(vec3 col, float a){
  col += (hash(gl_FragCoord.xy + fract(uTime) * 91.7) - 0.5) * 0.016;
  col *= 1.0 - 0.26 * dot(vS, vS);
  return vec4(col * a, a);
}`,
  Ce =
    Se +
    `
uniform sampler2D uT0, uT1, uT2, uT3, uS, uK;
uniform vec4 uW;        // how much of each of the four lights
uniform mat3 uKM;       // the calendar page's place
uniform float uKOn, uNight;
uniform vec4 uMoon;     // x, y, radius, phase
uniform float uMoonOn;
void main(){
  vec2 p = seen();
  if (p.y > 1.0) p.y = 2.0 - p.y;   // below the picture is only ever behind a bottom sheet
  p = clamp(p, 0.0, 1.0);
  vec3 col = vec3(0.0);
  if (uW.x > 0.001) col += texture2D(uT0, p).rgb * uW.x;
  if (uW.y > 0.001) col += texture2D(uT1, p).rgb * uW.y;
  if (uW.z > 0.001) col += texture2D(uT2, p).rgb * uW.z;
  if (uW.w > 0.001) col += texture2D(uT3, p).rgb * uW.w;
  if (uKOn > 0.5) {
    vec3 h = uKM * vec3(p, 1.0); vec2 q = h.xy / h.z;
    if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0) { vec4 c = texture2D(uK, q); col *= mix(vec3(1.0), c.rgb / max(c.a, 0.001), c.a); }
  }
  col = glows(col, p);
  if (uNight > 0.01 || uMoonOn > 0.01) {
    float sky = texture2D(uS, p).r;
    if (sky > 0.02) {
      vec2 gq = p * vec2(520.0, 293.0);
      float r = hash(floor(gq));
      col += vec3(1.0, 0.95, 0.85) * step(0.966, r) * (0.55 + 0.45 * sin(uTime * (0.8 + r * 2.0) + r * 90.0)) * smoothstep(0.42, 0.0, length(fract(gq) - 0.5)) * uNight * sky * smoothstep(0.44, 0.2, p.y) * 0.8;
      if (uMoonOn > 0.01) {
        vec2 m = (p - uMoon.xy) * vec2(uAspect, 1.0) / uMoon.z;
        float r2 = dot(m, m);
        if (r2 < 1.0) {
          vec3 n = vec3(m.x, -m.y, sqrt(1.0 - r2));
          float lit = smoothstep(-0.02, 0.07, dot(n, vec3(sin(uMoon.w), 0.0, -cos(uMoon.w))));
          float sea = smoothstep(0.42, 0.78, soft(m * 1.7 + 7.3) * 0.65 + soft(m * 4.3 + 2.1) * 0.35);
          vec3 face = vec3(1.0, 0.965, 0.88) * (1.0 - 0.17 * sea) * (0.86 + 0.14 * n.z);
          col = mix(col, mix(col + vec3(0.02, 0.026, 0.045), face, lit), smoothstep(1.0, 0.93, r2) * uMoonOn * sky);
        } else col += vec3(0.72, 0.8, 1.0) * 0.11 * exp(-(r2 - 1.0) * 0.45) * uMoonOn * sky * (0.2 + 0.8 * abs(sin(uMoon.w * 0.5)));
      }
    }
  }
  gl_FragColor = done(col, uAlpha);
}`,
  we =
    Se +
    `
uniform sampler2D uT0;
uniform vec4 uLeaf;     // left hinge, seam, right hinge, how far open
uniform vec4 uArch;     // top at the seam, where the curve starts, half width, doorstep
bool leafAt(vec2 q){
  if (q.x < uLeaf.x || q.x > uLeaf.z || q.y > uArch.w) return false;
  float k = (q.x - uLeaf.y) / uArch.z;
  return q.y > uArch.y - (uArch.y - uArch.x) * sqrt(max(0.0, 1.0 - k * k));
}
void main(){
  vec2 p = seen();
  float a = uAlpha, shade = 1.0;
  if (uLeaf.w > 0.0 && leafAt(p)) {
    float ang = uLeaf.w * 1.5, c = cos(ang), sn = sin(ang), side = p.x < uLeaf.y ? 1.0 : -1.0;
    float hinge = side > 0.0 ? uLeaf.x : uLeaf.z, wd = side > 0.0 ? uLeaf.y - uLeaf.x : uLeaf.z - uLeaf.y;
    float k = (p.x - hinge) * side / (wd * c);
    if (k > 1.0) a = 0.0;
    else { p = vec2(hinge + side * k * wd, 0.53 + (p.y - 0.53) * (1.0 + 0.5 * sn * k)); shade = 1.0 - 0.5 * uLeaf.w * k; if (!leafAt(p)) a = 0.0; }
  }
  vec3 col = glows(texture2D(uT0, clamp(p, 0.0, 1.0)).rgb, p) * shade;
  if (uLeaf.w > 0.0 && a > 0.0 && leafAt(p)) {
    vec2 px = vec2(1.0 / 1672.0, 1.0 / 941.0);
    float e = 0.7 * px.x, sx = abs(p.x - uLeaf.y);
    float glass = smoothstep(6.5 * px.x - e, 6.5 * px.x + e, p.x - uLeaf.x) * smoothstep(3.5 * px.x - e, 3.5 * px.x + e, uLeaf.z - p.x)
      * smoothstep(9.0 * px.x - e, 9.0 * px.x + e, sx) * smoothstep(11.5 * px.y, 12.8 * px.y, uArch.w - p.y);
    if (!leafAt(p - vec2(0.0, 7.0 * px.y)) || !leafAt(p + vec2(p.x > uLeaf.y ? 4.0 * px.x : 0.0, 0.0))) glass = 0.0;
    if (sx < 21.0 * px.x && p.y > 0.546 && p.y < 0.667) glass = 0.0;
    float rib = p.x < uLeaf.y || p.x > uLeaf.y + 0.075 ? pow(0.5 + 0.5 * cos(p.x * 1672.0 * 1.1), 3.0) : 0.0;
    float open = smoothstep(0.0, 0.16, uLeaf.w);
    col = mix(col, mix(col, vec3(1.0, 0.93, 0.84) * shade, 0.55), glass * open);
    a *= mix(1.0, 0.10 + 0.20 * rib, glass * open);
  }
  gl_FragColor = done(col, a);
}`,
  Te = `
attribute vec4 aR;
uniform vec4 uView, uBox;
uniform float uTime, uSize;
varying float vA;
void main(){
  float t = uTime * (0.004 + aR.z * 0.008);
  vec2 q = vec2(fract(aR.x + t + 0.015 * sin(uTime * 0.21 + aR.w * 6.283)), fract(aR.y - t * 0.55 + 0.02 * sin(uTime * 0.17 + aR.z * 6.283)));
  vec2 s = (mix(uBox.xy, uBox.zw, q) - uView.xy) / uView.zw;
  gl_Position = vec4(s.x * 2.0, -s.y * 2.0, 0.0, 1.0);
  gl_PointSize = uSize * (0.5 + aR.z * 1.7);
  vA = (0.3 + 0.7 * sin(uTime * (0.6 + aR.w * 1.3) + aR.x * 40.0)) * smoothstep(0.0, 0.1, q.y) * smoothstep(1.0, 0.88, q.y) * smoothstep(0.0, 0.08, q.x) * smoothstep(1.0, 0.92, q.x);
}`,
  Ee = `
precision mediump float;
uniform vec3 uCol; uniform float uAmt;
varying float vA;
void main(){ float r = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, r); gl_FragColor = vec4(uCol * (a * a * max(vA, 0.0) * uAmt), 0.0); }`;
function De(e) {
  let [t, n, r, i, a, o, s, c, l] = e,
    u = a * l - o * c,
    d = -(i * l - o * s),
    f = i * c - a * s,
    p = t * u + n * d + r * f;
  return [
    u / p,
    (r * c - n * l) / p,
    (n * o - r * a) / p,
    d / p,
    (t * l - r * s) / p,
    (r * i - t * o) / p,
    f / p,
    (n * s - t * c) / p,
    (t * a - n * i) / p,
  ];
}
function Oe([[e, t], [n, r], [i, a], [o, s]]) {
  let c = n - i,
    l = o - i,
    u = e - n + i - o,
    d = r - a,
    f = s - a,
    p = t - r + a - s,
    m = c * f - l * d,
    h = (u * f - l * p) / m,
    g = (c * p - u * d) / m;
  return [
    n - e + h * n,
    o - e + g * o,
    e,
    r - t + h * r,
    s - t + g * s,
    t,
    h,
    g,
    1,
  ];
}
var ke = (e) => e.map((e, t) => (e > 0.02 ? t : -1)).filter((e) => e >= 0);
function Ae(e, t = {}) {
  let n = document.createElement(`canvas`);
  e.appendChild(n);
  let r = null;
  try {
    let e = {
      alpha: !1,
      antialias: !1,
      depth: !1,
      stencil: !1,
      powerPreference: `high-performance`,
    };
    r =
      n.getContext(`webgl2`, e) ||
      n.getContext(`webgl`, e) ||
      n.getContext(`experimental-webgl`, e);
  } catch {
    r = null;
  }
  return r ? je(e, n, r, t) : (n.remove(), Me(e, t));
}
function je(e, t, n, { reduced: r = !1 }) {
  let i =
      typeof WebGL2RenderingContext < `u` &&
      n instanceof WebGL2RenderingContext,
    a = ae(n.getParameter(n.MAX_TEXTURE_SIZE)),
    o = me({ reduced: r }),
    s,
    c,
    l,
    u = 0,
    d,
    f = 1,
    p = 1,
    m = 1,
    h = 0,
    g = !1;
  function _(e, t, r) {
    let i = n.createProgram();
    for (let [r, a] of [
      [n.VERTEX_SHADER, e],
      [n.FRAGMENT_SHADER, t],
    ]) {
      let e = n.createShader(r);
      if (
        (n.shaderSource(e, a),
        n.compileShader(e),
        !n.getShaderParameter(e, n.COMPILE_STATUS) && !n.isContextLost())
      )
        throw Error(n.getShaderInfoLog(e) || `shader`);
      n.attachShader(i, e);
    }
    if (
      (n.linkProgram(i),
      !n.getProgramParameter(i, n.LINK_STATUS) && !n.isContextLost())
    )
      throw Error(n.getProgramInfoLog(i) || `link`);
    return {
      p: i,
      u: Object.fromEntries(r.map((e) => [e, n.getUniformLocation(i, e)])),
    };
  }
  function v(e, { mip: t = !1, premult: r = !1 } = {}) {
    let a = n.createTexture();
    (n.bindTexture(n.TEXTURE_2D, a),
      n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, r),
      n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, e));
    for (let e of [n.TEXTURE_WRAP_S, n.TEXTURE_WRAP_T])
      n.texParameteri(n.TEXTURE_2D, e, n.CLAMP_TO_EDGE);
    return (
      n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.LINEAR),
      t && i
        ? (n.generateMipmap(n.TEXTURE_2D),
          n.texParameteri(
            n.TEXTURE_2D,
            n.TEXTURE_MIN_FILTER,
            n.LINEAR_MIPMAP_LINEAR,
          ))
        : n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.LINEAR),
      e.close && e.close(),
      a
    );
  }
  function y() {
    let e = [
      `uView`,
      `uTilt`,
      `uAlpha`,
      `uTime`,
      `uAspect`,
      `uG`,
      `uGC`,
      `uT0`,
    ];
    ((s = {
      room: _(xe, Ce, [
        ...e,
        `uT1`,
        `uT2`,
        `uT3`,
        `uS`,
        `uK`,
        `uW`,
        `uKM`,
        `uKOn`,
        `uNight`,
        `uMoon`,
        `uMoonOn`,
      ]),
      door: _(xe, we, [...e, `uLeaf`, `uArch`]),
      dust: _(Te, Ee, [`uView`, `uBox`, `uTime`, `uSize`, `uCol`, `uAmt`]),
    }),
      (c = n.createBuffer()),
      n.bindBuffer(n.ARRAY_BUFFER, c),
      n.bufferData(
        n.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        n.STATIC_DRAW,
      ),
      (u = matchMedia(`(pointer: coarse)`).matches ? 70 : 150));
    let t = new Float32Array(u * 4),
      r = 9;
    for (let e = 0; e < t.length; e++)
      ((r = (r * 16807) % 2147483647), (t[e] = r / 2147483647));
    ((l = n.createBuffer()),
      n.bindBuffer(n.ARRAY_BUFFER, l),
      n.bufferData(n.ARRAY_BUFFER, t, n.STATIC_DRAW),
      (d = n.createTexture()),
      n.bindTexture(n.TEXTURE_2D, d),
      n.texImage2D(
        n.TEXTURE_2D,
        0,
        n.RGBA,
        1,
        1,
        0,
        n.RGBA,
        n.UNSIGNED_BYTE,
        new Uint8Array([0, 0, 0, 0]),
      ),
      n.disable(n.DEPTH_TEST),
      n.enable(n.BLEND));
  }
  y();
  let b = new Map(),
    x = 0;
  function ee(e) {
    let t = b.get(e);
    if (!t) {
      ((t = { tex: null, soft: null, job: null }), b.set(e, t));
      let n = x;
      ce(e)
        .then((e) => {
          n === x && !t.tex && (t.soft = v(e));
        })
        .catch(() => {});
    }
    return t;
  }
  function S(e) {
    let t = ee(e);
    if (!t.tex && !t.job) {
      let r = x;
      t.job = (async () => {
        for (let i = 0; r === x; i++)
          try {
            let i = await se(e, a);
            r === x &&
              ((t.tex = v(i, { mip: !0 })),
              t.soft && (n.deleteTexture(t.soft), (t.soft = null)));
            return;
          } catch {
            await _e(Math.min(1e3 * 2 ** i, 15e3));
          }
      })();
    }
    return t.job || Promise.resolve();
  }
  let C = null,
    w = null,
    te = null;
  function ne() {
    let e = x;
    (async () => {
      for (let t = 0; e === x && !C; t++)
        try {
          let t = await le();
          e === x && (C = v(t));
          return;
        } catch {
          await _e(Math.min(1e3 * 2 ** t, 15e3));
        }
    })();
  }
  ne();
  function re(e) {
    ((te = e),
      w && n.deleteTexture(w),
      (w = e ? v(e, { premult: !0, mip: !0 }) : null));
  }
  let T = De(Oe(M.paper)),
    ie = new Float32Array([
      T[0],
      T[3],
      T[6],
      T[1],
      T[4],
      T[7],
      T[2],
      T[5],
      T[8],
    ]),
    E = [0, 0, 1, 0],
    oe = [0, 0, 1, 0],
    D = `none`,
    O = de.day,
    k = null,
    A = { moon: -1, sparkle: 0, podcast: 0 };
  function ue() {
    ((f = e.clientWidth || innerWidth),
      (p = e.clientHeight || innerHeight),
      (m = Math.min(
        window.devicePixelRatio || 1,
        g ? 1 : f * p > 16e5 ? 1.5 : 2,
      )),
      (t.width = Math.round(f * m)),
      (t.height = Math.round(p * m)),
      (t.style.width = f + `px`),
      (t.style.height = p + `px`),
      n.viewport(0, 0, t.width, t.height),
      o.resize(f, p));
  }
  let j = { x: 0, y: 0, tx: 0, ty: 0 };
  function fe(e, t) {
    let n = Math.max(f / N, p / 941) * 1.05 * e,
      r = f / (N * n),
      i = p / (941 * n),
      a = o.upright ? O.focusP : O.focus,
      s = ge(a[0], O.through[0], t) + j.x * 0.012 * (1 - t),
      c = ge(a[1], O.through[1], t) + j.y * 0.01 * (1 - t);
    return {
      x: P(s, (r / 2) * 1.02, 1 - (r / 2) * 1.02),
      y: P(c, (i / 2) * 1.02, 1 - (i / 2) * 1.02),
      w: r,
      h: i,
      tx: -j.x * 0.015 * (1 - t),
      ty: -j.y * 0.015 * (1 - t),
    };
  }
  let pe = new Float32Array(24),
    Se = new Float32Array(24);
  function Ae(e, t, i, a) {
    (n.useProgram(e.p), n.bindBuffer(n.ARRAY_BUFFER, c));
    let o = n.getAttribLocation(e.p, `aP`);
    (n.enableVertexAttribArray(o),
      n.vertexAttribPointer(o, 2, n.FLOAT, !1, 0, 0),
      n.uniform4f(e.u.uView, t.x, t.y, t.w, t.h),
      n.uniform2f(e.u.uTilt, t.tx, t.ty),
      n.uniform1f(e.u.uAlpha, i),
      n.uniform1f(e.u.uTime, h % 3600),
      n.uniform1f(e.u.uAspect, N / 941),
      pe.fill(0),
      Se.fill(0));
    let s = 0;
    for (let e of a) {
      let t = e.looks ? e.looks.reduce((e, t, n) => e + t * E[n], 0) : 1;
      (e.live && (t *= A[e.live] || 0),
        t <= 0.01 ||
          (r && !e.live) ||
          s >= 6 ||
          (pe.set([e.at[0], e.at[1], e.r, e.amp * t], s * 4),
          Se.set([...(e.col || [0, 0, 0]), +!!e.col], s * 4),
          s++));
    }
    (n.uniform4fv(e.u.uG, pe),
      n.uniform4fv(e.u.uGC, Se),
      n.blendFunc(n.ONE, n.ONE_MINUS_SRC_ALPHA));
  }
  function je(e, t, r) {
    (n.activeTexture(n.TEXTURE0 + e),
      n.bindTexture(n.TEXTURE_2D, t || d),
      n.uniform1i(r, e));
  }
  function Me(e) {
    let t = M.tex.map((e) => b.get(e)?.tex || null),
      i = t.some(Boolean),
      a = i ? t : M.tex.map((e) => b.get(e)?.soft || null),
      o = E.map((e, t) => (a[t] ? e : 0)),
      c = o.reduce((e, t) => e + t, 0);
    if (c <= 0.001) {
      let e = a.findIndex(Boolean);
      if (e < 0) return;
      ((o = [0, 0, 0, 0]), (o[e] = c = 1));
    }
    let l = s.room.u;
    (Ae(s.room, e, 1, M.glow),
      [`uT0`, `uT1`, `uT2`, `uT3`].forEach((e, t) => je(t, a[t], l[e])),
      je(4, C, l.uS),
      je(5, w, l.uK),
      n.uniform4f(l.uW, o[0] / c, o[1] / c, o[2] / c, o[3] / c),
      n.uniform1f(l.uKOn, w && i ? 1 : 0),
      n.uniformMatrix3fv(l.uKM, !1, ie),
      n.uniform1f(l.uNight, C ? E[3] : 0),
      n.uniform4f(l.uMoon, ...M.moon, Math.max(0, A.moon)),
      n.uniform1f(
        l.uMoonOn,
        C && A.moon >= 0 ? Math.min(1, E[3] + E[1] * 0.85) : 0,
      ),
      n.drawArrays(n.TRIANGLE_STRIP, 0, 4),
      r || Ne(e));
  }
  function Ne(e) {
    let t = [],
      r = M.dust.looks.reduce((e, t, n) => e + t * E[n], 0);
    if (
      (r > 0.02 && t.push([M.dust.box, [1, 0.86, 0.6], 0.5 * r, 5.5]),
      A.sparkle > 0.02 &&
        t.push([M.sparkle, [1, 0.8, 0.42], 0.9 * A.sparkle, 7]),
      !t.length)
    )
      return;
    let i = s.dust.u;
    (n.useProgram(s.dust.p), n.bindBuffer(n.ARRAY_BUFFER, l));
    let a = n.getAttribLocation(s.dust.p, `aR`);
    (n.enableVertexAttribArray(a),
      n.vertexAttribPointer(a, 4, n.FLOAT, !1, 0, 0),
      n.blendFunc(n.ONE, n.ONE),
      n.uniform4f(i.uView, e.x, e.y, e.w, e.h),
      n.uniform1f(i.uTime, h % 3600));
    for (let [e, r, a, o] of t)
      (n.uniform4f(i.uBox, ...e),
        n.uniform1f(i.uSize, o * m * Math.max(1, p / 900)),
        n.uniform3f(i.uCol, ...r),
        n.uniform1f(i.uAmt, a),
        n.drawArrays(n.POINTS, 0, u));
  }
  function Pe(e, t, r) {
    let i = b.get(O.tex),
      a = i && (i.tex || i.soft);
    if (!a) return;
    let o = s.door.u;
    (Ae(s.door, e, t, []),
      je(0, a, o.uT0),
      n.uniform4f(o.uLeaf, ...O.leaf, r),
      n.uniform4f(o.uArch, ...O.arch, O.foot),
      n.drawArrays(n.TRIANGLE_STRIP, 0, 4));
  }
  let F = 0,
    Fe = 0,
    Ie = !1;
  function Le(e) {
    h += e;
    let t = (t) => 1 - Math.exp(-e * t);
    ((j.x += (j.tx - j.x) * t(4)), (j.y += (j.ty - j.y) * t(4)));
    let i = M.tex.map((e) => !!b.get(e)?.tex),
      a = i.some(Boolean);
    for (let e = 0; e < 4; e++)
      (oe[e] > 0.02 && D !== `none` && S(M.tex[e]),
        (E[e] = a && !i[e] ? 0 : E[e] + (oe[e] - E[e]) * t(1.3)));
    if (
      (n.clearColor(0.16, 0.13, 0.11, 1),
      n.clear(n.COLOR_BUFFER_BIT),
      !(D === `none` || n.isContextLost()))
    ) {
      if (D === `door`) Pe(fe(1, 0), 1, 0);
      else if (k) {
        let t = ke(oe).every((e) => i[e]);
        k.k >= ye && !t && k.held < be
          ? (k.held += e)
          : (k.k = Math.min(1, k.k + e / k.dur));
        let n = k.k;
        if (
          (!k.in && n > 0.46 && ((k.in = !0), o.goHome()),
          k.in && o.step(e),
          Me(o.view()),
          r
            ? Pe(fe(1, 0), 1 - n, 0)
            : Pe(
                fe(Math.exp(1.28 * he(0, 1, n * 0.94)), he(0, 0.62, n)),
                1 - he(0.74, 0.96, n),
                he(ye, 0.86, n),
              ),
          n >= 1)
        ) {
          let e = k;
          ((k = null), (D = `room`), Re(), e.done());
        }
      } else
        (o.step(e),
          Me(o.view()),
          !Ie &&
            e < 0.2 &&
            (F++,
            (Fe += e),
            F === 80 &&
              ((Ie = !0), Fe / F > 0.03 && m > 1 && ((g = !0), ue()))));
    }
  }
  function Re() {
    for (let e of Object.values(de)) {
      let t = b.get(e.tex);
      t &&
        (t.tex && n.deleteTexture(t.tex),
        t.soft && n.deleteTexture(t.soft),
        b.delete(e.tex));
    }
  }
  return (
    t.addEventListener(`webglcontextlost`, (e) => e.preventDefault()),
    t.addEventListener(`webglcontextrestored`, () => {
      (x++,
        b.clear(),
        (C = w = null),
        y(),
        ue(),
        ne(),
        te && re(te),
        D !== `room` && S(O.tex));
    }),
    ue(),
    {
      webgl: !0,
      tier: a,
      canvas: t,
      cam: o,
      resize: ue,
      frame: Le,
      setPage: re,
      project: (e, t) => o.project(e, t),
      unproject: (e, t) => o.unproject(e, t),
      get where() {
        return D;
      },
      lookReady: () => ke(oe).every((e) => b.get(M.tex[e])?.tex),
      setLooks(e) {
        oe = e.slice();
      },
      snapLooks() {
        E = oe.slice();
      },
      prepare(e) {
        for (let t of ke(e)) S(M.tex[t]);
      },
      setFx(e) {
        Object.assign(A, e);
      },
      lean(e, t) {
        ((j.tx = e), (j.ty = t), o.lean(e, t));
      },
      showDoor(e) {
        return ((O = de[e]), (D = `door`), S(O.tex));
      },
      walkIn() {
        return new Promise((e) => {
          let t = o.upright ? M.homeP : M.home;
          (o.setHome(t[0], t[1]),
            o.from(o.upright ? M.enterP : null, r ? 1 : 1.3),
            r && o.snap(),
            (D = `walk`),
            (k = { k: 0, held: 0, in: !1, dur: r ? 0.4 : ve, done: e }));
        });
      },
    }
  );
}
function Me(e, { reduced: t = !1 }) {
  e.classList.add(`plain`);
  let n = ae(2508),
    r = me({ reduced: t }),
    i = (e) => `url(${re(e)})`,
    a = (t, n) => {
      let r = document.createElement(`div`);
      return (
        (r.className = `sheet ` + t),
        (r.style.backgroundImage = i(n[0])),
        (r.imgs = n.map(() => {
          let e = document.createElement(`img`);
          return (
            (e.alt = ``),
            (e.decoding = `async`),
            (e.draggable = !1),
            r.appendChild(e),
            e
          );
        })),
        e.appendChild(r),
        r
      );
    },
    o = a(`room`, M.tex),
    s = null,
    c = `none`,
    l = [0, 0, 1, 0],
    u = 1,
    d = 1,
    f = null,
    p = !1;
  async function m(e, t) {
    return e.job
      ? e.job
      : (e.job = (async () => {
          for (let r = 0; ; r++)
            try {
              let i = await oe(t, n);
              (await new Promise((t, n) => {
                ((e.onload = t),
                  (e.onerror = n),
                  (e.src = i + (r ? `?again=` + r : ``)));
              }),
                e.classList.add(`on`));
              return;
            } catch {
              await _e(Math.min(1e3 * 2 ** r, 15e3));
            }
        })());
  }
  let h = () => l.indexOf(Math.max(...l));
  function g() {
    let e = h();
    m(o.imgs[e], M.tex[e]).then(() => {
      let e = h();
      o.imgs[e].classList.contains(`on`) &&
        o.imgs.forEach((t, n) => {
          t.style.opacity = +(n === e);
        });
    });
  }
  let _ = (e, t) => {
    let n = u / t.w,
      r = d / t.h;
    e.style.transform = `translate(${u / 2 - t.x * n}px, ${d / 2 - t.y * r}px) scale(${n / N}, ${r / 941})`;
  };
  function v() {
    let e = r.upright ? s.def.focusP : s.def.focus,
      t = Math.max(u / N, d / 941) * 1.05,
      n = u / (N * t),
      i = d / (941 * t);
    _(s.el, { x: P(e[0], n / 2, 1 - n / 2), y: 0.5, w: n, h: i });
  }
  let y = {
      webgl: !1,
      tier: n,
      canvas: e,
      cam: r,
      get where() {
        return c;
      },
      lookReady: () => !0,
      resize() {
        ((u = e.clientWidth || innerWidth),
          (d = e.clientHeight || innerHeight),
          r.resize(u, d),
          s && v());
      },
      frame(e) {
        if (!p) return;
        r.step(e);
        let t = r.view();
        ((t.tx = t.ty = 0), _(o, t));
      },
      setPage(e) {
        if ((f && f.remove(), (f = e), !e)) return;
        let t = Oe(M.paper.map(([e, t]) => [e * N, t * 941])),
          n = e.width,
          r = e.height;
        ((e.className = `page`),
          (e.style.transform = `matrix3d(${[t[0] / n, t[3] / n, 0, t[6] / n, t[1] / r, t[4] / r, 0, t[7] / r, 0, 0, 1, 0, t[2], t[5], 0, 1].join(`,`)})`),
          o.appendChild(e));
      },
      setLooks(e) {
        let t = h();
        ((l = e.slice()), c !== `none` && h() !== t && g());
      },
      snapLooks() {},
      prepare() {
        g();
      },
      setFx() {},
      lean(e, t) {
        r.lean(e, t);
      },
      showDoor(e) {
        let t = de[e];
        return (
          (s = { def: t, el: a(`door`, [t.tex]) }),
          (c = `door`),
          v(),
          s.el.classList.add(`on`),
          m(s.el.imgs[0], t.tex)
        );
      },
      walkIn() {
        let e = r.upright ? M.homeP : M.home;
        return (
          r.setHome(e[0], e[1]),
          r.from(r.upright ? M.enterP : null, t ? 1 : 1.25),
          (p = !0),
          (c = `walk`),
          g(),
          o.classList.add(`on`),
          s.el.classList.remove(`on`),
          _e(t ? 50 : 900).then(() => {
            ((c = `room`), s.el.remove(), (s = null), r.goHome());
          })
        );
      },
    },
    b = () => {
      let e = r.view();
      return ((e.tx = e.ty = 0), e);
    };
  return (
    (y.project = (e, t) => r.project(e, t, b())),
    (y.unproject = (e, t) => r.unproject(e, t, b())),
    y.resize(),
    y
  );
}
var Ne = { Shafi: `shafi`, Hanafi: `hanafi` };
function Pe(e) {
  switch (e) {
    case Ne.Shafi:
      return 1;
    case Ne.Hanafi:
      return 2;
    default:
      throw `Invalid Madhab`;
  }
}
var F = {
    MiddleOfTheNight: `middleofthenight`,
    SeventhOfTheNight: `seventhofthenight`,
    TwilightAngle: `twilightangle`,
    recommended(e) {
      return e.latitude > 48 ? F.SeventhOfTheNight : F.MiddleOfTheNight;
    },
  },
  Fe = class {
    constructor(e, t) {
      ((this.latitude = e), (this.longitude = t));
    }
  },
  Ie = { Nearest: `nearest`, Up: `up`, None: `none` };
function Le(e, t) {
  let n = e.getFullYear(),
    r = e.getMonth(),
    i = e.getDate() + t,
    a = e.getHours(),
    o = e.getMinutes(),
    s = e.getSeconds();
  return new Date(n, r, i, a, o, s);
}
function Re(e, t) {
  return ze(e, t * 60);
}
function ze(e, t) {
  return new Date(e.getTime() + t * 1e3);
}
function Be(e, t = Ie.Nearest) {
  let n = e.getUTCSeconds(),
    r = n >= 30 ? 60 - n : -1 * n;
  return (t === Ie.Up ? (r = 60 - n) : t === Ie.None && (r = 0), ze(e, r));
}
function Ve(e) {
  return !(e % 4 != 0 || (e % 100 == 0 && e % 400 != 0));
}
function He(e) {
  let t = 0,
    n = [
      31,
      Ve(e.getFullYear()) ? 29 : 28,
      31,
      30,
      31,
      30,
      31,
      31,
      30,
      31,
      30,
      31,
    ];
  for (let r = 0; r < e.getMonth(); r++) t += n[r];
  return ((t += e.getDate()), t);
}
function Ue(e) {
  return e instanceof Date && !isNaN(e.valueOf());
}
function I(e) {
  return (e * Math.PI) / 180;
}
function We(e) {
  return (e * 180) / Math.PI;
}
function Ge(e, t) {
  return e - t * Math.floor(e / t);
}
function L(e) {
  return Ge(e, 360);
}
function Ke(e) {
  return e >= -180 && e <= 180 ? e : e - 360 * Math.round(e / 360);
}
var qe = { General: `general`, Ahmer: `ahmer`, Abyad: `abyad` },
  R = {
    meanSolarLongitude(e) {
      let t = e,
        n = 36000.76983 * t,
        r = 3032e-7 * t ** 2;
      return L(280.4664567 + n + r);
    },
    meanLunarLongitude(e) {
      return L(218.3165 + 481267.8813 * e);
    },
    ascendingLunarNodeLongitude(e) {
      let t = e,
        n = 1934.136261 * t,
        r = 0.0020708 * t ** 2,
        i = t ** 3 / 45e4;
      return L(125.04452 - n + r + i);
    },
    meanSolarAnomaly(e) {
      let t = e,
        n = 35999.05029 * t,
        r = 1537e-7 * t ** 2;
      return L(357.52911 + n - r);
    },
    solarEquationOfTheCenter(e, t) {
      let n = e,
        r = I(t),
        i = (1.914602 - 0.004817 * n - 14e-6 * n ** 2) * Math.sin(r),
        a = (0.019993 - 101e-6 * n) * Math.sin(2 * r),
        o = 289e-6 * Math.sin(3 * r);
      return i + a + o;
    },
    apparentSolarLongitude(e, t) {
      let n = e,
        r = t + R.solarEquationOfTheCenter(n, R.meanSolarAnomaly(n)),
        i = 125.04 - 1934.136 * n;
      return L(r - 0.00569 - 0.00478 * Math.sin(I(i)));
    },
    meanObliquityOfTheEcliptic(e) {
      let t = e,
        n = 0.013004167 * t,
        r = 1.639e-7 * t ** 2,
        i = 5.036e-7 * t ** 3;
      return 23.439291 - n - r + i;
    },
    apparentObliquityOfTheEcliptic(e, t) {
      let n = e,
        r = t,
        i = 125.04 - 1934.136 * n;
      return r + 0.00256 * Math.cos(I(i));
    },
    meanSiderealTime(e) {
      let t = e,
        n = 360.98564736629 * (t * 36525 + 2451545 - 2451545),
        r = 387933e-9 * t ** 2,
        i = t ** 3 / 3871e4;
      return L(280.46061837 + n + r - i);
    },
    nutationInLongitude(e, t, n, r) {
      let i = t,
        a = n,
        o = r,
        s = (-17.2 / 3600) * Math.sin(I(o)),
        c = (1.32 / 3600) * Math.sin(2 * I(i)),
        l = (0.23 / 3600) * Math.sin(2 * I(a)),
        u = (0.21 / 3600) * Math.sin(2 * I(o));
      return s - c - l + u;
    },
    nutationInObliquity(e, t, n, r) {
      let i = t,
        a = n,
        o = r,
        s = (9.2 / 3600) * Math.cos(I(o)),
        c = (0.57 / 3600) * Math.cos(2 * I(i)),
        l = (0.1 / 3600) * Math.cos(2 * I(a)),
        u = (0.09 / 3600) * Math.cos(2 * I(o));
      return s + c + l - u;
    },
    altitudeOfCelestialBody(e, t, n) {
      let r = e,
        i = t,
        a = n,
        o = Math.sin(I(r)) * Math.sin(I(i)),
        s = Math.cos(I(r)) * Math.cos(I(i)) * Math.cos(I(a));
      return We(Math.asin(o + s));
    },
    approximateTransit(e, t, n) {
      let r = e,
        i = t,
        a = Ge((n + r * -1 - i) / 360, 1),
        o = Ge((12 - r / 15) / 24, 1);
      return a - o > 0.5 ? a - 1 : o - a > 0.5 ? a + 1 : a;
    },
    correctedTransit(e, t, n, r, i, a) {
      let o = e,
        s = t,
        c = n,
        l = r,
        u = i,
        d = a,
        f = s * -1,
        p = L(c + 360.985647 * o),
        m = L(R.interpolateAngles(l, u, d, o));
      return (o + Ke(p - f - m) / -360) * 24;
    },
    correctedHourAngle(e, t, n, r, i, a, o, s, c, l, u) {
      let d = e,
        f = t,
        p = i,
        m = a,
        h = o,
        g = s,
        _ = c,
        v = l,
        y = u,
        b = n.longitude * -1,
        x = Math.sin(I(f)) - Math.sin(I(n.latitude)) * Math.sin(I(_)),
        ee = Math.cos(I(n.latitude)) * Math.cos(I(_)),
        S = We(Math.acos(x / ee)),
        C = r ? d + S / 360 : d - S / 360,
        w = L(p + 360.985647 * C),
        te = L(R.interpolateAngles(m, h, g, C)),
        ne = R.interpolate(_, v, y, C),
        re = w - b - te;
      return (
        (C +
          (R.altitudeOfCelestialBody(n.latitude, ne, re) - f) /
            (360 *
              Math.cos(I(ne)) *
              Math.cos(I(n.latitude)) *
              Math.sin(I(re)))) *
        24
      );
    },
    interpolate(e, t, n, r) {
      let i = e - t,
        a = n - e,
        o = a - i;
      return e + (r / 2) * (i + a + r * o);
    },
    interpolateAngles(e, t, n, r) {
      let i = L(e - t),
        a = L(n - e),
        o = a - i;
      return e + (r / 2) * (i + a + r * o);
    },
    julianDay(e, t, n, r = 0) {
      let i = Math.trunc,
        a = i(t > 2 ? e : e - 1),
        o = i(t > 2 ? t : t + 12),
        s = n + r / 24,
        c = i(a / 100),
        l = i(2 - c + i(c / 4));
      return i(365.25 * (a + 4716)) + i(30.6001 * (o + 1)) + s + l - 1524.5;
    },
    julianCentury(e) {
      return (e - 2451545) / 36525;
    },
    seasonAdjustedMorningTwilight(e, t, n, r) {
      let i = 75 + (28.65 / 55) * Math.abs(e),
        a = 75 + (19.44 / 55) * Math.abs(e),
        o = 75 + (32.74 / 55) * Math.abs(e),
        s = 75 + (48.1 / 55) * Math.abs(e),
        c = (function () {
          let r = R.daysSinceSolstice(t, n, e);
          return r < 91
            ? i + ((a - i) / 91) * r
            : r < 137
              ? a + ((o - a) / 46) * (r - 91)
              : r < 183
                ? o + ((s - o) / 46) * (r - 137)
                : r < 229
                  ? s + ((o - s) / 46) * (r - 183)
                  : r < 275
                    ? o + ((a - o) / 46) * (r - 229)
                    : a + ((i - a) / 91) * (r - 275);
        })();
      return ze(r, Math.round(c * -60));
    },
    seasonAdjustedEveningTwilight(e, t, n, r, i) {
      let a, o, s, c;
      i === qe.Ahmer
        ? ((a = 62 + (17.4 / 55) * Math.abs(e)),
          (o = 62 - (7.16 / 55) * Math.abs(e)),
          (s = 62 + (5.12 / 55) * Math.abs(e)),
          (c = 62 + (19.44 / 55) * Math.abs(e)))
        : i === qe.Abyad
          ? ((a = 75 + (25.6 / 55) * Math.abs(e)),
            (o = 75 + (7.16 / 55) * Math.abs(e)),
            (s = 75 + (36.84 / 55) * Math.abs(e)),
            (c = 75 + (81.84 / 55) * Math.abs(e)))
          : ((a = 75 + (25.6 / 55) * Math.abs(e)),
            (o = 75 + (2.05 / 55) * Math.abs(e)),
            (s = 75 - (9.21 / 55) * Math.abs(e)),
            (c = 75 + (6.14 / 55) * Math.abs(e)));
      let l = (function () {
        let r = R.daysSinceSolstice(t, n, e);
        return r < 91
          ? a + ((o - a) / 91) * r
          : r < 137
            ? o + ((s - o) / 46) * (r - 91)
            : r < 183
              ? s + ((c - s) / 46) * (r - 137)
              : r < 229
                ? c + ((s - c) / 46) * (r - 183)
                : r < 275
                  ? s + ((o - s) / 46) * (r - 229)
                  : o + ((a - o) / 91) * (r - 275);
      })();
      return ze(r, Math.round(l * 60));
    },
    daysSinceSolstice(e, t, n) {
      let r,
        i = Ve(t) ? 173 : 172,
        a = Ve(t) ? 366 : 365;
      return (
        n >= 0
          ? ((r = e + 10), r >= a && (r -= a))
          : ((r = e - i), r < 0 && (r += a)),
        r
      );
    },
  },
  Je = class {
    constructor(e) {
      let t = R.julianCentury(e),
        n = R.meanSolarLongitude(t),
        r = R.meanLunarLongitude(t),
        i = R.ascendingLunarNodeLongitude(t),
        a = I(R.apparentSolarLongitude(t, n)),
        o = R.meanSiderealTime(t),
        s = R.nutationInLongitude(t, n, r, i),
        c = R.nutationInObliquity(t, n, r, i),
        l = R.meanObliquityOfTheEcliptic(t),
        u = I(R.apparentObliquityOfTheEcliptic(t, l));
      ((this.declination = We(Math.asin(Math.sin(u) * Math.sin(a)))),
        (this.rightAscension = L(
          We(Math.atan2(Math.cos(u) * Math.sin(a), Math.cos(a))),
        )),
        (this.apparentSiderealTime =
          o + (s * 3600 * Math.cos(I(l + c))) / 3600));
    }
  },
  Ye = class {
    constructor(e, t) {
      let n = R.julianDay(e.getFullYear(), e.getMonth() + 1, e.getDate(), 0);
      ((this.observer = t),
        (this.solar = new Je(n)),
        (this.prevSolar = new Je(n - 1)),
        (this.nextSolar = new Je(n + 1)));
      let r = R.approximateTransit(
          t.longitude,
          this.solar.apparentSiderealTime,
          this.solar.rightAscension,
        ),
        i = -50 / 60;
      ((this.approxTransit = r),
        (this.transit = R.correctedTransit(
          r,
          t.longitude,
          this.solar.apparentSiderealTime,
          this.solar.rightAscension,
          this.prevSolar.rightAscension,
          this.nextSolar.rightAscension,
        )),
        (this.sunrise = R.correctedHourAngle(
          r,
          i,
          t,
          !1,
          this.solar.apparentSiderealTime,
          this.solar.rightAscension,
          this.prevSolar.rightAscension,
          this.nextSolar.rightAscension,
          this.solar.declination,
          this.prevSolar.declination,
          this.nextSolar.declination,
        )),
        (this.sunset = R.correctedHourAngle(
          r,
          i,
          t,
          !0,
          this.solar.apparentSiderealTime,
          this.solar.rightAscension,
          this.prevSolar.rightAscension,
          this.nextSolar.rightAscension,
          this.solar.declination,
          this.prevSolar.declination,
          this.nextSolar.declination,
        )));
    }
    hourAngle(e, t) {
      return R.correctedHourAngle(
        this.approxTransit,
        e,
        this.observer,
        t,
        this.solar.apparentSiderealTime,
        this.solar.rightAscension,
        this.prevSolar.rightAscension,
        this.nextSolar.rightAscension,
        this.solar.declination,
        this.prevSolar.declination,
        this.nextSolar.declination,
      );
    }
    afternoon(e) {
      let t = Math.abs(this.observer.latitude - this.solar.declination),
        n = e + Math.tan(I(t)),
        r = We(Math.atan(1 / n));
      return this.hourAngle(r, !0);
    }
  },
  Xe = {
    AqrabBalad: `AqrabBalad`,
    AqrabYaum: `AqrabYaum`,
    Unresolved: `Unresolved`,
  },
  Ze = 0.5,
  Qe = 65,
  $e = (e) => !isNaN(e.sunrise) && !isNaN(e.sunset),
  et = (e, t, n = 1, r = 1) => {
    if (n > 183) return null;
    let i = new Date(t.getTime());
    i.setDate(i.getDate() + r * n);
    let a = Le(i, 1),
      o = new Ye(i, e),
      s = new Ye(a, e);
    return !$e(o) || !$e(s)
      ? et(e, t, n + (r > 0 ? 0 : 1), -r)
      : {
          date: t,
          tomorrow: a,
          coordinates: e,
          solarTime: o,
          tomorrowSolarTime: s,
        };
  },
  tt = (e, t, n) => {
    let r = new Ye(t, { ...e, latitude: n }),
      i = Le(t, 1),
      a = new Ye(i, { ...e, latitude: n });
    return !$e(r) || !$e(a)
      ? Math.abs(n) >= Qe
        ? tt(e, t, n - Math.sign(n) * Ze)
        : null
      : {
          date: t,
          tomorrow: i,
          coordinates: new Fe(n, e.longitude),
          solarTime: r,
          tomorrowSolarTime: a,
        };
  },
  nt = (e, t, n) => {
    let r = {
      date: t,
      tomorrow: Le(t, 1),
      coordinates: n,
      solarTime: new Ye(t, n),
      tomorrowSolarTime: new Ye(Le(t, 1), n),
    };
    switch (e) {
      case Xe.AqrabYaum:
        return et(n, t) || r;
      case Xe.AqrabBalad: {
        let { latitude: e } = n;
        return tt(n, t, e - Math.sign(e) * Ze) || r;
      }
      default:
        return r;
    }
  };
function rt(e) {
  "@babel/helpers - typeof";
  return (
    (rt =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    rt(e)
  );
}
function it(e, t) {
  if (rt(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (rt(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function at(e) {
  var t = it(e, `string`);
  return rt(t) == `symbol` ? t : t + ``;
}
function ot(e, t, n) {
  return (
    (t = at(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
var z = class {
    constructor(e, t = 0, n = 0, r = 0, i = 0) {
      (ot(this, `madhab`, Ne.Shafi),
        ot(this, `highLatitudeRule`, F.MiddleOfTheNight),
        ot(this, `adjustments`, {
          fajr: 0,
          sunrise: 0,
          dhuhr: 0,
          asr: 0,
          maghrib: 0,
          isha: 0,
        }),
        ot(this, `methodAdjustments`, {
          fajr: 0,
          sunrise: 0,
          dhuhr: 0,
          asr: 0,
          maghrib: 0,
          isha: 0,
        }),
        ot(this, `polarCircleResolution`, Xe.Unresolved),
        ot(this, `rounding`, Ie.Nearest),
        ot(this, `shafaq`, qe.General),
        (this.method = e),
        (this.fajrAngle = t),
        (this.ishaAngle = n),
        (this.ishaInterval = r),
        (this.maghribAngle = i),
        this.method === null && (this.method = `Other`));
    }
    nightPortions() {
      switch (this.highLatitudeRule) {
        case F.MiddleOfTheNight:
          return { fajr: 1 / 2, isha: 1 / 2 };
        case F.SeventhOfTheNight:
          return { fajr: 1 / 7, isha: 1 / 7 };
        case F.TwilightAngle:
          return { fajr: this.fajrAngle / 60, isha: this.ishaAngle / 60 };
        default:
          throw `Invalid high latitude rule found when attempting to compute night portions: ${this.highLatitudeRule}`;
      }
    }
  },
  st = {
    MuslimWorldLeague() {
      let e = new z(`MuslimWorldLeague`, 18, 17);
      return ((e.methodAdjustments.dhuhr = 1), e);
    },
    Egyptian() {
      let e = new z(`Egyptian`, 19.5, 17.5);
      return ((e.methodAdjustments.dhuhr = 1), e);
    },
    Karachi() {
      let e = new z(`Karachi`, 18, 18);
      return ((e.methodAdjustments.dhuhr = 1), e);
    },
    UmmAlQura() {
      return new z(`UmmAlQura`, 18.5, 0, 90);
    },
    Dubai() {
      let e = new z(`Dubai`, 18.2, 18.2);
      return (
        (e.methodAdjustments = {
          ...e.methodAdjustments,
          sunrise: -3,
          dhuhr: 3,
          asr: 3,
          maghrib: 3,
        }),
        e
      );
    },
    MoonsightingCommittee() {
      let e = new z(`MoonsightingCommittee`, 18, 18);
      return (
        (e.methodAdjustments = {
          ...e.methodAdjustments,
          dhuhr: 5,
          maghrib: 3,
        }),
        e
      );
    },
    NorthAmerica() {
      let e = new z(`NorthAmerica`, 15, 15);
      return ((e.methodAdjustments.dhuhr = 1), e);
    },
    Kuwait() {
      return new z(`Kuwait`, 18, 17.5);
    },
    Qatar() {
      return new z(`Qatar`, 18, 0, 90);
    },
    Singapore() {
      let e = new z(`Singapore`, 20, 18);
      return ((e.methodAdjustments.dhuhr = 1), (e.rounding = Ie.Up), e);
    },
    Tehran() {
      return new z(`Tehran`, 17.7, 14, 0, 4.5);
    },
    Turkey() {
      let e = new z(`Turkey`, 18, 17);
      return (
        (e.methodAdjustments = {
          ...e.methodAdjustments,
          sunrise: -7,
          dhuhr: 5,
          asr: 4,
          maghrib: 7,
        }),
        e
      );
    },
    Other() {
      return new z(`Other`, 0, 0);
    },
  },
  B = {
    Fajr: `fajr`,
    Sunrise: `sunrise`,
    Dhuhr: `dhuhr`,
    Asr: `asr`,
    Maghrib: `maghrib`,
    Isha: `isha`,
    None: `none`,
  },
  V = class {
    constructor(e) {
      return (
        (this.hours = Math.floor(e)),
        (this.minutes = Math.floor((e - this.hours) * 60)),
        (this.seconds = Math.floor(
          (e - (this.hours + this.minutes / 60)) * 60 * 60,
        )),
        this
      );
    }
    utcDate(e, t, n) {
      return new Date(
        Date.UTC(e, t, n, this.hours, this.minutes, this.seconds),
      );
    }
  },
  ct = 55,
  lt = class {
    constructor(e, t, n) {
      ((this.coordinates = e),
        (this.date = t),
        (this.calculationParameters = n));
      let r = new Ye(t, e),
        i,
        a,
        o,
        s,
        c,
        l,
        u,
        d;
      ((o = new V(r.transit).utcDate(
        t.getFullYear(),
        t.getMonth(),
        t.getDate(),
      )),
        (a = new V(r.sunrise).utcDate(
          t.getFullYear(),
          t.getMonth(),
          t.getDate(),
        )),
        (c = new V(r.sunset).utcDate(
          t.getFullYear(),
          t.getMonth(),
          t.getDate(),
        )));
      let f = Le(t, 1),
        p = new Ye(f, e),
        m = n.polarCircleResolution;
      if ((!Ue(a) || !Ue(c) || isNaN(p.sunrise)) && m !== Xe.Unresolved) {
        let n = nt(m, t, e);
        ((r = n.solarTime), (p = n.tomorrowSolarTime));
        let i = [t.getFullYear(), t.getMonth(), t.getDate()];
        ((o = new V(r.transit).utcDate(...i)),
          (a = new V(r.sunrise).utcDate(...i)),
          (c = new V(r.sunset).utcDate(...i)));
      }
      s = new V(r.afternoon(Pe(n.madhab))).utcDate(
        t.getFullYear(),
        t.getMonth(),
        t.getDate(),
      );
      let h = new V(p.sunrise).utcDate(
          f.getFullYear(),
          f.getMonth(),
          f.getDate(),
        ),
        g = (Number(h) - Number(c)) / 1e3;
      ((i = new V(r.hourAngle(-1 * n.fajrAngle, !1)).utcDate(
        t.getFullYear(),
        t.getMonth(),
        t.getDate(),
      )),
        n.method === `MoonsightingCommittee` &&
          e.latitude >= ct &&
          ((d = g / 7), (i = ze(a, -d))));
      let _ = (function () {
        return n.method === `MoonsightingCommittee`
          ? R.seasonAdjustedMorningTwilight(
              e.latitude,
              He(t),
              t.getFullYear(),
              a,
            )
          : ((d = n.nightPortions().fajr * g), ze(a, -d));
      })();
      if (((isNaN(i.getTime()) || _ > i) && (i = _), n.ishaInterval > 0))
        u = Re(c, n.ishaInterval);
      else {
        ((u = new V(r.hourAngle(-1 * n.ishaAngle, !0)).utcDate(
          t.getFullYear(),
          t.getMonth(),
          t.getDate(),
        )),
          n.method === `MoonsightingCommittee` &&
            e.latitude >= ct &&
            ((d = g / 7), (u = ze(c, d))));
        let i = (function () {
          return n.method === `MoonsightingCommittee`
            ? R.seasonAdjustedEveningTwilight(
                e.latitude,
                He(t),
                t.getFullYear(),
                c,
                n.shafaq,
              )
            : ((d = n.nightPortions().isha * g), ze(c, d));
        })();
        (isNaN(u.getTime()) || i < u) && (u = i);
      }
      if (((l = c), n.maghribAngle)) {
        let e = new V(r.hourAngle(-1 * n.maghribAngle, !0)).utcDate(
          t.getFullYear(),
          t.getMonth(),
          t.getDate(),
        );
        c < e && u > e && (l = e);
      }
      let v = (n.adjustments.fajr || 0) + (n.methodAdjustments.fajr || 0),
        y = (n.adjustments.sunrise || 0) + (n.methodAdjustments.sunrise || 0),
        b = (n.adjustments.dhuhr || 0) + (n.methodAdjustments.dhuhr || 0),
        x = (n.adjustments.asr || 0) + (n.methodAdjustments.asr || 0),
        ee = (n.adjustments.maghrib || 0) + (n.methodAdjustments.maghrib || 0),
        S = (n.adjustments.isha || 0) + (n.methodAdjustments.isha || 0);
      ((this.fajr = Be(Re(i, v), n.rounding)),
        (this.sunrise = Be(Re(a, y), n.rounding)),
        (this.dhuhr = Be(Re(o, b), n.rounding)),
        (this.asr = Be(Re(s, x), n.rounding)),
        (this.sunset = Be(c, n.rounding)),
        (this.maghrib = Be(Re(l, ee), n.rounding)),
        (this.isha = Be(Re(u, S), n.rounding)));
    }
    timeForPrayer(e) {
      return e === B.Fajr
        ? this.fajr
        : e === B.Sunrise
          ? this.sunrise
          : e === B.Dhuhr
            ? this.dhuhr
            : e === B.Asr
              ? this.asr
              : e === B.Maghrib
                ? this.maghrib
                : e === B.Isha
                  ? this.isha
                  : null;
    }
    currentPrayer(e = new Date()) {
      return e >= this.isha
        ? B.Isha
        : e >= this.maghrib
          ? B.Maghrib
          : e >= this.asr
            ? B.Asr
            : e >= this.dhuhr
              ? B.Dhuhr
              : e >= this.sunrise
                ? B.Sunrise
                : e >= this.fajr
                  ? B.Fajr
                  : B.None;
    }
    nextPrayer(e = new Date()) {
      return e >= this.isha
        ? B.None
        : e >= this.maghrib
          ? B.Isha
          : e >= this.asr
            ? B.Maghrib
            : e >= this.dhuhr
              ? B.Asr
              : e >= this.sunrise
                ? B.Dhuhr
                : e >= this.fajr
                  ? B.Sunrise
                  : B.Fajr;
    }
  },
  ut = `Asia/Karachi`,
  dt = Date.UTC(2027, 1, 8),
  ft = 864e5,
  pt = 18e6,
  mt = {
    hall: {
      name: `Naseeha Main Hall`,
      map: `https://maps.app.goo.gl/sydgJyxg5EHUauQd8`,
      note: `Morning bayan, talks and the 27th night programme.`,
    },
    masjid: {
      name: `Campus Masjid`,
      map: ``,
      note: `Taraweeh, I’tikaf and Tahajjud.`,
    },
    ground: { name: `Community Ground`, map: ``, note: `Eid community Namaz.` },
  },
  ht = {
    "Asia/Karachi": {
      name: `Lahore`,
      at: [31.5204, 74.3587],
      method: `Karachi`,
    },
    "Asia/Dubai": { name: `Dubai`, at: [25.2048, 55.2708], method: `Dubai` },
    "Europe/London": {
      name: `London`,
      at: [51.5074, -0.1278],
      method: `MuslimWorldLeague`,
    },
    "America/New_York": {
      name: `New York`,
      at: [40.7128, -74.006],
      method: `MuslimWorldLeague`,
    },
    "America/Los_Angeles": {
      name: `Los Angeles`,
      at: [34.0522, -118.2437],
      method: `MuslimWorldLeague`,
    },
    "Australia/Sydney": {
      name: `Sydney`,
      at: [-33.8688, 151.2093],
      method: `MuslimWorldLeague`,
    },
  },
  gt = Object.entries(ht).map(([e, t]) => [e, t.name]),
  _t = (e) => e in ht,
  vt = (e) => ht[e].name,
  yt = (e, t, n) => Math.max(t, Math.min(n, e)),
  bt = (e) => (e < 10 ? `0` : ``) + e,
  xt = {};
function St(e) {
  return (
    xt[e] ||
    (xt[e] = new Intl.DateTimeFormat(`en-US`, {
      timeZone: e,
      hourCycle: `h23`,
      year: `numeric`,
      month: `numeric`,
      day: `numeric`,
      hour: `numeric`,
      minute: `numeric`,
      second: `numeric`,
    }))
  );
}
function Ct(e, t) {
  let n = {};
  return (
    St(t)
      .formatToParts(e)
      .forEach((e) => {
        n[e.type] = parseInt(e.value, 10);
      }),
    n.hour === 24 && (n.hour = 0),
    n
  );
}
function wt(e, t) {
  let n = Ct(t, e);
  return (
    Date.UTC(n.year, n.month - 1, n.day, n.hour, n.minute, n.second) -
    Math.floor(t / 1e3) * 1e3
  );
}
function Tt(e, t) {
  let n = Ct(e, t),
    r = n.hour * 3600 + n.minute * 60 + n.second;
  return {
    min: r / 60,
    sec: r,
    key: n.year + `-` + bt(n.month) + `-` + bt(n.day),
    dn: Math.round((Date.UTC(n.year, n.month - 1, n.day) - dt) / ft) + 1,
  };
}
function Et(e, t) {
  let n = dt + (t - 1) * ft;
  return n - wt(e, n + 432e5);
}
var Dt = (e, t) =>
    new Intl.DateTimeFormat(`en-GB`, {
      hour: `numeric`,
      minute: `2-digit`,
      hour12: !0,
      timeZone: t,
    }).format(e),
  Ot = (e, t) =>
    new Intl.DateTimeFormat(`en-GB`, {
      weekday: `short`,
      day: `numeric`,
      month: `short`,
      timeZone: t,
    }).format(e),
  kt = (e) => {
    let t = Math.floor(e / 60) % 24,
      n = Math.floor(e % 60);
    return ((t + 11) % 12) + 1 + `:` + bt(n) + (t < 12 ? ` am` : ` pm`);
  };
function At(e) {
  let t = Math.max(0, Math.floor(e / 1e3));
  if (t >= 86400) {
    let e = Math.floor(t / 86400);
    return e + (e === 1 ? ` day` : ` days`);
  }
  return (
    bt(Math.floor(t / 3600)) +
    `:` +
    bt(Math.floor(t / 60) % 60) +
    `:` +
    bt(t % 60)
  );
}
var jt = (e) =>
    e > 33
      ? `After Ramadan`
      : e > 31
        ? `Eid, day ` + (e - 30)
        : e === 31
          ? `Eid day`
          : e < 0
            ? `Before Ramadan`
            : e < 1
              ? `Ramadan eve`
              : `Day ` + e,
  Mt = {};
function Nt(e, t) {
  let n = t,
    r = e + n;
  if (Mt[r]) return Mt[r];
  let i = ht[e],
    a = new Date(dt + (n - 1) * ft),
    o = st[i.method]();
  o.rounding = Ie.None;
  let s = new lt(
    new Fe(i.at[0], i.at[1]),
    new Date(a.getUTCFullYear(), a.getUTCMonth(), a.getUTCDate()),
    o,
  );
  return (Mt[r] = {
    fajr: Math.floor(Tt(s.fajr.getTime(), e).min),
    iftar: Math.ceil(Tt(s.maghrib.getTime(), e).min),
  });
}
var H = [],
  Pt = [
    `Fasting with purpose`,
    `Seeking forgiveness`,
    `The Qur’an in daily life`,
    `Gratitude in hardship`,
    `Family and Ramadan`,
    `Preparing for the last ten nights`,
  ],
  Ft = [
    `Ustadha Maryam`,
    `Shaykh Bilal`,
    `Ustadh Hamza`,
    `Dr. Aisha`,
    `Ustadh Yusuf`,
    `Shaykh Omar`,
  ];
function It(e, t, n, r) {
  let i = dt + (e - 1) * ft + Math.round(t) * 6e4 - pt;
  H.push({
    id: r.type + `-` + e,
    day: e,
    start: i,
    end: i + n * 6e4,
    modes: [],
    venue: null,
    note: ``,
    ...r,
  });
}
var Lt = (e) => {
  let [t, n] = e.split(`:`).map(Number);
  return t * 60 + n;
};
for (let e = 1; e <= 30; e++)
  It(e - 1, Lt(`20:15`), 120, {
    title: `Taraweeh, night ` + e,
    who: `Qari team`,
    type: `Taraweeh`,
    modes: [`inperson`, `live`],
    venue: `masjid`,
    note: e === 30 ? `If the moon is not sighted.` : ``,
  });
for (let e = 1; e <= 30; e++)
  (e >= 21 &&
    It(e, Lt(`02:30`), 60, {
      title: `Tahajjud, night ` + e,
      who: `Qari team`,
      type: `Tahajjud`,
      modes: [`inperson`, `live`],
      venue: `masjid`,
    }),
    It(e, Lt(`06:00`), 45, {
      title: `Morning Bayan, day ` + e,
      who: `Shaykh Bilal`,
      type: `Bayan`,
      modes: [`inperson`, `live`],
      venue: `hall`,
    }),
    e === 20 &&
      It(e, Lt(`15:30`), 60, {
        title: `I’tikaf check-in`,
        who: `Organising team`,
        type: `Itikaf`,
        modes: [`inperson`],
        venue: `masjid`,
      }),
    It(e, Nt(ut, e).iftar - 70, 55, {
      title: `B4 Iftar, episode ` + e,
      who: `with ` + Ft[(e - 1) % Ft.length],
      topic: Pt[(e - 1) % Pt.length],
      type: `Podcast`,
      modes: [`live`, `recorded`],
      ep: e,
    }));
(It(26, Lt(`22:45`), 225, {
  title: `The 27th night programme`,
  who: `Multiple speakers`,
  type: `Talk`,
  modes: [`inperson`, `live`],
  venue: `hall`,
}),
  It(31, Lt(`08:00`), 60, {
    title: `Eid community Namaz`,
    who: `Imam and the Naseeha team`,
    type: `Eid`,
    modes: [`inperson`, `live`],
    venue: `ground`,
    note: `Date confirmed after the moon is sighted.`,
  }),
  H.sort((e, t) => e.start - t.start));
var Rt = H.find((e) => e.type === `Eid`),
  zt = [
    {
      ar: `إِنَّ مَعَ الْعُسْرِ يُسْرًا`,
      en: `Indeed, with hardship comes ease.`,
      kind: `verse`,
      src: `Qur’an 94:6`,
    },
    {
      ar: `وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ`,
      en: `And when My servants ask you about Me, I am near.`,
      kind: `verse`,
      src: `From Qur’an 2:186`,
    },
    {
      ar: `يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ`,
      en: `Allah intends ease for you, and does not intend hardship for you.`,
      kind: `verse`,
      src: `From Qur’an 2:185`,
    },
    {
      ar: `اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي`,
      en: `O Allah, You are Pardoning and love to pardon, so pardon me.`,
      kind: `dua`,
      src: `For the last ten nights · Tirmidhi`,
    },
    {
      ar: `مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ`,
      en: `Whoever fasts Ramadan with faith and hope for reward will have his past sins forgiven.`,
      kind: `hadith`,
      src: `Bukhari and Muslim`,
    },
    {
      ar: `لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ`,
      en: `The Night of Power is better than a thousand months.`,
      kind: `verse`,
      src: `Qur’an 97:3`,
    },
    {
      ar: `اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ لَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ`,
      en: `Allah is the Greatest, Allah is the Greatest. There is no god but Allah. Allah is the Greatest, Allah is the Greatest, and all praise belongs to Allah.`,
      kind: `takbeer`,
      src: `The takbeer of Eid`,
    },
  ];
function Bt(e) {
  return e === 31
    ? zt[6]
    : e === 27
      ? zt[5]
      : e >= 21 && e % 2 == 1
        ? zt[3]
        : zt[[0, 1, 2, 4][(Math.max(e, 1) - 1) % 4]];
}
var Vt = (e) =>
    e.hijri === 31
      ? `Eid takbeer`
      : (e.night ? `Tonight’s ` : `Today’s `) + Bt(e.hijri).kind,
  Ht = {
    night: `Night`,
    suhoor: `Sehri`,
    fajr: `Fajr`,
    day: `Daytime`,
    golden: `Almost Iftar`,
    iftar: `Iftar`,
  };
function Ut(e, t) {
  return e < t.fajr - 90
    ? `night`
    : e < t.fajr
      ? `suhoor`
      : e < t.fajr + 60
        ? `fajr`
        : e < t.iftar - 45
          ? `day`
          : e < t.iftar
            ? `golden`
            : e < t.iftar + 30
              ? `iftar`
              : `night`;
}
function Wt(e, t) {
  let n = Tt(e, t),
    r = n.dn < 1,
    i = yt(n.dn, 1, 31),
    a = n.dn > 33,
    o = Nt(t, n.dn),
    s = Ut(n.min, o),
    c = Math.floor(e / 1e3) * 1e3 - n.sec * 1e3,
    l = n.min - o.iftar,
    u = l >= 0,
    d = !r && i === 31 && !a,
    f = !r && i === 30 && u,
    p = Math.max(0, n.dn + +!!u),
    m = p >= 1 && p <= 30 && (u || n.min < o.fajr) ? p : 0,
    h = r ? 1 : i + +!!u,
    g =
      a || d || h > 30
        ? null
        : { dn: h, ...Nt(t, h), sehriOver: !r && !u && n.min >= o.fajr },
    _,
    v,
    y;
  r
    ? ((_ = Et(t, 1) + g.fajr * 6e4),
      (v = `Ramadan begins in`),
      (y = `First fast, `))
    : a
      ? ((_ = 0), (v = `Ramadan has ended`), (y = ``))
      : (d || f) && e >= Rt.start
        ? ((_ = 0), (v = `Eid Mubarak`), (y = ``))
        : d || f
          ? ((_ = Rt.start), (v = `Eid Namaz in`), (y = `Namaz in Lahore, `))
          : n.min < o.fajr
            ? ((_ = c + o.fajr * 6e4), (v = `Sehri ends in`), (y = `Fajr at `))
            : u
              ? ((_ = c + (1440 + g.fajr) * 6e4),
                (v = `Sehri ends in`),
                (y = `Fajr at `))
              : ((_ = c + o.iftar * 6e4), (v = `Iftar in`), (y = `Iftar at `));
  let b = H.filter(
    (t) => t.modes.includes(`live`) && t.start <= e && e < t.end,
  );
  return {
    now: e,
    tz: t,
    L: n,
    dn: i,
    ct: o,
    phase: s,
    tgt: _,
    lbl: v,
    at: y,
    before: r,
    over: a,
    eid: d,
    eidNight: f,
    night: m,
    hijri: p,
    fast: g,
    sinceIftar: l,
    live: b[0] || null,
    podcastLive: b.find((e) => e.type === `Podcast`) || null,
    taraweehLive: b.find((e) => e.type === `Taraweeh`) || null,
    lastTen: m >= 21,
    night27: m === 27,
    moonAge: Gt(n.dn, u),
  };
}
function Gt(e, t) {
  return e >= 30 && (t || e > 30)
    ? (1.3 + (e - 30)) % 29.53
    : e < 1
      ? e === 0 && t
        ? 1.3
        : (((29.3 + e) % 29.53) + 29.53) % 29.53
      : e + 0.3;
}
function Kt(e) {
  if (e.moonAge < 1.2 || e.moonAge > 28.4) return !1;
  let t = ((((e.L.min / 60 - 12 - e.moonAge * 0.8128) % 24) + 36) % 24) - 12;
  return Math.abs(t) < 6.2;
}
function qt(e, t, n) {
  return H.filter((n) => n.end > e && t(n)).slice(0, n);
}
function Jt(e, t, n) {
  return H.filter((n) => n.end <= e && t(n))
    .slice(-n)
    .reverse();
}
function Yt(e) {
  return H.filter((t) => t.day === e);
}
var Xt = (e) => new Date(e).toISOString().replace(/[-:]|\.\d{3}/g, ``);
function Zt(e) {
  let t = e.L.min,
    n = e.ct.fajr,
    r = e.ct.iftar,
    i = (e, t, n) => {
      let r = yt((n - e) / (t - e), 0, 1);
      return r * r * (3 - 2 * r);
    },
    a = 0,
    o = 0,
    s = 0,
    c = 0;
  return (
    t < n - 80
      ? (c = 1)
      : t < n - 40
        ? ((o = i(n - 80, n - 40, t)), (c = 1 - o))
        : t < n + 15
          ? (o = 1)
          : t < n + 70
            ? ((a = i(n + 15, n + 70, t)), (o = 1 - a))
            : t < r - 240
              ? (a = 1)
              : t < r - 40
                ? ((s = i(r - 240, r - 40, t)), (a = 1 - s))
                : t < r + 0.2
                  ? (s = 1)
                  : t < r + 3.2
                    ? ((o = i(r + 0.2, r + 3.2, t)), (s = 1 - o))
                    : t < r + 22
                      ? (o = 1)
                      : t < r + 50
                        ? ((c = i(r + 22, r + 50, t)), (o = 1 - c))
                        : (c = 1),
    [a, o, s, c]
  );
}
var U = (e, t = ``) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"${t}>${e}</svg>`,
  Qt = {
    window: U(`<path d="M5 20.5V11c0-4 3-6.6 7-8.2 4 1.6 7 4.2 7 8.2v9.5z"/>`),
    mat: U(
      `<rect x="6.5" y="4" width="11" height="16" rx="1"/><rect x="9.2" y="7" width="5.6" height="10" rx="2.8"/><path d="M7.5 2v2M10.5 2v2M13.5 2v2M16.5 2v2M7.5 20v2M10.5 20v2M13.5 20v2M16.5 20v2"/>`,
    ),
    podcast: U(
      `<rect x="9" y="2.8" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>`,
    ),
    calendar: U(
      `<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>`,
    ),
    table: U(
      `<path d="M3.5 11.5h17a8.5 8.5 0 0 1-17 0zM9 20.5h6"/><path d="M6.8 11.5a2.6 2.6 0 0 1 5.2 0M12 11.5a2.6 2.6 0 0 1 5.2 0M9.4 9.1a2.6 2.6 0 0 1 5.2 0"/>`,
    ),
    moment: U(
      `<rect x="3" y="6.5" width="18" height="13" rx="1.5"/><path d="M9.5 6.5L12 4l2.5 2.5M6.8 15.5l3-3.2 2.4 2.2 2.2-1.8 2.8 2.8"/>`,
    ),
    scope: U(
      `<path d="M3.2 13.2l11.6-6 1.9 3.7-11.6 6zM14.8 7.2l3.4-1.8 2.2 4.2-3.7 1.3M10 15l-3 6.5M10 15l4 6.5M2.6 15.6l1.6-.8"/>`,
    ),
    map: U(
      `<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>`,
    ),
    journal: U(
      `<path d="M12 6.5C10 5.1 7.400 4.700 4 5v13c3.400-.3 6 .1 8 1.500 2-1.400 4.600-1.800 8-1.500V5c-3.400-.3-6 .1-8 1.500zM12 6.500v13"/>`,
    ),
  },
  $t = U(`<path d="M14.5 5.500L8 12l6.500 6.500"/>`),
  en = U(`<path d="M5.500 9.500L12 16l6.500-6.500"/>`),
  tn = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.200v13.600a.6.600 0 0 0 .900.500l11-6.800a.6.600 0 0 0 0-1L8.900 4.700a.6.600 0 0 0-.9.500z" fill="currentColor"/></svg>`,
  nn = U(`<path d="M7 3.500h10v17l-5-4.200-5 4.200z"/>`),
  rn = U(
    `<path d="M14 4.500l5 5-5 5"/><path d="M19 9.500h-6.500A7 7 0 0 0 5.500 16.500v3"/>`,
  ),
  an = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.7" fill="currentColor"/><circle cx="12" cy="12" r="1.7" fill="currentColor"/><circle cx="19" cy="12" r="1.7" fill="currentColor"/></svg>`,
  on = U(
    `<rect x="3.500" y="5" width="17" height="15.500" rx="2.500"/><path d="M3.500 10h17M8 3v4M16 3v4M12 12.700v5M9.500 15.200h5"/>`,
  ),
  sn = U(
    `<path d="M3.500 6.500l5.500-2.300 6 2.300 5.500-2.300v13.300L15 19.800l-6-2.300-5.500 2.300zM9 4.200v13.300M15 6.500v13.300"/>`,
  ),
  cn = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.500s-7-6.500-7-11.800a7 7 0 0 1 14 0c0 5.300-7 11.800-7 11.800z" fill="currentColor"/><circle cx="12" cy="9.800" r="2.600" fill="#F6EFE6"/></svg>`,
  ln = U(
    `<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>`,
  ),
  un = {
    window: `Today & Iftar Countdown`,
    mat: `Taraweeh`,
    podcast: `B4 Iftar`,
    calendar: `Schedule`,
    table: `Sehri & Iftar Times`,
    moment: `Today’s Verse`,
    scope: `Eid`,
    map: `Venues (Lahore)`,
    journal: `My Ramadan`,
  },
  dn = {
    window: `Today`,
    mat: `Taraweeh`,
    podcast: `B4 Iftar`,
    calendar: `Schedule`,
    table: `Sehri & Iftar`,
    moment: `Today’s verse`,
    scope: `Eid`,
    map: `Venues`,
    journal: `My Ramadan`,
  },
  fn = (e) =>
    ({ Taraweeh: `mat`, Podcast: `podcast`, Eid: `scope` })[e.type] ||
    `calendar`,
  pn = `https://www.youtube.com/@NaseehaInstitute`,
  W = (e) =>
    String(e).replace(
      /[&<>"]/g,
      (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` })[e],
    ),
  mn = () => {
    try {
      return location.href.split(`#`)[0];
    } catch {
      return ``;
    }
  },
  hn = (e) => `https://wa.me/?text=` + encodeURIComponent(e),
  gn = (e, t, n, r) =>
    `<${r.startsWith(`href`) ? `a` : `button`} class="ibtn ${e}" aria-label="${t}" title="${t}" ${r}>${n}</${r.startsWith(`href`) ? `a` : `button`}>`;
function _n(e, t, n) {
  let r = t ? `<span class="b now">On now</span>` : ``;
  return (
    e.modes.includes(`live`) &&
      !t &&
      (r += `<span class="b line">${n ? `Recording` : e.type === `Taraweeh` ? `Live audio` : `Live on YouTube`}</span>`),
    e.modes.includes(`inperson`) &&
      !n &&
      (r += `<span class="b">In Lahore</span>`),
    r
  );
}
function vn(e, t) {
  let n = Tt(e.start, t).key,
    r = Tt(e.start, ut).key;
  return n === r
    ? ``
    : n > r
      ? ` (next day for you)`
      : ` (previous day for you)`;
}
function yn(e, t, { light: n = !1 } = {}) {
  let r = t.now,
    i = e.start <= r && r < e.end,
    a = e.end <= r,
    o = e.type === `Taraweeh`,
    s = ``;
  (i || a) &&
    e.modes.includes(`live`) &&
    (s += `<a class="btn primary${n ? ` on-crimson` : ``}" href="${pn}${i ? `/live` : `/streams`}" target="_blank" rel="noopener">${tn}<span>${i ? (o ? `Listen live` : `Watch live`) : o ? `Listen again` : `Watch again`}</span></a>`);
  let c = !!t.saved[e.id];
  if (!a || c) {
    let t = c ? `Saved to My Ramadan` : `Save to My Ramadan`;
    if (
      ((s += `<button class="ibtn${c ? ` on` : ``}" data-act="save" data-v="${e.id}" aria-pressed="${c}" aria-label="${t}" title="${t}">${nn}</button>`),
      !i && !a)
    ) {
      let t =
        `https://calendar.google.com/calendar/render?action=TEMPLATE&text=` +
        encodeURIComponent(e.title + ` (Naseeha)`) +
        `&dates=` +
        Xt(e.start) +
        `/` +
        Xt(e.end);
      s += gn(
        ``,
        `Add to calendar`,
        on,
        `href="${t}" target="_blank" rel="noopener"`,
      );
    }
    let n = !a && e.venue && mt[e.venue].map;
    n &&
      (s += gn(
        ``,
        `Open in Maps`,
        sn,
        `href="${n}" target="_blank" rel="noopener"`,
      ));
  }
  let l = `${e.title}, ${Ot(e.start, t.tz)}, ${Dt(e.start, t.tz)} (${vt(t.tz)} time). Ramadan at Naseeha: ${mn()}#${fn(e)}`;
  return (
    (s += gn(
      ``,
      `Share on WhatsApp`,
      rn,
      `href="${hn(l)}" target="_blank" rel="noopener"`,
    )),
    `<div class="acts">` + s + `</div>`
  );
}
function bn(e, t) {
  let n = e.venue ? mt[e.venue] : null,
    r = e.start <= t.now && t.now < e.end,
    i = e.end <= t.now,
    a = (e.type === `Eid` && t.now > e.start - 54e6) || i ? `` : e.note;
  return `<article class="srow${r ? ` is-live` : ``}${i ? ` is-past` : ``}">
    <div class="when"><b>${Dt(e.start, t.tz)}</b><span>${Ot(e.start, t.tz)}${vn(e, t.tz)}</span></div>
    <div class="what"><h4>${W(e.title)}</h4><p>${W(e.who)}${e.topic ? `: ` + W(e.topic) : ``}${n ? ` · ` + W(n.name) : ``}</p>
    <div class="badges">${_n(e, r, i)}</div>${a ? `<p class="note">` + W(a) + `</p>` : ``}${yn(e, t)}</div>
  </article>`;
}
var xn = (e, t, n = `Nothing coming up`) =>
  e.length ? e.map((e) => bn(e, t)).join(``) : `<div class="empty">${n}</div>`;
function Sn(e, t, n) {
  return `<div class="livecard"><span class="b now light">${n}</span><h4>${W(e.title)}</h4><p>${W(e.who)}${e.topic ? `: ` + W(e.topic) : ``}</p><p>${Dt(e.start, t.tz)} to ${Dt(e.end, t.tz)}</p>
    <div class="eq" aria-hidden="true">${`<i></i>`.repeat(16)}</div>${yn(e, t, { light: !0 })}</div>`;
}
function Cn(e) {
  if (!e.fast) return ``;
  let t = e.fast;
  return `${t.dn === e.L.dn ? `` : `<p class="which">${jt(t.dn)} · ${Ot(dt + (t.dn - 1) * ft, `UTC`)}</p>`}
    <div class="pair"><div><span>${t.sehriOver ? `Sehri ended` : `Sehri ends`}</span><b>${kt(t.fajr)}</b></div><div><span>Iftar</span><b>${kt(t.iftar)}</b></div></div>`;
}
var wn = `Eid is tomorrow, insha’Allah`,
  Tn = (e) => jt(e) + ` · ` + Ot(dt + (e - 1) * ft, `UTC`),
  En = {
    window(e, t) {
      if (e.over)
        return {
          title: `After Ramadan`,
          html:
            `<div class="soft"><p>Ramadan 1448 has ended.</p></div><h3>Recordings</h3>` +
            xn(
              Jt(t.now, (e) => e.modes.includes(`live`), 6),
              t,
            ),
        };
      let n = Yt(e.L.dn),
        r = e.live,
        i = r || qt(t.now, (e) => e.modes.includes(`live`), 1)[0],
        a = n.filter((e) => e !== i);
      return {
        title: e.before
          ? jt(e.L.dn)
          : e.eid || e.eidNight
            ? `Eid Mubarak`
            : Ht[e.phase],
        city: !0,
        html: `${e.tgt ? `<div class="count"><div class="count-n" data-cd="${e.tgt}">00:00:00</div><div class="count-l">${e.at}${Dt(e.tgt, t.tz)}</div></div>` : ``}
        ${Cn(e)}
        ${i ? `<div class="nextup"><p>${r ? `On now` : `Next`} · <b>${W(i.title)}</b>${r ? `` : ` · ` + Dt(i.start, t.tz)}</p>${yn(i, t)}</div>` : ``}
        ${a.length ? `<h3>` + jt(e.L.dn) + `</h3>` + xn(a, t) : ``}`,
      };
    },
    mat(e, t) {
      let n = qt(
          t.now,
          (t) => t.type === `Taraweeh` && t !== e.taraweehLive,
          4,
        ),
        r = Jt(t.now, (e) => e.type === `Taraweeh`, 5);
      return {
        title: `Taraweeh`,
        sub: `Campus Masjid · one juz a night`,
        html:
          (e.taraweehLive ? Sn(e.taraweehLive, t, `Live now`) : ``) +
          (n.length || !r.length ? `<h3>Coming up</h3>` + xn(n, t) : ``) +
          (r.length ? `<h3>Recordings</h3>` + xn(r, t) : ``),
      };
    },
    podcast(e, t) {
      let n = qt(t.now, (t) => t.type === `Podcast` && t !== e.podcastLive, 3),
        r = Jt(t.now, (e) => e.type === `Podcast`, 6);
      return {
        title: `B4 Iftar`,
        sub: `The Naseeha podcast, before Iftar in Lahore`,
        html:
          (e.podcastLive ? Sn(e.podcastLive, t, `On air`) : ``) +
          (n.length ? `<h3>Next</h3>` + xn(n, t) : ``) +
          (r.length ? `<h3>Episodes</h3>` + xn(r, t) : ``),
      };
    },
    calendar(e, t) {
      let n = e.L.dn >= 0 && e.L.dn <= 31 ? e.L.dn : null,
        r = t.schedDay ?? n ?? (e.before ? 0 : 31),
        i = ``;
      for (let e = 0; e <= 31; e++)
        i += `<button class="chip${e === r ? ` on` : ``}${e === n ? ` today` : ``}" data-act="day" data-v="${e}" aria-pressed="${e === r}">${e === 31 ? `Eid` : e || `Eve`}</button>`;
      return {
        title: `Schedule`,
        sub: Tn(r),
        html:
          `<div class="chips" role="group" aria-label="Day">${i}</div>` +
          xn(Yt(r), t, `Nothing on this day`),
      };
    },
    table(e, t) {
      if (e.eid || e.eidNight)
        return {
          title: `Eid Mubarak`,
          city: !0,
          html:
            `<div class="soft"><p>${e.L.dn === 31 ? `No fast today.` : e.eid ? `Ramadan is complete.` : `The last fast is complete. ` + wn + `.`}</p></div>` +
            bn(Rt, t),
        };
      let n = ``;
      for (let r = 1; r <= 30; r++) {
        let i = Nt(t.tz, r),
          a = Ot(dt + (r - 1) * ft, `UTC`);
        n += `<tr class="${e.fast && r === e.fast.dn && e.L.dn >= 0 ? `today` : ``}${r >= 21 ? ` ten` : ``}"><td>${r}</td><td>${a}</td><td>${kt(i.fajr)}</td><td>${kt(i.iftar)}</td></tr>`;
      }
      return {
        title: `Sehri & Iftar`,
        city: !0,
        html: `${Cn(e)}<div class="tt-wrap" data-keep="tt"><table class="tt"><thead><tr><th>Day</th><th>Date</th><th>Sehri ends</th><th>Iftar</th></tr></thead><tbody>${n}</tbody></table></div>`,
      };
    },
    moment(e) {
      let t = Bt(e.hijri),
        n = t.en + ` (` + t.src + `). Ramadan at Naseeha: ` + mn() + `#moment`;
      return {
        title: Vt(e),
        sub:
          e.hijri === 31
            ? `Eid al-Fitr`
            : e.night
              ? `Night ` + e.night
              : jt(e.L.dn),
        html: `<div class="verse"><p class="ar" lang="ar" dir="rtl">${t.ar}</p><p class="en">${W(t.en)}</p><p class="src">${W(t.src)}</p></div>
        <div class="acts"><a class="btn primary" href="${hn(n)}" target="_blank" rel="noopener">${rn}<span>Share on WhatsApp</span></a></div>`,
      };
    },
    scope(e, t) {
      let n = e.L.dn,
        r =
          n === 29
            ? `<div class="soft"><p>${e.sinceIftar >= 0 ? `The new moon is sought tonight.` : `The new moon is sought tonight, after Maghrib.`} Eid is confirmed here the moment it is announced.</p></div>`
            : ``;
      return {
        title: e.eid || e.eidNight ? `Eid Mubarak` : `Eid al-Fitr`,
        sub: e.eid
          ? `Taqabbal Allahu minna wa minkum`
          : n === 30
            ? wn
            : n === 29
              ? `Moon-sighting night`
              : `After 29 or 30 fasts, insha’Allah`,
        html: r + bn(Rt, t),
      };
    },
    map(e, t) {
      let n = t.now,
        r = t.venue,
        info = Object.fromEntries(
          Object.keys(mt).map((k) => {
            let a = H.filter((e) => e.venue === k && e.end > n);
            return [k, { live: a.find((e) => e.start <= n), next: a.find((e) => e.start > n), all: a }];
          }),
        );
      CU.pins(
        Object.fromEntries(
          Object.keys(mt).map((k) => [
            k,
            { name: W(mt[k].name), on: r === k, dim: !!r && r !== k, live: !!info[k].live },
          ]),
        ),
      );
      let tbc = `<p class="vtbc">Exact place to be confirmed</p>`,
        foot = `<p class="vfoot">Map data © OpenStreetMap contributors</p>`;
      if (r) {
        let k = mt[r],
          v = info[r],
          l = v.all.filter((e) => e !== v.live).slice(0, 5);
        return {
          title: k.name,
          sub: `Lahore`,
          html: `<button class="btn vall" data-act="venue" data-v="">All venues</button><p>${W(k.note)}</p>${k.map ? `<div class="acts"><a class="btn" href="${k.map}" target="_blank" rel="noopener">${sn}<span>Open in Maps</span></a></div>` : tbc}
          ${v.live ? `<h3>On now</h3>` + xn([v.live], t) : ``}<h3>Coming up</h3>${xn(l, t)}${foot}`,
        };
      }
      return {
        title: `Venues`,
        sub: `Tap a pin to see what’s on there`,
        html:
          Object.entries(mt)
            .map(([k, e]) => {
              let v = info[k],
                l = v.live || v.next;
              return `<button class="venue vrow" data-act="venue" data-v="${k}"><span class="vpin">${cn}</span><div><h4>${W(e.name)}</h4><p>${l ? (v.live ? `<b>On now:</b> ` : `<b>Next:</b> `) + W(l.title) + `<br>` + (v.live ? `until ` + Dt(l.end, t.tz) : Ot(l.start, t.tz) + `, ` + Dt(l.start, t.tz)) : W(e.note)}</p>${e.map ? `` : tbc}</div></button>`;
            })
            .join(``) + foot,
      };
    },
    journal(e, t) {
      let n = H.filter((e) => t.saved[e.id]);
      return {
        title: `My Ramadan`,
        sub: n.length ? n.length + ` saved` : ``,
        html: n.length
          ? xn(n, t)
          : `<div class="empty">${nn}<span>Nothing saved yet</span></div>`,
      };
    },
  },
  Dn = `#4a3a34`,
  On = `#8a2530`,
  kn = `#b07a1f`;
async function An() {
  if (document.fonts && document.fonts.load)
    try {
      await document.fonts.load(`600 40px Lora`, `Ramadan 0123456789`);
    } catch {}
}
function jn(e, t = 0) {
  let n = document.createElement(`canvas`);
  ((n.width = 760), (n.height = 1330));
  let r = n.getContext(`2d`),
    i = Math.ceil((t + 30) / 7),
    a = 944 / i;
  ((r.textAlign = `center`),
    (r.textBaseline = `middle`),
    (r.fillStyle = On),
    (r.font = `600 104px Lora, Georgia, serif`),
    r.fillText(`Ramadan`, 380, 104),
    (r.fillStyle = kn),
    (r.font = `600 52px Lora, Georgia, serif`),
    r.fillText(`1448`, 380, 188),
    (r.fillStyle = Dn),
    (r.font = `600 38px Lora, Georgia, serif`),
    [`M`, `T`, `W`, `T`, `F`, `S`, `S`].forEach((e, t) =>
      r.fillText(e, 44 + (t + 0.5) * 96, 294),
    ),
    (r.strokeStyle = `rgba(74,58,52,.42)`),
    (r.lineWidth = 2.5),
    r.beginPath());
  for (let e = 0; e <= i; e++)
    (r.moveTo(44, 330 + e * a), r.lineTo(716, 330 + e * a));
  for (let e = 0; e <= 7; e++)
    (r.moveTo(44 + e * 96, 330), r.lineTo(44 + e * 96, 1274));
  r.stroke();
  for (let n = 1; n <= 30; n++) {
    let i = t + n - 1,
      o = 44 + ((i % 7) + 0.5) * 96,
      s = 330 + (Math.floor(i / 7) + 0.5) * a,
      c = n === e;
    (c &&
      ((r.fillStyle = On),
      r.beginPath(),
      r.ellipse(o, s, 96 * 0.46, 96 * 0.46, 0, 0, Math.PI * 2),
      r.fill()),
      (r.fillStyle = c ? `#fff` : Dn),
      (r.font = `600 ${c ? 54 : 52}px Lora, Georgia, serif`),
      r.fillText(String(n), o, s + 3),
      n < e &&
        ((r.strokeStyle = kn),
        (r.lineWidth = 4.5),
        (r.lineCap = `round`),
        r.beginPath(),
        r.moveTo(o - 32.64, s + 23.04),
        r.lineTo(o + 32.64, s - 23.04),
        r.stroke()));
  }
  return n;
}
var G = (e) => document.getElementById(e),
  Mn = (e, t, n) => Math.max(t, Math.min(n, e)),
  Nn = (e) =>
    String(e).replace(
      /[&<>"]/g,
      (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` })[e],
    ),
  Pn = matchMedia(`(prefers-reduced-motion: reduce)`).matches,
  Fn = matchMedia(`(hover: none)`).matches,
  In = () => innerWidth <= 760;
Fn && document.body.classList.add(`touch`);
var Ln = (e, t) => {
    try {
      return JSON.parse(localStorage.getItem(e)) ?? t;
    } catch {
      return t;
    }
  },
  Rn = (e, t) => {
    try {
      localStorage.setItem(e, JSON.stringify(t));
    } catch {}
  },
  zn = `ramadan-room-saved`,
  Bn = `ramadan-room-city`,
  Vn = Ln(zn, {}) || {},
  Hn = Ln(Bn, null);
if (!_t(Hn))
  try {
    Hn = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    Hn = ut;
  }
var Un = !_t(Hn);
Un && (Hn = ut);
var Wn = Et(ut, 13) + (Nt(ut, 13).iftar - 20) * 6e4,
  K = {
    tz: Hn,
    away: Un,
    now: Wn,
    real: !1,
    speed: 1,
    open: null,
    phase: `door`,
    saved: Vn,
    schedDay: null,
  },
  q = () => Wt(K.now, K.tz),
  Gn = G(`stage`),
  J = Ae(Gn, { reduced: Pn }),
  Kn = (e) => e[1] + e[3] > 0.5;
((G(`back`).innerHTML = $t + `<span>Back</span>`),
  (G(`more`).innerHTML = an),
  (document.querySelector(`[data-act="copy"]`).innerHTML =
    ln + `<span>Copy link</span>`),
  (document.querySelector(`[data-act="share-room"]`).innerHTML =
    rn + `<span>Share</span>`));
var Y = G(`dock`);
Y.innerHTML = ue
  .map(
    (e) =>
      `<button data-open="${e}" aria-current="false" aria-label="${un[e]}">${Qt[e]}<span class="full">${un[e]}</span><span class="short">${dn[e]}</span><i class="live" hidden></i></button>`,
  )
  .join(``);
var qn = () => {
  (Y.classList.toggle(`more-l`, Y.scrollLeft > 6),
    Y.classList.toggle(
      `more-r`,
      Y.scrollLeft < Y.scrollWidth - Y.clientWidth - 6,
    ));
};
Y.addEventListener(`scroll`, qn, { passive: !0 });
var Jn = G(`hots`);
Jn.innerHTML = M.hot
  .map(
    ({ id: e }) =>
      `<button class="hot" data-open="${e}" aria-label="${un[e]}"><span class="ring"></span><span class="lab glass">${dn[e]}<i hidden>Live</i></span></button>`,
  )
  .join(``);
var Yn = Object.fromEntries([...Jn.children].map((e) => [e.dataset.open, e])),
  Xn = G(`daySel`);
for (let e = 0; e <= 34; e++)
  Xn.insertAdjacentHTML(`beforeend`, `<option value="${e}">${jt(e)}</option>`);
var Zn = (e) => (e ? e.start + 9e5 : K.now),
  X = (e, t) => {
    ((K.real = !1), (K.now = Et(K.tz, e) + t * 6e4));
  },
  Qn = [
    [`Sehri`, (e) => X(e.dn, e.ct.fajr - 30)],
    [`Morning`, (e) => X(e.dn, e.ct.fajr + 240)],
    [`Afternoon`, (e) => X(e.dn, e.ct.iftar - 150)],
    [
      `B4 Iftar`,
      (e) => {
        K.now = Zn(
          H.find((t) => t.type === `Podcast` && t.day === Mn(e.dn, 1, 30)),
        );
      },
    ],
    [`Maghrib`, (e) => X(e.dn, e.ct.iftar - 0.2)],
    [
      `Taraweeh`,
      (e) => {
        K.now = Zn(
          H.find((t) => t.type === `Taraweeh` && t.day === Mn(e.L.dn, 0, 29)),
        );
      },
    ],
    [`Late night`, (e) => X(e.dn, e.ct.iftar + 260)],
    [`27th night`, () => X(26, Nt(K.tz, 26).iftar + 300)],
    [`Moon sighting`, () => X(29, Nt(K.tz, 29).iftar + 25)],
    [`Eid night`, () => X(30, Nt(K.tz, 30).iftar + 25)],
    [
      `Eid morning`,
      () => {
        K.now = Rt.start - 15e5;
      },
    ],
    [
      `Real date`,
      () => {
        ((K.now = Date.now()), $n(1), (K.real = !0));
      },
    ],
  ];
((G(`presets`).innerHTML = Qn.map(
  (e, t) => `<button data-preset="${t}">${e[0]}</button>`,
).join(``)),
  G(`presets`).addEventListener(`click`, (e) => {
    let t = e.target.closest(`[data-preset]`);
    t && ((K.real = !1), Qn[+t.dataset.preset][1](q()), Fr());
  }),
  Xn.addEventListener(`change`, () => {
    (X(+Xn.value, q().L.min), Fr());
  }));
function $n(e) {
  ((K.speed = e),
    e !== 1 && (K.real = !1),
    document
      .querySelectorAll(`.speed button`)
      .forEach((t) =>
        t.setAttribute(`aria-pressed`, String(+t.dataset.speed === e)),
      ));
}
document.querySelector(`.speed`).addEventListener(`click`, (e) => {
  let t = e.target.closest(`[data-speed]`);
  t && $n(+t.dataset.speed);
});
var er = G(`clockBtn`),
  tr = G(`clockPanel`);
er.addEventListener(`click`, () => {
  let e = tr.hidden;
  ((tr.hidden = !e), er.setAttribute(`aria-expanded`, String(e)));
});
var Z = G(`panel`),
  nr = G(`pBody`),
  Q = G(`menu`),
  rr = G(`more`),
  ir = ``,
  ar = null,
  or = () =>
    `<label class="city">${cn}<span>${Nn(vt(K.tz))}</span>${en}<select id="city" aria-label="Show times for">${gt.map(([e, t]) => `<option value="${e}"${e === K.tz ? ` selected` : ``}>${Nn(t)}</option>`).join(``)}</select></label>`;
function sr(e, t = !1) {
  if (!K.open) return;
  let n = En[K.open](e, K),
    r = t ? 0 : Z.scrollTop,
    i = nr.querySelector(`.tt-wrap`),
    a = i ? i.scrollTop : null;
  ((G(`pTitle`).textContent = n.title),
    (n.city &&
      document.activeElement &&
      document.activeElement.id === `city`) ||
      (G(`pSub`).innerHTML = n.city
        ? or() +
          (K.away
            ? `<p class="away">Your city isn’t here yet. These are Lahore’s times.</p>`
            : ``)
        : Nn(n.sub || ``)),
    (nr.innerHTML = n.html),
    (Z.scrollTop = r));
  let o = nr.querySelector(`.tt-wrap`);
  if (o) {
    let e = o.querySelector(`tr.today`);
    o.scrollTop =
      !t && a != null ? a : e ? e.offsetTop - e.offsetHeight * 2.1 : 0;
  }
  (cr(), Or());
}
function cr() {
  let e = nr.querySelector(`.chips`),
    t = e && e.querySelector(`.chip.on`);
  t &&
    e.clientWidth &&
    (e.scrollLeft =
      t.offsetLeft - e.offsetLeft - e.clientWidth / 2 + t.offsetWidth / 2);
}
Z.addEventListener(`change`, (e) => {
  e.target.id === `city` &&
    ((K.tz = e.target.value),
    (K.away = !1),
    Rn(Bn, K.tz),
    e.target.blur(),
    Fr());
});
function lr() {
  if (!K.open) {
    CU.home();
    J.cam.goHome();
    return;
  }
  let e = M.near[K.open],
    t = innerWidth,
    n = innerHeight,
    r = G(`top`).getBoundingClientRect().bottom + 14;
  if (In()) {
    let i = Z.offsetHeight;
    CU.go(K.open, { l: 14, r: t - 14, t: r, b: n - i - 14 }, true);
    J.cam.goNear(
      J.cam.frame(e.p, { l: 14, r: t - 14, t: r, b: n - i - 14 }, i),
    );
    return;
  }
  let i = n - Y.offsetTop + 14,
    a = e.side ? 26 : Z.offsetLeft + Z.offsetWidth + 26,
    o = e.side ? Z.offsetLeft - 26 : t - 26;
  CU.go(K.open, { l: a, r: o, t: r, b: n - i });
  J.cam.goNear(J.cam.frame(e.box, { l: a, r: o, t: r, b: n - i }));
}
function ur(e) {
  Y.querySelectorAll(`button`).forEach((t) =>
    t.setAttribute(`aria-current`, String(t.dataset.open === e)),
  );
}
/* close-ups: tapping an object takes one step closer, to its own picture */
var CU=(()=>{
  var W=1672,H=941,PINS={hall:[855.9,480.3],masjid:[803.5,407.4],ground:[766.6,511.9]},DEF={window:["A",.25,.02,.76,.92],mat:["B",.25,.6,.75,.98],podcast:["C",.18,.1,.82,.9],calendar:["D",.3,.02,.6,.97],table:["E",.3,.28,.78,.98],moment:["F",.37,.17,.59,.71],scope:["G",.36,.1,.66,.95],map:["H",.37,.2,.6,.74],journal:["I",.3,.5,.64,.92]},
  L=["day","dawn","sunset","night"],P=[[521,195],[981,240],[980.5,858],[521,877]],still=matchMedia("(prefers-reduced-motion: reduce)").matches,
  root=document.createElement("div"),lay={},cur=null,want=[0,0,1,0],tier=null,pg=null,pv=null;
  root.id="cu";document.getElementById("stage").after(root);
  var st=document.createElement("style");st.textContent="#cu{position:fixed;inset:0;z-index:2;pointer-events:none;overflow:hidden}#cu .cl{position:absolute;left:0;top:0;width:1672px;height:941px;transform-origin:0 0;opacity:0;visibility:hidden;transition:opacity .45s ease,visibility 0s .45s}#cu .cl.on{opacity:1;visibility:visible;transition:opacity .75s ease .3s,visibility 0s}#cu .in{position:absolute;inset:0;transform:scale(.9);transition:transform 1.5s cubic-bezier(.2,.75,.2,1) .1s}#cu .on .in{transform:none}#cu img{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 1.2s}.mpin{position:absolute;z-index:9;width:44px;height:44px;margin:-41px 0 0 -22px;padding:0;border:0;background:none;color:#962b35;transform:scale(var(--k));transform-origin:50% 41px;pointer-events:none}#cu .on .mpin{pointer-events:auto;cursor:pointer}.mpin svg{position:absolute;left:4px;top:3px;width:36px;height:36px;overflow:visible;filter:drop-shadow(0 3px 3px #0006);transition:transform .25s;transform-origin:50% 100%}.mpin path{fill:currentColor;stroke:#f6efe6;stroke-width:1.3}.mpin circle{fill:#f6efe6}.ph .mpin svg{transform:scale(.8)}.mpin:hover svg,#cu .mpin.on svg{transform:scale(1.3)}.mpin.dim svg{opacity:.62}.mpin:focus-visible{outline:2px solid #fff;border-radius:10px}.mpin.live:before{content:'';position:absolute;left:12px;top:31px;width:20px;height:20px;border-radius:50%;border:2px solid #962b35;animation:2.2s ease-out infinite ring}.mpin span{position:absolute;left:50%;top:46px;transform:translateX(-50%);white-space:nowrap;padding:.2rem .65rem;border-radius:99px;font-size:.78rem;font-weight:600;color:#292827;opacity:0;pointer-events:none;transition:opacity .2s}.mpin span i{color:#962b35;font-style:normal;font-weight:700;margin-left:.35rem}.mpin:hover,.mpin.on{z-index:11}.mpin:hover span,.mpin.on span{opacity:1}#cu canvas{position:absolute;left:0;top:0;transform-origin:0 0;mix-blend-mode:multiply}"+(still?"#cu .cl,#cu .cl.on,#cu .in{transition:none!important}":"");document.head.appendChild(st);
  function lit(l){var on=want.map((w,i)=>w>.02?i:-1).filter(i=>i>=0),first=!0,jobs=[];if(!on.length)on=[2];
    L.forEach((n,i)=>{var m=l.im[i],u=on.includes(i);if(u&&!m){m=l.im[i]=new Image();m.alt="";m.style.zIndex=i;l.pic.appendChild(m);m.job=load(m,l.id,n).then(()=>{m.ok=!0;show(l)})}if(u)jobs.push(m.job)});show(l);return Promise.all(jobs)}
  function load(m,id,n){var b="assets/cu-"+DEF[id][0]+"-"+n,t=tier==="l"?".l.avif":".m.avif";return new Promise(r=>{var step=0;m.onload=()=>(m.decode?m.decode().catch(()=>{}):Promise.resolve()).then(r);m.onerror=()=>{step++===0?m.src=b+".s.webp?v=5":0};m.src=b+t+"?v=5"})}
  function show(l){var on=want.map((w,i)=>w>.02?i:-1).filter(i=>i>=0),lo=on.length?on[0]:2;l.im.forEach((m,i)=>{if(!m||!m.ok)return;var o=i===lo?1:on.includes(i)?want[i]:0;if(o===0&&!on.every(k=>l.im[k]&&l.im[k].ok))return;m.style.opacity=o})}
  function get(id){var l=lay[id];if(!l){var e=document.createElement("div");e.className="cl";var a=document.createElement("div");a.className="in";var p=document.createElement("div");p.style.cssText="position:absolute;inset:0;isolation:isolate";a.appendChild(p);e.appendChild(a);root.appendChild(e);l=lay[id]={id,e,a,pic:p,im:[]};if(id==="calendar")page();if(id==="map")pinsIn(l)}return l}
  function pinsIn(l){l.pins={};for(var k in PINS){var b=document.createElement("button");b.className="mpin";b.dataset.act="venue";b.dataset.v=k;b.style.left=PINS[k][0]+"px";b.style.top=PINS[k][1]+"px";b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22.500s-7.500-7-7.500-12.600a7.500 7.500 0 0 1 15 0c0 5.600-7.500 12.600-7.500 12.600z"/><circle cx="12" cy="9.800" r="2.800"/></svg><span class="glass"></span>';l.pins[k]=b;l.pic.appendChild(b)}pv&&api.pins(pv)}
  function page(){var l=lay.calendar;if(!l||!pg)return;l.cv&&l.cv.remove();var c=document.createElement("canvas");c.width=pg.width;c.height=pg.height;c.getContext("2d").drawImage(pg,0,0);var h=Oe(P),w=c.width,g=c.height;c.style.zIndex=9;c.style.transform="matrix3d("+[h[0]/w,h[3]/w,0,h[6]/w,h[1]/g,h[4]/g,0,h[7]/g,0,0,1,0,h[2],h[5],0,1].join()+")";l.cv=c;l.pic.appendChild(c)}
  function place(l,r,ph){var d=DEF[l.id],vw=innerWidth,vh=ph?r.b+44:innerHeight,bw=(d[3]-d[1])*W,bh=(d[4]-d[2])*H,cx=(d[1]+d[3])/2*W,cy=(d[2]+d[4])/2*H,fx=(r.l+r.r)/2,fy=(r.t+r.b)/2,
      cov=Math.max(vw/W,vh/H),s=cov*(ph?1:1.02),fit=Math.min((r.r-r.l)/bw,(r.b-r.t)/bh);
    s=Math.max(s,Math.min(cov*(l.id==="map"?ph?1.75:1.35:1.17),fit,Math.max(fx/cx,(vw-fx)/(W-cx))));
    if(ph&&l.id==="map"){s=Math.max(cov,Math.min((r.b-16)/437,(vw*.62)/292));fx=vw*.03+146*s;cx=795;fy=62+(r.b-16)/2;cy=438}l.e.classList.toggle("ph",!!ph);
    var x=Math.min(0,Math.max(vw-W*s,fx-cx*s)),y=Math.min(0,Math.max(vh-H*s,fy-cy*s));
    l.e.style.setProperty("--k",(1/s).toFixed(4));
    l.e.style.transform="translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px) scale("+s.toFixed(4)+")";l.a.style.transformOrigin=cx+"px "+cy+"px"}
  var api={go(id,r,ph){tier=tier||J.tier;var l=get(id);place(l,r,ph);if(cur===id&&l.e.classList.contains("on"))return;cur=id;lit(l).then(()=>{if(cur!==id)return;for(var k in lay)k!==id&&lay[k].e.classList.remove("on");l.e.offsetWidth;l.e.classList.add("on")})},
    home(){cur=null;for(var k in lay)lay[k].e.classList.remove("on")},
    looks(e){if(e.every((v,i)=>Math.abs(v-want[i])<.01))return;want=e.slice();for(var k in lay)(k===cur)&&lit(lay[k])},
    page(c){pg=c;page()},
    pins(v){pv=v;var l=lay.map;if(!l||!l.pins)return;for(var k in v){var b=l.pins[k];b.classList.toggle("on",v[k].on);b.classList.toggle("dim",v[k].dim);b.classList.toggle("live",v[k].live);b.setAttribute("aria-label",v[k].name+(v[k].live?", on now":""));b.setAttribute("aria-pressed",v[k].on);b.lastChild.innerHTML=v[k].name+(v[k].live?"<i>On now</i>":"")}},
    warm(){tier=tier||J.tier;if(navigator.connection&&navigator.connection.saveData)return;var q=Object.keys(DEF);(async()=>{for(var id of q)await Promise.race([lit(get(id)),new Promise(r=>setTimeout(r,8e3))])})()}};
  return api})();
function pgc(c){c&&CU.page(c);J.setPage(c)}
new ResizeObserver(()=>{K.open&&In()&&lr()}).observe(Z);
var dr = !1,
  fr = !1,
  pr = 0,
  mr = null;
function hr(e, { push: t = !0 } = {}) {
  if (!En[e] || K.open === e) return;
  if (K.phase !== `room`) {
    mr = e;
    return;
  }
  let n = !!K.open;
  ((K.open = e),
    (K.schedDay = null),
    (K.venue = null),
    t &&
      !fr &&
      (n && dr
        ? history.replaceState({ id: e }, ``, `#` + e)
        : history.pushState({ id: e }, ``, `#` + e),
      (dr = !0)),
    document.body.classList.add(`stop`),
    zr(),
    J.cam.hold(!1),
    Cr(null),
    vr(),
    ur(e),
    Y.querySelector(`[data-open="${e}"]`)?.scrollIntoView({
      inline: `center`,
      block: `nearest`,
      behavior: Pn ? `auto` : `smooth`,
    }),
    clearTimeout(pr),
    (Z.hidden = !1));
  let r = M.near[e].side || `left`;
  Z.dataset.side !== r &&
    ((Z.style.transition = `none`),
    Z.classList.remove(`open`),
    (Z.dataset.side = r),
    (document.body.dataset.card = r),
    Z.getBoundingClientRect(),
    (Z.style.transition = ``));
  let i = q();
  (sr(i, !0),
    jr(i),
    lr(),
    Z.getBoundingClientRect(),
    Z.classList.add(`open`),
    Fn || G(`back`).focus({ preventScroll: !0 }));
}
function gr() {
  let e = K.open;
  e &&
    ((K.open = null),
    (K.schedDay = null),
    (K.venue = null),
    document.body.classList.remove(`stop`),
    vr(),
    ur(null),
    lr(),
    jr(q()),
    Z.classList.remove(`open`),
    clearTimeout(pr),
    (pr = setTimeout(() => {
      K.open || (Z.hidden = !0);
    }, 720)),
    Fn || Y.querySelector(`[data-open="${e}"]`)?.focus({ preventScroll: !0 }));
}
function _r() {
  K.open &&
    (gr(),
    dr
      ? ((fr = !0), history.back())
      : history.replaceState(null, ``, location.pathname + location.search));
}
(addEventListener(`popstate`, () => {
  if (fr) {
    ((fr = !1),
      (dr = !1),
      K.open &&
        (history.pushState({ id: K.open }, ``, `#` + K.open), (dr = !0)));
    return;
  }
  let e = location.hash.slice(1);
  En[e] ? ((dr = !0), hr(e, { push: !1 })) : ((dr = !1), (mr = null), gr());
}),
  G(`back`).addEventListener(`click`, _r),
  G(`home`).addEventListener(`click`, _r));
function vr() {
  ((Q.hidden = !0),
    rr.setAttribute(`aria-expanded`, `false`),
    (tr.hidden = !0),
    er.setAttribute(`aria-expanded`, `false`));
}
rr.addEventListener(`click`, () => {
  ((Q.hidden = !Q.hidden), rr.setAttribute(`aria-expanded`, String(!Q.hidden)));
});
var yr = 0;
function br(e) {
  let t = G(`toast`);
  ((t.textContent = e),
    (t.hidden = !1),
    clearTimeout(yr),
    (yr = setTimeout(() => {
      t.hidden = !0;
    }, 2200)));
}
(document.addEventListener(`click`, (e) => {
  let t = e.target.closest(`[data-open]`);
  if (t) {
    hr(t.dataset.open);
    return;
  }
  (!Q.hidden &&
    !e.target.closest(`.more-wrap`) &&
    ((Q.hidden = !0), rr.setAttribute(`aria-expanded`, `false`)),
    !tr.hidden &&
      !e.target.closest(`.clock`) &&
      ((tr.hidden = !0), er.setAttribute(`aria-expanded`, `false`)));
  let n = e.target.closest(`[data-act]`);
  if (!n) return;
  let r = n.dataset.act;
  if (r === `save`) {
    let e = n.dataset.v;
    (Vn[e] ? delete Vn[e] : (Vn[e] = !0),
      Rn(zn, Vn),
      sr(q()),
      nr
        .querySelector(`[data-act="save"][data-v="${e}"]`)
        ?.focus({ preventScroll: !0 }),
      br(Vn[e] ? `Saved to My Ramadan` : `Removed`));
  } else if (r === `venue`) {
    K.venue = n.dataset.v && n.dataset.v !== K.venue ? n.dataset.v : null;
    (sr(q(), !0), (Z.scrollTop = 0), In() && lr());
  } else if (r === `day`)
    ((K.schedDay = +n.dataset.v),
      sr(q()),
      nr
        .querySelector(`[data-act="day"][data-v="${K.schedDay}"]`)
        ?.scrollIntoView({ inline: `center`, block: `nearest` }));
  else if (r === `copy`)
    ((Q.hidden = !0),
      (navigator.clipboard
        ? navigator.clipboard.writeText(location.href)
        : Promise.reject()
      ).then(
        () => br(`Link copied`),
        () => br(location.href),
      ));
  else if (r === `share-room`) {
    Q.hidden = !0;
    let e = {
      title: `Ramadan at Naseeha`,
      text: `Step into the room: Ramadan at Naseeha`,
      url: location.href,
    };
    navigator.share
      ? navigator.share(e).catch(() => {})
      : window.open(
          `https://wa.me/?text=` + encodeURIComponent(e.text + ` ` + e.url),
          `_blank`,
          `noopener`,
        );
  }
}),
  addEventListener(`keydown`, (e) => {
    (e.target.closest && e.target.closest(`select, input, textarea`)) ||
      (e.key === `Escape`
        ? Q.hidden
          ? tr.hidden
            ? _r()
            : (vr(), er.focus())
          : (vr(), rr.focus())
        : K.phase === `door` &&
            e.key === `Enter` &&
            document.activeElement === document.body
          ? Wr()
          : K.phase === `room` &&
            /^[1-9]$/.test(e.key) &&
            !e.ctrlKey &&
            !e.metaKey &&
            !e.altKey &&
            hr(ue[e.key - 1]));
  }));
function xr(e, t) {
  if (K.phase !== `room` || K.open) return null;
  let [n, r] = J.unproject(e, t),
    i = (e) =>
      e.reduce((t, [i, a], o) => {
        let [s, c] = e[(o + e.length - 1) % e.length];
        return a > r != c > r && n < ((s - i) * (r - a)) / (c - a) + i ? !t : t;
      }, !1),
    a = M.hot.find((e) => e.area.some(i));
  return a ? a.id : null;
}
var $ = null,
  Sr = null;
function Cr(e) {
  e !== Sr &&
    (Sr && Yn[Sr].classList.remove(`on`),
    (Sr = e),
    e && Yn[e].classList.add(`on`),
    document.body.classList.toggle(`hovering`, !!e));
}
(addEventListener(`pointermove`, (e) => {
  e.pointerType === `mouse` &&
    (J.cam.hold(!!(e.target.closest && e.target.closest(`.hot`))),
    Pn ||
      J.lean(
        (e.clientX / innerWidth - 0.5) * 2,
        (e.clientY / innerHeight - 0.5) * 2,
      ));
}),
  document.documentElement.addEventListener(`pointerleave`, (e) => {
    e.pointerType === `mouse` && (J.cam.hold(!1), J.lean(0, 0));
  }));
var wr = !1,
  Tr = (e) => {
    let t = e.currentTarget === Jn;
    if (
      !($ || (e.pointerType === `mouse` && (t || e.button !== 0))) &&
      ((wr = !1),
      ($ = {
        x: e.clientX,
        y: e.clientY,
        lx: e.clientX,
        ly: e.clientY,
        moved: !1,
        id: e.pointerId,
        t: performance.now(),
        vx: 0,
        vy: 0,
        dot: t,
      }),
      !t)
    )
      try {
        Gn.setPointerCapture(e.pointerId);
      } catch {}
  },
  Er = (e) => {
    if ($ && $.id === e.pointerId) {
      Math.abs(e.clientX - $.x) + Math.abs(e.clientY - $.y) > 7 &&
        (($.moved = !0), document.body.classList.add(`dragging`));
      let t = e.clientX - $.lx,
        n = e.clientY - $.ly,
        r = performance.now(),
        i = Math.max(1, r - $.t) / 1e3;
      ($.moved &&
        K.phase === `room` &&
        (J.cam.drag(t, n),
        ($.vx = $.vx * 0.6 + (t / i) * 0.4),
        ($.vy = $.vy * 0.6 + (n / i) * 0.4)),
        ($.lx = e.clientX),
        ($.ly = e.clientY),
        ($.t = r));
    } else
      e.pointerType === `mouse` &&
        e.currentTarget === Gn &&
        Cr(xr(e.clientX, e.clientY));
  },
  Dr = (e) => {
    if (!$ || $.id !== e.pointerId) return;
    let t = $;
    if ((($ = null), document.body.classList.remove(`dragging`), t.moved)) {
      wr = t.dot;
      let e = performance.now() - t.t > 90;
      J.cam.release(e ? 0 : t.vx, e ? 0 : t.vy);
    } else if (e.type === `pointerup` && !t.dot) {
      let t = xr(e.clientX, e.clientY);
      t && hr(t);
    }
  };
for (let e of [Gn, Jn])
  (e.addEventListener(`pointerdown`, Tr),
    e.addEventListener(`pointermove`, Er),
    e.addEventListener(`pointerup`, Dr),
    e.addEventListener(`pointercancel`, Dr));
if (
  (Jn.addEventListener(`click`, (e) => {
    wr && ((wr = !1), e.stopPropagation());
  }),
  Gn.addEventListener(`pointerleave`, () => Cr(null)),
  Fn &&
    !Pn &&
    window.DeviceOrientationEvent &&
    typeof DeviceOrientationEvent.requestPermission != `function`)
) {
  let e = null;
  addEventListener(`deviceorientation`, (t) => {
    t.gamma == null ||
      t.beta == null ||
      $ ||
      (e || (e = { g: t.gamma, b: t.beta }),
      J.lean(Mn((t.gamma - e.g) / 16, -1, 1), Mn((t.beta - e.b) / 16, -1, 1)),
      (e.g += (t.gamma - e.g) * 0.004),
      (e.b += (t.beta - e.b) * 0.004));
  });
}
function Or() {
  document.querySelectorAll(`[data-cd]`).forEach((e) => {
    let t = +e.dataset.cd;
    t && (e.textContent = At(t - K.now));
  });
}
var kr = (e) => e.modes.includes(`live`) && e.start <= K.now && K.now < e.end,
  Ar = ``;
function jr(e) {
  G(`cdLbl`).textContent = K.away && e.fast ? `Lahore: ` + e.lbl : e.lbl;
  let t = G(`cdDigits`);
  ((t.dataset.cd = e.tgt), (t.hidden = !e.tgt));
  let n = G(`livePill`),
    r = e.live && fn(e.live);
  ((n.hidden = !r || K.open === r || K.open === `window`),
    r &&
      ((n.textContent = e.live.title),
      (n.dataset.open = r),
      n.setAttribute(`aria-label`, `Live now: ` + e.live.title)),
    document.body.classList.toggle(`has-live`, !n.hidden));
  let i = new Set(H.filter(kr).map(fn));
  for (let e of Y.children)
    e.querySelector(`.live`).hidden =
      e.dataset.open === `calendar` || !i.has(e.dataset.open);
  for (let e in Yn) {
    let t = e !== `calendar` && i.has(e);
    (Yn[e].classList.toggle(`live`, t), (Yn[e].querySelector(`i`).hidden = !t));
  }
  let a = Vt(e);
  if (a !== Ar) {
    Ar = a;
    let t = Y.querySelector(`[data-open="moment"]`);
    ((t.querySelector(`.full`).textContent = a),
      t.setAttribute(`aria-label`, a),
      (t.querySelector(`.short`).textContent =
        e.hijri === 31
          ? `Takbeer`
          : a.split(` `)[1].replace(/^./, (e) => e.toUpperCase())));
  }
  ((G(`clockTxt`).textContent = jt(e.L.dn) + `, ` + Dt(K.now, K.tz)),
    (Xn.value = String(Mn(e.L.dn, 0, 34))),
    (G(`eid`).hidden = !(e.eid || e.eidNight)));
}
var Mr = !1,
  Nr = (new Date(dt).getUTCDay() + 6) % 7;
function Pr(e) {
  let t = e.before ? 0 : Math.min(e.L.dn, 31),
    n = t + `:` + Mr;
  n !== ar && ((ar = n), pgc(jn(t, Nr)));
}
function Fr() {
  let e = q();
  ((ir = ``), jr(e), sr(e), Or());
}
var Ir = {};
function Lr() {
  let e = K.phase === `room` && !K.open ? M.hot : [],
    t = innerWidth;
  innerHeight;
  let n = [],
    r = [];
  for (let i of e) {
    let e = J.project(i.at[0], i.at[1]);
    e[0] > 14 &&
      e[0] < t - 14 &&
      e[1] > 64 &&
      e[1] < Y.offsetTop - 16 &&
      (n.push([i, e]), r.push([e[0] - 17, e[1] - 17, e[0] + 17, e[1] + 17]));
  }
  let i = new Set();
  for (let [e, a] of n) {
    let n = Yn[e.id];
    (i.add(e.id),
      (n.style.transform = `translate(${(a[0] - n.offsetWidth / 2).toFixed(1)}px, ${(a[1] - n.offsetHeight / 2).toFixed(1)}px)`));
    let o = Ir[e.id] || (Ir[e.id] = n.querySelector(`.lab`).offsetWidth || 90),
      s = (e) =>
        e > 0
          ? [a[0] + 19, a[1] - 15, a[0] + 25 + o, a[1] + 15]
          : [a[0] - 25 - o, a[1] - 15, a[0] - 19, a[1] + 15],
      c = (e) =>
        e[0] < 6 ||
        e[2] > t - 6 ||
        r.some((t) => e[0] < t[2] && e[2] > t[0] && e[1] < t[3] && e[3] > t[1]),
      l = 1,
      u = s(1);
    c(u) && ((l = -1), (u = s(-1)));
    let d = c(u);
    (n.classList.toggle(`flip`, l < 0),
      n.classList.toggle(`nolab`, d),
      d || r.push(u));
  }
  for (let e in Yn) Yn[e].style.visibility = i.has(e) ? `visible` : `hidden`;
}
var Rr = 0;
function zr() {
  (clearTimeout(Rr), Jn.classList.remove(`names`));
}
function Br() {
  (Jn.classList.add(`names`), clearTimeout(Rr), (Rr = setTimeout(zr, 6500)));
}
var Vr = G(`enter`),
  Hr = G(`intro`);
async function Ur() {
  let e = Zt(q()),
    t = Kn(e) ? `night` : `day`;
  (Hr.classList.toggle(`night`, t === `night`),
    (Gn.style.backgroundImage = `url(${re(de[t].tex)})`),
    J.setLooks(e),
    J.snapLooks());
  let n = J.showDoor(t);
  (n.then(() => J.prepare(e)),
    await Promise.race([n, new Promise((e) => setTimeout(e, 2500))]),
    (Vr.disabled = !1),
    (G(`enterTxt`).textContent = `Step inside`));
}
async function Wr() {
  if (K.phase !== `door` || Vr.disabled) return;
  ((K.phase = `walking`),
    (Vr.disabled = !0),
    Hr.classList.add(`gone`),
    J.prepare(Zt(q())),
    J.lean(0, 0),
    await J.walkIn(),
    (K.phase = `room`),
    setTimeout(CU.warm, 1500),
    document.body.classList.remove(`pre`),
    (Hr.hidden = !0));
  let e = location.hash.slice(1) || mr;
  En[e]
    ? (history.replaceState(null, ``, location.pathname + location.search),
      hr(e))
    : Br();
}
Vr.addEventListener(`click`, Wr);
var Gr = performance.now(),
  Kr = Date.now(),
  qr = 0,
  Jr = 0,
  Yr = 0,
  Xr = 0,
  Zr = !0;
function Qr(e) {
  let t = Math.min(0.1, (e - Gr) / 1e3);
  Gr = e;
  let n = Date.now(),
    r = Math.max(0, n - Kr);
  ((Kr = n),
    (K.now = K.real ? n : K.now + (K.speed === 1 ? r : t * 1e3 * K.speed)));
  let i = q(),
    a = Zt(i),
    o = Math.min(1, t * 3);
  (J.setLooks(a),
    CU.looks(a),
    Zr && (J.snapLooks(), (Zr = !1)),
    (Yr += (+!!i.podcastLive - Yr) * o),
    (Xr +=
      (((i.lastTen && a[3] > 0.5) || i.eid || i.eidNight
        ? i.night27
          ? 1.4
          : 1
        : 0) -
        Xr) *
      o),
    J.setFx({
      moon: Kt(i)
        ? Mn((i.moonAge / 29.53) * Math.PI * 2, 0.62, Math.PI * 2 - 0.62)
        : -1,
      sparkle: Xr,
      podcast: Yr,
    }));
  let s = [
    i.phase,
    i.live && i.live.id,
    i.L.key,
    K.tz,
    i.lbl,
    i.hijri,
    i.night,
  ].join(`|`);
  (s !== ir && ((ir = s), jr(i), sr(i), Pr(i)),
    (qr += t),
    (Jr += t),
    Jr > 3 &&
      K.phase === `room` &&
      ((Jr = 0),
      J.prepare(Zt(Wt(K.now + 48e4 * Math.max(1, K.speed / 20), K.tz)))),
    qr > 0.25 &&
      ((qr = 0),
      Or(),
      (G(`clockTxt`).textContent = jt(i.L.dn) + `, ` + Dt(K.now, K.tz))),
    J.frame(t),
    Lr(),
    requestAnimationFrame(Qr));
}
(addEventListener(`resize`, () => {
  (J.resize(), lr(), qn());
  for (let e in Ir) delete Ir[e];
}),
  J.resize(),
  qn(),
  requestAnimationFrame(Qr),
  An().then(() => {
    ((Mr = !0), Pr(q()));
    for (let e in Ir) delete Ir[e];
  }),
  Ur().catch((e) => {
    (console.error(e),
      (G(`enterTxt`).textContent = `This device can’t show the room`));
  }),
  (window.__room = { st: K, stage: J, open: hr, close: _r, enter: Wr }));
