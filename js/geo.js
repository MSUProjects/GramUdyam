/* Place search (Nominatim), competitor lookup (Overpass) and the Leaflet map. */
(function (root) {
  'use strict';
  var map = null, layer = null;

  async function getJSON(url, opts, ms) {
    var ctl = new AbortController(), timer = setTimeout(function () { ctl.abort(); }, ms);
    try {
      var r = await fetch(url, Object.assign({ signal: ctl.signal }, opts));
      if (!r.ok) throw new Error('http-' + r.status);
      return await r.json();
    } finally { clearTimeout(timer); }
  }

  async function find(text, lang) {
    var q = text.trim().toLowerCase(), first = q.split(',')[0].trim();
    var p = root.Data.PLACES.filter(function (x) {
      return [x.en.toLowerCase(), x.hi, x.gu].some(function (n) {
        return q === n || (first === n && (q.indexOf(x.district.toLowerCase()) >= 0 || q.indexOf(x.state.toLowerCase()) >= 0));
      });
    })[0];
    if (p) return { label: p[lang], full: p.en + ', ' + p.district + ', ' + p.state, state: p.state, lat: p.lat, lon: p.lon };
    var res;
    try {
      res = await getJSON('https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&namedetails=1&limit=1&countrycodes=in&accept-language=en&q=' + encodeURIComponent(text), {}, 10000);
    } catch (e) { throw new Error('net'); }
    if (!res.length) throw new Error('not-found');
    var a = res[0].address || {}, label = res[0].name || text, local = (res[0].namedetails || {})['name:' + lang];
    return { label: local || label, full: [label, a.state_district || a.county, a.state].filter(Boolean).join(', '), state: a.state || '', lat: +res[0].lat, lon: +res[0].lon };
  }

  function km(a, b, c, d) {
    var R = Math.PI / 180, x = Math.sin((c - a) * R / 2), y = Math.sin((d - b) * R / 2);
    return 12742 * Math.asin(Math.sqrt(x * x + Math.cos(a * R) * Math.cos(c * R) * y * y));
  }

  async function competitors(place, business) {
    var q = '[out:json][timeout:15];(' + business.osm.map(function (tag) {
      var kv = tag.split('=');
      return 'nwr["' + kv[0] + '"="' + kv[1] + '"](around:10000,' + place.lat + ',' + place.lon + ');';
    }).join('') + ');out center 300;';
    try {
      var j = await getJSON('https://overpass-api.de/api/interpreter', { method: 'POST', body: new URLSearchParams({ data: q }) }, 18000);
      if (j.remark) throw new Error(j.remark); // Overpass reports a server-side timeout here
      var items = j.elements.map(function (e) {
        var c = e.center || e;
        return { name: (e.tags && e.tags.name) || '', lat: c.lat, lon: c.lon, km: km(place.lat, place.lon, c.lat, c.lon) };
      });
      return { ok: true, items: items, in5: items.filter(function (i) { return i.km <= 5; }).length, in10: items.length };
    } catch (e) { return { ok: false, items: [] }; }
  }

  function draw(el, place, items) {
    if (!root.L) return;
    if (!map) {
      map = L.map(el, { scrollWheelZoom: false });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, referrerPolicy: 'strict-origin-when-cross-origin', attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map);
      layer = L.layerGroup().addTo(map);
    }
    var c = [place.lat, place.lon];
    map.invalidateSize();
    map.setView(c, 11); // circles need a view before they can be measured
    layer.clearLayers();
    var big = L.circle(c, { radius: 10000, color: '#0f7a5a', weight: 1.5, dashArray: '5 5', fillOpacity: 0.05 }).addTo(layer);
    L.circle(c, { radius: 5000, color: '#0f7a5a', weight: 2, fillOpacity: 0.08 }).addTo(layer);
    var here = document.createElement('span');
    here.textContent = place.label;
    L.circleMarker(c, { radius: 8, color: '#fff', weight: 2, fillColor: '#0f7a5a', fillOpacity: 1 }).bindTooltip(here).addTo(layer);
    items.forEach(function (i) {
      var tip = document.createElement('span');
      tip.textContent = (i.name ? i.name + ', ' : '') + i.km.toFixed(1) + ' km';
      L.circleMarker([i.lat, i.lon], { radius: 6, color: '#fff', weight: 2, fillColor: '#d9822b', fillOpacity: 1 }).bindTooltip(tip).addTo(layer);
    });
    map.fitBounds(big.getBounds(), { padding: [6, 6] });
  }

  root.Geo = { find: find, competitors: competitors, draw: draw };
})(window);
