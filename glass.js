/* Liquid glass, the "liquid" part: bends what is behind the feed menu near its edges, like a lens.
   Only Chrome, Edge and Android browsers can do this. iPhones keep the plain blur from glass.css. */
function glassLens(box) {
  if (!/Chrome\//.test(navigator.userAgent) || !window.ResizeObserver) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-transparency: reduce)").matches) return;
  var NS = "http://www.w3.org/2000/svg", old = document.getElementById("glassdefs"); if (old) old.remove();
  var svg = document.createElementNS(NS, "svg"); svg.id = "glassdefs"; svg.setAttribute("aria-hidden", "true"); svg.setAttribute("width", 0); svg.setAttribute("height", 0); svg.style.position = "absolute";
  document.body.appendChild(svg);
  function draw() {
    var w = Math.round(box.offsetWidth), h = Math.round(box.offsetHeight); if (!w || !h) return;
    var c = document.createElement("canvas"); c.width = w; c.height = h;
    var x = c.getContext("2d"), im = x.createImageData(w, h), r = Math.min(28, h / 2), edge = Math.min(16, h / 2);
    for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) {
      /* distance to the edge of the rounded shape, and the direction that points straight out of it */
      var px = i + .5 - w / 2, py = j + .5 - h / 2, qx = Math.abs(px) - (w / 2 - r), qy = Math.abs(py) - (h / 2 - r);
      var ox = Math.max(qx, 0), oy = Math.max(qy, 0), len = Math.hypot(ox, oy), inside = r - len - Math.min(Math.max(qx, qy), 0);
      var nx = len ? ox / len : (qx > qy ? 1 : 0), ny = len ? oy / len : (qx > qy ? 0 : 1);
      var t = Math.max(0, Math.min(1, 1 - inside / edge)), k = t * t, p = (j * w + i) * 4;
      im.data[p] = 128 - 127 * k * nx * (px < 0 ? -1 : 1); im.data[p + 1] = 128 - 127 * k * ny * (py < 0 ? -1 : 1); im.data[p + 2] = 128; im.data[p + 3] = 255;
    }
    x.putImageData(im, 0, 0);
    svg.innerHTML = '<filter id="glasslens" x="0" y="0" width="' + w + '" height="' + h + '" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="' + c.toDataURL() + '" x="0" y="0" width="' + w + '" height="' + h + '" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="44" xChannelSelector="R" yChannelSelector="G"/></filter>';
    box.style.backdropFilter = "blur(5px) url(#glasslens) saturate(1.7)";
  }
  draw(); var ro = new ResizeObserver(function () { if (box.isConnected) draw(); else { ro.disconnect(); } }); ro.observe(box);
}
