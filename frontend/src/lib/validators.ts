export function hasFiniteCoordinates(lat: number, lng: number) {
  return Number.isFinite(lat) && Number.isFinite(lng);
}
