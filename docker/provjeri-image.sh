#!/bin/bash
# Pokreće image na kratko i provjerava da se stranice otvaraju.
set -euo pipefail
IMAGE="${1:-panda-sajt:latest}"
C="panda-provjera-$$"
trap 'docker rm -f "$C" >/dev/null 2>&1 || true' EXIT
docker run -d --name "$C" ${DOCKER_RUN_OPCIJE:-} "$IMAGE" >/dev/null 2>&1 || { echo "GREŠKA: image se ne može pokrenuti."; exit 1; }

if docker exec "$C" node -e '
const pages = ["/", "/about", "/service", "/cjenovnik", "/faq", "/contact", "/upit-za-cijenu", "/vodic/osnivanje-doo", "/service-details/radni-odnosi", "/assets/img/cjenovnik/taxi-prevoz.jpg"];
const get = (p) => fetch("http://127.0.0.1:3000" + p, { signal: AbortSignal.timeout(15000) }).then((r) => r.status, () => 0);
(async () => {
  const end = Date.now() + 90000;
  while ((await get("/")) !== 200 && Date.now() < end) await new Promise((r) => setTimeout(r, 2000));
  let bad = 0;
  for (const p of pages) {
    const s = await get(p);
    if (s !== 200) { bad++; console.log("  ne radi: " + p + " (" + s + ")"); }
  }
  console.log(bad ? "" : "  sve stranice rade (" + pages.length + ")");
  process.exit(bad ? 1 : 0);
})();'; then
  echo "Provjera je uspjela."
else
  echo "GREŠKA: sajt u image-u ne radi. Poruke iz kontejnera:"
  docker logs --tail 30 "$C" || true
  exit 1
fi
