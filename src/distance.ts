type Point = { lat: number; lng: number };

const rad = (degrees: number) => (degrees * Math.PI) / 180;

// Distanza in linea d'aria con la formula di Haversine.
export function distanceKm(a: Point, b: Point) {
  const h =
    Math.sin(rad(a.lat - b.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) *
      Math.cos(rad(b.lat)) *
      Math.sin(rad(a.lng - b.lng) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(Math.min(1, h)));
}
