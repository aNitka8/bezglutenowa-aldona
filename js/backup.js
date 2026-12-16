/* Kopia danych: przepisy własne, ulubione, licznik, plan, zakupy i sprawdzone produkty. */
window.WIW = window.WIW || {};
(function () {
  var KEYS = ['bga-v1', 'bga-prod'];
  var LISTS = ['shop', 'fav', 'mine'], MAPS = ['plan', 'log', 'goals', 'water', 'profile', 'days'];
  function obj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  WIW.backup = {
    make: function () {
      var data = {};
      KEYS.forEach(function (k) { var v = localStorage.getItem(k); if (v) data[k] = JSON.parse(v); });
      return JSON.stringify({ app: 'bezglutenowa-aldona', date: new Date().toISOString().slice(0, 10), data: data }, null, 1);
    },
    /* sprawdza cały plik, zanim cokolwiek zapisze */
    read: function (text) {
      var f; try { f = JSON.parse(text); } catch (e) { return null; }
      if (!obj(f) || f.app !== 'bezglutenowa-aldona' || !obj(f.data)) return null;
      var v = f.data['bga-v1'], p = f.data['bga-prod'];
      if (v !== undefined && (!obj(v) || LISTS.some(function (k) { return v[k] !== undefined && !Array.isArray(v[k]); }) || MAPS.some(function (k) { return v[k] !== undefined && !obj(v[k]); }))) return null;
      if (p !== undefined && (!obj(p) || Object.keys(p).some(function (c) { return !obj(p[c]) || typeof p[c].name !== 'string'; }))) return null;
      return v || p ? f : null;
    },
    restore: function (f) { KEYS.forEach(function (k) { if (f.data[k]) localStorage.setItem(k, JSON.stringify(f.data[k])); else localStorage.removeItem(k); }); }
  };
})();
