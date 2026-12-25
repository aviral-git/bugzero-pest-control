/* Locate me: finds the nearest town inside the browser. The exact position is never sent or saved. */
const TOWNS = [
  ["Panaji", 15.491, 73.828],
  ["Porvorim", 15.533, 73.823],
  ["Mapusa", 15.592, 73.809],
  ["Candolim", 15.518, 73.763],
  ["Calangute", 15.544, 73.755],
  ["Baga", 15.556, 73.752],
  ["Anjuna", 15.574, 73.741],
  ["Assagao", 15.597, 73.77],
  ["Siolim", 15.62, 73.77],
  ["Morjim", 15.631, 73.739],
  ["Pernem", 15.723, 73.795],
  ["Bicholim", 15.589, 73.948],
  ["Margao", 15.274, 73.958],
  ["Vasco da Gama", 15.398, 73.811],
  ["Ponda", 15.403, 74.015],
  ["Verna", 15.345, 73.92],
  ["Colva", 15.279, 73.922],
  ["Benaulim", 15.264, 73.928],
  ["Cavelossim", 15.173, 73.943],
  ["Curchorem", 15.261, 74.108],
  ["Quepem", 15.213, 74.078],
  ["Canacona", 15.01, 74.05],
];

export function nearestTown(lat, lon) {
  return TOWNS.map(([town, a, o]) => ({ town, km: Math.hypot((a - lat) * 110.6, (o - lon) * 107.3) })).sort(
    (x, y) => x.km - y.km,
  )[0];
}

const NOT_FOUND = "Location not found. Please type your area.";

/* resolves to { town?, say } */
export function locate() {
  return new Promise((done) => {
    if (!navigator.geolocation) return done({ say: NOT_FOUND });
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const { town, km } = nearestTown(coords.latitude, coords.longitude);
        if (km > 35) return done({ say: "That is outside Goa. Please type the area to visit." });
        const rough = coords.accuracy > 3000 || km > 8;
        done({ town, say: rough ? "Rough guess. Please check it." : "Nearest town. You can change it." });
      },
      (e) => done({ say: e.code === 1 ? "No problem. Please type your area." : NOT_FOUND }),
      { timeout: 12000, maximumAge: 3e5 },
    );
  });
}
