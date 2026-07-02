/**
 * Service areas for EBlind Store Chicago
 */

export interface ServiceArea {
  name: string;
  type: 'neighborhood' | 'suburb' | 'area';
  zone?: string;
}

export const serviceAreas: ServiceArea[] = [
  // Chicago neighborhoods
  { name: 'ILLINOIS / WISCONSIN / INDIANA', type: 'area' },
  { name: 'Lincoln Park', type: 'neighborhood', zone: 'North' },
  { name: 'Lakeview', type: 'neighborhood', zone: 'North' },
  { name: 'West Loop', type: 'neighborhood', zone: 'Central' },
  { name: 'River North', type: 'neighborhood', zone: 'Central' },
  { name: 'Logan Square', type: 'neighborhood', zone: 'West' },
  { name: 'Gold Coast', type: 'neighborhood', zone: 'North' },
  { name: 'Wicker Park', type: 'neighborhood', zone: 'West' },
  { name: 'Pilsen', type: 'neighborhood', zone: 'South' },
  { name: 'Hyde Park', type: 'neighborhood', zone: 'South' },

  // Western suburbs
  { name: 'Franklin Park', type: 'suburb', zone: 'West' },
  { name: 'Oak Brook', type: 'suburb', zone: 'West' },
  { name: 'Hinsdale', type: 'suburb', zone: 'West' },
  { name: 'Elmhurst', type: 'suburb', zone: 'West' },
  { name: 'Downers Grove', type: 'suburb', zone: 'West' },

  // Northern suburbs
  { name: 'Evanston', type: 'suburb', zone: 'North' },
  { name: 'Skokie', type: 'suburb', zone: 'North' },
  { name: 'Glenview', type: 'suburb', zone: 'North' },
  { name: 'Wilmette', type: 'suburb', zone: 'North' },
  { name: 'Winnetka', type: 'suburb', zone: 'North' },

  // Northwestern suburbs
  { name: 'Schaumburg', type: 'suburb', zone: 'Northwest' },
  { name: 'Palatine', type: 'suburb', zone: 'Northwest' },
  { name: 'Rolling Meadows', type: 'suburb', zone: 'Northwest' },
  { name: 'Arlington Heights', type: 'suburb', zone: 'Northwest' },

  // Southern suburbs
  { name: 'Naperville', type: 'suburb', zone: 'South' },
  { name: 'Aurora', type: 'suburb', zone: 'South' },
  { name: 'Wheaton', type: 'suburb', zone: 'South' },
  { name: 'Bolingbrook', type: 'suburb', zone: 'South' },
];

export function getServiceAreasByZone(zone: string): ServiceArea[] {
  return serviceAreas.filter((area) => area.zone === zone);
}

export function getAllServiceAreaNames(): string[] {
  return serviceAreas.map((area) => area.name);
}

export function isServiceAreaAvailable(areaName: string): boolean {
  return serviceAreas.some(
    (area) => area.name.toLowerCase() === areaName.toLowerCase()
  );
}
