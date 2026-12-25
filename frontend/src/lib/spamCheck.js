/* Spam check: a small sum the browser solves before an enquiry goes. No puzzle for the visitor.
   The server hands out a signed ticket and accepts each solved ticket once. */

/* first 32 bits of SHA-256, for ASCII text */
export const sha256Head = (() => {
  const K = [],
    H0 = [];
  const prime = (n) => {
    for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
    return true;
  };
  const frac = (x) => ((x - Math.floor(x)) * 4294967296) | 0;
  for (let n = 2; K.length < 64; n++)
    if (prime(n)) {
      if (H0.length < 8) H0.push(frac(Math.sqrt(n)));
      K.push(frac(Math.cbrt(n)));
    }
  const rot = (x, n) => (x >>> n) | (x << (32 - n));
  return (s) => {
    const len = s.length,
      size = (((len + 8) >> 6) + 1) * 16;
    const M = new Int32Array(size),
      W = new Int32Array(64),
      H = H0.slice();
    for (let i = 0; i < len; i++) M[i >> 2] |= s.charCodeAt(i) << (24 - (i % 4) * 8);
    M[len >> 2] |= 128 << (24 - (len % 4) * 8);
    M[size - 1] = len * 8;
    for (let o = 0; o < size; o += 16) {
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        if (i < 16) W[i] = M[o + i];
        else {
          const x = W[i - 15],
            y = W[i - 2];
          W[i] =
            (W[i - 16] +
              W[i - 7] +
              (rot(x, 7) ^ rot(x, 18) ^ (x >>> 3)) +
              (rot(y, 17) ^ rot(y, 19) ^ (y >>> 10))) |
            0;
        }
        const t = (h + (rot(e, 6) ^ rot(e, 11) ^ rot(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + W[i]) | 0;
        const u = ((rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g;
        g = f;
        f = e;
        e = (d + t) | 0;
        d = c;
        c = b;
        b = a;
        a = (t + u) | 0;
      }
      [a, b, c, d, e, f, g, h].forEach((x, i) => (H[i] = (H[i] + x) | 0));
    }
    return H[0] >>> 0;
  };
})();

const nap = (ms) => new Promise((r) => setTimeout(r, ms));
const MIN_AGE = 3500; // the server refuses tickets younger than 3 seconds
const MAX_AGE = 3_000_000; // and older than an hour
let pending = null;

async function fetchAndSolve() {
  const j = await (await fetch("/api/enquiries/ticket", { cache: "no-store" })).json();
  if (!j.ok) throw Error("check");
  const at = Date.now();
  for (let n = 0; ; n++) {
    if (sha256Head(`${j.t}:${n}`) >>> (32 - j.bits) === 0) return { ticket: j.t, answer: String(n), at };
    if (n % 2000 === 1999) await nap(0); // let the page breathe
  }
}

/* called on the first keystroke, so that the answer is ready before the visitor presses Send */
export function prepareTicket() {
  pending ??= fetchAndSolve().catch((e) => {
    pending = null;
    throw e;
  });
  return pending;
}

export async function takeTicket() {
  let t = await prepareTicket();
  if (Date.now() - t.at > MAX_AGE) {
    pending = null;
    t = await prepareTicket();
  }
  pending = null; // each ticket works once
  await nap(Math.max(0, MIN_AGE - (Date.now() - t.at)));
  return t;
}
