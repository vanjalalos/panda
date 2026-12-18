#!/bin/bash
# Pravi Docker image i folder za slanje: ../za-predaju
# Upotreba: npm run docker:image            (server amd64, najčešće)
#           npm run docker:image -- arm64   (server arm64)
set -euo pipefail
cd "$(dirname "$0")/.."

ARCH="${1:-amd64}"
case "$ARCH" in amd64|arm64) ;; *) echo "Nepoznat procesor: $ARCH (amd64 ili arm64)"; exit 1;; esac

command -v docker >/dev/null || { echo "Docker nije instaliran. Instalirajte Docker Desktop."; exit 1; }
docker info >/dev/null 2>&1 || { echo "Docker nije pokrenut. Otvorite Docker Desktop pa probajte ponovo."; exit 1; }

OUT="../za-predaju"
mkdir -p "$OUT"
docker buildx build --platform "linux/$ARCH" --load -t panda-sajt:latest .

echo "Provjeravam da li sajt radi..."
bash docker/provjeri-image.sh panda-sajt:latest

echo "Pakujem image, ovo traje minut-dva..."
docker save panda-sajt:latest | gzip > "$OUT/panda-sajt.tar.gz"
cp docker/panda.env "$OUT/panda.env"
sed "s#__PLATFORMA__#linux/$ARCH#" docker/UPUTSTVO.md > "$OUT/UPUTSTVO.md"
echo "Gotovo. Pošaljite sadržaj foldera:"
(cd "$OUT" && pwd && ls -lh)
