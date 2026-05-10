export interface PlanetData {
  name: string;
  nameCn: string;
  radius: number;
  orbitRadius: number;
  orbitPeriod: number;
  rotationPeriod: number;
  distanceFromSun: string;
  textureUrl: string;
  realDiameterKm: number;
  realOrbitPeriodDays: number;
}

const SCALE_DISTANCE = 0.0000000015;
const SCALE_SIZE = 0.000015;
const SCALE_TIME = 1;

const TEXTURE_BASE = 'https://raw.githubusercontent.com/mrdoob/three.js/r160/examples/textures/planets';

export const planetDataList: PlanetData[] = [
  {
    name: 'Mercury',
    nameCn: '水星',
    radius: 2440 * SCALE_SIZE,
    orbitRadius: 57900000000 * SCALE_DISTANCE,
    orbitPeriod: 88 * SCALE_TIME,
    rotationPeriod: 58.6 * SCALE_TIME,
    distanceFromSun: '5790万公里',
    textureUrl: `${TEXTURE_BASE}/mercury.jpg`,
    realDiameterKm: 4880,
    realOrbitPeriodDays: 88
  },
  {
    name: 'Venus',
    nameCn: '金星',
    radius: 6052 * SCALE_SIZE,
    orbitRadius: 108200000000 * SCALE_DISTANCE,
    orbitPeriod: 225 * SCALE_TIME,
    rotationPeriod: 243 * SCALE_TIME,
    distanceFromSun: '1.082亿公里',
    textureUrl: `${TEXTURE_BASE}/venus.jpg`,
    realDiameterKm: 12104,
    realOrbitPeriodDays: 225
  },
  {
    name: 'Earth',
    nameCn: '地球',
    radius: 6371 * SCALE_SIZE,
    orbitRadius: 149600000000 * SCALE_DISTANCE,
    orbitPeriod: 365 * SCALE_TIME,
    rotationPeriod: 1 * SCALE_TIME,
    distanceFromSun: '1.496亿公里',
    textureUrl: `${TEXTURE_BASE}/earth_atmos_2048.jpg`,
    realDiameterKm: 12742,
    realOrbitPeriodDays: 365
  },
  {
    name: 'Mars',
    nameCn: '火星',
    radius: 3390 * SCALE_SIZE,
    orbitRadius: 227900000000 * SCALE_DISTANCE,
    orbitPeriod: 687 * SCALE_TIME,
    rotationPeriod: 1.03 * SCALE_TIME,
    distanceFromSun: '2.279亿公里',
    textureUrl: `${TEXTURE_BASE}/mars.jpg`,
    realDiameterKm: 6779,
    realOrbitPeriodDays: 687
  },
  {
    name: 'Jupiter',
    nameCn: '木星',
    radius: 69911 * SCALE_SIZE,
    orbitRadius: 778500000000 * SCALE_DISTANCE,
    orbitPeriod: 4333 * SCALE_TIME,
    rotationPeriod: 0.41 * SCALE_TIME,
    distanceFromSun: '7.785亿公里',
    textureUrl: `${TEXTURE_BASE}/jupiter.jpg`,
    realDiameterKm: 139820,
    realOrbitPeriodDays: 4333
  },
  {
    name: 'Saturn',
    nameCn: '土星',
    radius: 58232 * SCALE_SIZE,
    orbitRadius: 1433000000000 * SCALE_DISTANCE,
    orbitPeriod: 10759 * SCALE_TIME,
    rotationPeriod: 0.45 * SCALE_TIME,
    distanceFromSun: '14.33亿公里',
    textureUrl: `${TEXTURE_BASE}/saturn.jpg`,
    realDiameterKm: 116460,
    realOrbitPeriodDays: 10759
  },
  {
    name: 'Uranus',
    nameCn: '天王星',
    radius: 25362 * SCALE_SIZE,
    orbitRadius: 2877000000000 * SCALE_DISTANCE,
    orbitPeriod: 30687 * SCALE_TIME,
    rotationPeriod: 0.72 * SCALE_TIME,
    distanceFromSun: '28.77亿公里',
    textureUrl: `${TEXTURE_BASE}/uranus.jpg`,
    realDiameterKm: 50724,
    realOrbitPeriodDays: 30687
  },
  {
    name: 'Neptune',
    nameCn: '海王星',
    radius: 24622 * SCALE_SIZE,
    orbitRadius: 4504000000000 * SCALE_DISTANCE,
    orbitPeriod: 60190 * SCALE_TIME,
    rotationPeriod: 0.67 * SCALE_TIME,
    distanceFromSun: '45.04亿公里',
    textureUrl: `${TEXTURE_BASE}/neptune.jpg`,
    realDiameterKm: 49244,
    realOrbitPeriodDays: 60190
  }
];

export const sunData = {
  name: 'Sun',
  nameCn: '太阳',
  radius: 696340 * SCALE_SIZE * 0.3,
  textureUrl: `${TEXTURE_BASE}/sun.jpg`
};
