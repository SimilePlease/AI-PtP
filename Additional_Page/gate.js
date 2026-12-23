/* Simple access gate for the Additional_Page documents.
 *
 * This is a cosmetic gate, not real security. The page source is still
 * downloadable by anyone who requests the URL directly, so treat it as a
 * "keep casual visitors out" control and nothing more. Real protection on a
 * static host means putting an authenticating proxy in front of it.
 *
 * To change the password, run:
 *   printf 'your-new-password' | shasum -a 256 | cut -d' ' -f1
 * and paste the result into PASS_HASH below.
 */
(function () {
  'use strict';

  var PASS_HASH = '69c91328e78059944fbd1c95ff1d42a817c0a2867ea038de75c0246e4b8f338d';
  var STORE_KEY = 'ap-unlocked';

  try {
    if (sessionStorage.getItem(STORE_KEY) === PASS_HASH) return;
  } catch (e) {
    /* storage blocked: fall through to the gate */
  }

  /* Minimal SHA-256 so the gate works on file:// where crypto.subtle is absent. */
  function sha256(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    var mathPow = Math.pow;
    var maxWord = mathPow(2, 32);
    var result = '';
    var words = [];
    var asciiBitLength = ascii.length * 8;
    var hash = (sha256.h = sha256.h || []);
    var k = (sha256.k = sha256.k || []);
    var primeCounter = k.length;
    var isComposite = {};
    for (var candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (var i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += '\x80';
    while ((ascii.length % 64) - 56) ascii += '\x00';
    for (i = 0; i < ascii.length; i++) {
      var j = ascii.charCodeAt(i);
      if (j >> 8) return '';
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (j = 0; j < words.length; ) {
      var w = words.slice(j, (j += 16));
      var oldHash = hash;
      hash = hash.slice(0, 8);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15], w2 = w[i - 2];
        var a = hash[0], e = hash[4];
        var temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        var temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (i = 0; i < 8; i++) {
      for (j = 3; j + 1; j--) {
        var b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? '0' : '') + b.toString(16);
      }
    }
    return result;
  }

  var style = document.createElement('style');
  style.textContent =
    '.ap-gate{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;' +
    'justify-content:center;background:#f6f8fb;padding:24px;' +
    'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}' +
    '.ap-gate-card{width:100%;max-width:360px;background:#fff;border:1px solid #e1e7ef;' +
    'border-radius:6px;padding:28px}' +
    '.ap-gate-card h2{margin:0 0 6px;font-size:19px;color:#0d1520;letter-spacing:-0.01em}' +
    '.ap-gate-card p{margin:0 0 18px;font-size:14px;color:#55616f;line-height:1.45}' +
    '.ap-gate-card input{width:100%;box-sizing:border-box;padding:10px 12px;font-size:15px;' +
    'border:1px solid #e1e7ef;border-radius:4px;margin-bottom:10px;color:#0d1520}' +
    '.ap-gate-card input:focus{outline:2px solid #1a56db;outline-offset:1px;border-color:#1a56db}' +
    '.ap-gate-card button{width:100%;padding:10px 12px;font-size:14px;font-weight:600;' +
    'border:0;border-radius:4px;background:#1a56db;color:#fff;cursor:pointer}' +
    '.ap-gate-card button:hover{background:#1749b8}' +
    '.ap-gate-err{margin:10px 0 0;font-size:13px;color:#b42318;min-height:18px}';
  document.head.appendChild(style);

  var gate = document.createElement('div');
  gate.className = 'ap-gate';
  gate.setAttribute('role', 'dialog');
  gate.setAttribute('aria-modal', 'true');
  gate.setAttribute('aria-labelledby', 'ap-gate-title');
  gate.innerHTML =
    '<div class="ap-gate-card">' +
    '<h2 id="ap-gate-title">Restricted</h2>' +
    '<p>This document is private. Enter the access password to continue.</p>' +
    '<input id="ap-gate-pass" type="password" autocomplete="current-password" ' +
    'aria-label="Access password" placeholder="Password">' +
    '<button id="ap-gate-go" type="button">Unlock</button>' +
    '<p class="ap-gate-err" id="ap-gate-err" role="alert"></p>' +
    '</div>';

  function mount() {
    document.body.appendChild(gate);
    document.body.style.overflow = 'hidden';
    var input = document.getElementById('ap-gate-pass');
    var err = document.getElementById('ap-gate-err');
    input.focus();

    function attempt() {
      var value = input.value;
      if (!value) {
        err.textContent = 'Enter the password.';
        return;
      }
      if (sha256(value) === PASS_HASH) {
        try {
          sessionStorage.setItem(STORE_KEY, PASS_HASH);
        } catch (e) {
          /* ignore */
        }
        document.body.style.overflow = '';
        gate.remove();
      } else {
        err.textContent = 'Incorrect password.';
        input.value = '';
        input.focus();
      }
    }

    document.getElementById('ap-gate-go').addEventListener('click', attempt);
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') attempt();
    });
  }

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();
