(function () {
'use strict';
var C = window.LangCalc, M = [];
var $ = function (s) { return document.querySelector(s); };
function f2(x, n) { n = (n === undefined) ? 2 : n; return (x === null || x === undefined || isNaN(x)) ? '-' : Number(x).toFixed(n); }
function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function okb(b) { return b === null ? '<span class="warn">n/a (input missing)</span>' : (b ? '<span class="ok">PASS 通过</span>' : '<span class="ng">FAIL 不满足</span>'); }
function fileLinks(fs, keys) { return '<span class="files">' + keys.filter(function (k) { return fs[k]; }).map(function (k) { return '<a href="' + esc(fs[k]) + '" target="_blank" rel="noopener">' + k + '</a>'; }).join('') + '</span>'; }
function pageLinks(m) { return '<a href="' + esc(m.url_zh) + '" target="_blank" rel="noopener">产品页</a> · <a href="' + esc(m.url_en) + '" target="_blank" rel="noopener">EN page</a>'; }
// Terrain presets: DEFAULT values shown in editable fields. They are NOT project data - verify against GB 50009-2012 section 8.2.1 and your site.
var TERRAIN = { A: { K: 1.284, alpha: 0.24, zmin: 5 }, B: { K: 1.0, alpha: 0.30, zmin: 10 }, C: { K: 0.544, alpha: 0.44, zmin: 15 }, D: { K: 0.262, alpha: 0.60, zmin: 30 } };
function applyTerrain() { var t = TERRAIN[$('#terr').value]; $('#K').value = t.K; $('#alpha').value = t.alpha; $('#zmin').value = t.zmin; }

// Default design strengths (editable, user-supplied; verify against GB 50017-2017 tables 4.4.1 / 4.4.6)
function defaultF(g, t) { g = String(g || ''); if (g.indexOf('Q355') === 0 || g.indexOf('Q345') === 0) return t <= 16 ? 305 : 295; if (g.indexOf('Q235') === 0) return t <= 16 ? 215 : 205; return ''; }
function defaultFt(g) { g = String(g || ''); if (g.indexOf('8.8') >= 0) return 400; if (g.indexOf('4.8') >= 0) return 170; return ''; }
fetch('data/models.json').then(function (r) { return r.json(); }).then(function (d) { M = d.models; $('#gen').textContent = d.generation; applyTerrain(); fill(); });
function fill() { var sc = $('#sc').value; var L = M.filter(function (m) { return sc === 'all' || m.scenarios.indexOf(sc) >= 0; });
  $('#model').innerHTML = L.map(function (m) { return '<option value="' + m.code + '">' + m.code + ' · ' + esc(m.name_zh) + ' (' + m.p.height + ' m, t=' + m.p.wall + ' mm, ' + m.p.wind + ' m/s)</option>'; }).join(''); pick(); }
function pick() { var m = M.find(function (x) { return x.code === $('#model').value; }); if (!m) { $('#out').innerHTML = ''; return; }
  $('#v0').value = m.p.wind; var g = String(m.p.anchor_grade || '').indexOf('8.8') >= 0 ? '8.8' : '4.8'; $('#bg').value = g;
  $('#f').value = defaultF(m.p.steel_grade, m.p.wall); $('#ft').value = defaultFt(g); calc(); }
function num(id) { var v = $(id).value; return v === '' ? null : +v; }
function calc() { var m = M.find(function (x) { return x.code === $('#model').value; }); if (!m) return; var p = m.p;
  var inp = { v0: +$('#v0').value, K: +$('#K').value, alpha: +$('#alpha').value, zmin: +$('#zmin').value, bz: +$('#bz').value, ms: +$('#ms').value, ma: +$('#ma').value, g0: +$('#g0').value, gw: +$('#gw').value, f: num('#f'), ft: num('#ft'), ae: +$('#ae').value, Dbc: num('#dbc') };
  var r = C.windCalc(p, inp);
  var pub = (m.wind_load_curve || []).reduce(function (a, b) { return a === null || Math.abs(b.wind_ms - inp.v0) < Math.abs(a.wind_ms - inp.v0) ? b : a; }, null);
  $('#out').innerHTML = '<div class="card"><h3>' + m.code + ' · ' + esc(m.name_zh) + ' / ' + esc(m.name_en) + '</h3><p>' + pageLinks(m) + ' · ' + esc(m.standard_zh) + '</p>' +
  '<table><tr><th>参数 Parameter</th><th>langlide.com (generation ' + esc(m.generation) + ')</th></tr>' +
  '<tr><td>杆高 H</td><td>' + p.height + ' m</td></tr><tr><td>名义壁厚 t</td><td>' + p.wall + ' mm</td></tr><tr><td>设计风速 design wind</td><td>' + p.wind + ' m/s</td></tr>' +
  '<tr><td>梢径/根径</td><td>' + p.top_dia + ' / ' + p.bot_dia + ' mm (' + esc(p.pole_section || '') + ')</td></tr><tr><td>材质</td><td>' + esc(p.steel_grade || '-') + '</td></tr>' +
  '<tr><td>法兰 / 厚</td><td>' + p.flange + ' mm / ' + (p.flange_thick || '-') + ' mm</td></tr><tr><td>地脚螺栓</td><td>' + p.bolt_count + ' × M' + p.bolt_dia + '，分布圆 ' + (p.bolt_circle || '-') + ' mm，埋深 ' + (p.anchor_embed || '-') + ' mm，' + esc(p.anchor_grade || '') + '</td></tr>' +
  '<tr><td>挂载迎风面积</td><td>' + (p.wind_area || 0) + ' m²</td></tr></table>' +
  '<h4>初算结果 Preliminary results (用户输入驱动 user-input driven)</h4><table>' +
  '<tr><td>w0 = v0²/1600</td><td>' + f2(r.w0, 3) + ' kN/m²</td></tr><tr><td>基底剪力 Vk</td><td>' + f2(r.Vk) + ' kN</td></tr>' +
  '<tr><td>Mk / Md = γ0·γw·Mk</td><td>' + f2(r.Mk) + ' / ' + f2(r.Md) + ' kN·m</td></tr>' +
  '<tr><td>根部应力 σ = Md/W</td><td>' + f2(r.sigma, 1) + ' MPa vs f=' + (inp.f === null ? '-' : inp.f) + ' MPa → ' + okb(r.stressOk) + '</td></tr>' +
  '<tr><td>同根径所需最小壁厚 required t</td><td>' + (r.treq === null ? '-' : r.treq + ' mm') + ' vs ' + p.wall + ' mm → ' + okb(r.wallOk) + '</td></tr>' +
  '<tr><td>最不利螺栓拉力 T = 4Md/(n·Dbc)</td><td>' + f2(r.Tb, 1) + ' kN vs ' + f2(r.Nb, 1) + ' kN → ' + okb(r.boltOk) + '</td></tr></table>' +
  (pub ? '<p>langlide.com 公开风荷载曲线参考点 (' + pub.wind_ms + ' m/s)：M_base=' + f2(pub.m_base_knm) + ' kN·m，σ=' + f2(pub.stress_mpa, 1) + ' MPa，螺栓拉力=' + f2(pub.bolt_tension_kn, 1) + ' kN，K0=' + f2(pub.k0_overturn) + '</p>' : '') +
  '<p>免费图纸 / 计算书 Free drawings & calc sheet: ' + fileLinks(m.files, ['anchor-template.dxf', 'outline.dxf', 'load-calc.xlsx', 'interface-spec.xlsx', 'model-bim.ifc', 'zh.pdf', 'en.pdf']) + '</p>' +
  '<p class="warn">假定：锥形圆管等效；v0、地貌系数、βz、μs、设计强度、分项系数均为用户输入，不代表任何地区基本风压；未计偏心、扭转、疲劳、局部屈曲、焊缝、法兰板弯曲；地基按 GB 50007 另算。Assumptions: all coefficients are user inputs, not regional data.</p></div>'; }
document.addEventListener('change', function (e) { if (e.target.id === 'sc') fill(); else if (e.target.id === 'model') pick(); else if (e.target.id === 'terr') { applyTerrain(); calc(); } else calc(); });
document.addEventListener('input', function (e) { if (e.target.type === 'number') calc(); });
})();
