/* LANGLIDE GB 50009 pole wind calculator - pure calculation core (browser + node). Preliminary estimate only. */
(function (root) {
  'use strict';
  var VERSION = '1.1.15';
  // GB 50009-2012 appendix E: w0 = v0^2 / 1600 (kN/m2, v0 in m/s)
  function w0FromV(v) { return v * v / 1600; }
  // height coefficient mu_z = K * (max(z, zmin) / 10)^alpha ; K, alpha, zmin are USER INPUTS (terrain category parameters)
  function muZ(z, K, alpha, zmin) { return K * Math.pow(Math.max(z, zmin) / 10, alpha); }
  // elastic section modulus of a circular hollow section, mm3 (D, t in mm)
  function sectionW(D, t) { var d = D - 2 * t; return Math.PI * (Math.pow(D, 4) - Math.pow(d, 4)) / (32 * D); }
  function windCalc(p, inp) {
    var w0 = w0FromV(inp.v0), H = p.height, Db = p.bot_dia / 1000, Dt = p.top_dia / 1000, N = 20, Mk = 0, Vk = 0, i;
    for (i = 0; i < N; i++) {
      var z = (i + 0.5) * H / N, d = Db + (Dt - Db) * (i + 0.5) / N;
      var F = inp.bz * inp.ms * muZ(z, inp.K, inp.alpha, inp.zmin) * w0 * d * H / N;
      Vk += F; Mk += F * z;
    }
    var Aa = p.wind_area || 0, Fa = inp.bz * inp.ma * muZ(H, inp.K, inp.alpha, inp.zmin) * w0 * Aa;
    Vk += Fa; Mk += Fa * H;
    var Md = inp.g0 * inp.gw * Mk, W = sectionW(p.bot_dia, p.wall), sigma = Md * 1e6 / W;
    var hasF = typeof inp.f === 'number' && inp.f > 0;
    var stressOk = hasF ? sigma <= inp.f : null, treq = null;
    if (hasF) { for (var t = 1; t <= 40; t += 0.5) { if (Md * 1e6 / sectionW(p.bot_dia, t) <= inp.f) { treq = t; break; } } }
    var Dbc = inp.Dbc || p.bolt_circle || null, Tb = null, Nb = null, boltOk = null;
    if (Dbc) {
      Tb = 4 * Md / (p.bolt_count * Dbc / 1000);
      if (typeof inp.ft === 'number' && inp.ft > 0) { Nb = inp.ft * inp.ae * Math.PI * p.bolt_dia * p.bolt_dia / 4 / 1000; boltOk = Tb <= Nb; }
    }
    var wallOk = treq == null ? null : treq <= p.wall;
    var overall = (stressOk === null || boltOk === null) ? null : (stressOk && boltOk);
    return { w0: w0, Vk: Vk, Mk: Mk, Md: Md, W: W, sigma: sigma, stressOk: stressOk, treq: treq, wallOk: wallOk, Tb: Tb, Nb: Nb, boltOk: boltOk, overall: overall };
  }
  var api = { VERSION: VERSION, w0FromV: w0FromV, muZ: muZ, sectionW: sectionW, windCalc: windCalc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.LangCalc = api;
})(typeof window !== 'undefined' ? window : this);
