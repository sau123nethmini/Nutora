/* Helpers for the moving scene: every nut, fruit and bowl is a real photo placed in 3D space with Three.js. */
const Nuts3D = (() => {
  const mix = (a, b, t) => a + (b - a) * t;
  const step = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const photos = {}, used = {};

  async function loadPhotos(set) {
    await Promise.all(Object.entries(set).map(async ([type, list]) => {
      photos[type] = await Promise.all(list.map(u => new THREE.TextureLoader().loadAsync(u)));
      photos[type].forEach(t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; });
    }));
  }
  /* next photo of a type, so neighbours don't all look the same */
  function photo(type) { const i = used[type] = (used[type] ?? -1) + 1; return photos[type][i % photos[type].length]; }
  /* drawing order is set by hand (renderOrder), so pieces can sit between the back and front of the bowl */
  const picture = map => new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthTest: false, depthWrite: false }));
  function make(type) { const o = picture(photo(type)); o.material.rotation = Math.random() * 6.3; return o; }

  function shadow() {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(30,8,0,.8)'); g.addColorStop(.45, 'rgba(30,8,0,.4)'); g.addColorStop(1, 'rgba(30,8,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    return picture(new THREE.CanvasTexture(c));
  }
  return { loadPhotos, photo, picture, make, shadow, mix, step };
})();
