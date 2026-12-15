/* Moje sprawdzone produkty: zapisane tylko w tym telefonie (localStorage). */
window.WIW = window.WIW || {};
(function () {
  var KEY = 'bga-prod';
  function all() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); return true; } catch (e) { return false; } }
  WIW.products = {
    get: function (code) { return all()[code] || null; },
    save: function (code, name, ok) { var o = all(); o[code] = { name: name || 'Produkt ' + code, ok: !!ok, d: new Date().toLocaleDateString('pl-PL') }; return write(o); },
    del: function (code) { var o = all(); delete o[code]; write(o); },
    list: function () { var o = all(); return Object.keys(o).map(function (c) { return { code: c, name: o[c].name, ok: o[c].ok, d: o[c].d }; }).sort(function (a, b) { return a.name.localeCompare(b.name, 'pl'); }); }
  };
})();
