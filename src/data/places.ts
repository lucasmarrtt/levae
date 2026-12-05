// Refatorado: organização, formatação e correções de sintaxe sem alterar as regras existentes.


import type { IconName } from '@/components/ui/icon-glyphs';

export type Place = {
  id: string;
  name: string;
  addr: string;
  km: number;
  icon: IconName;
  cat?: string;
};

export const PLACES: Place[] = (
[
  ['ferry', 'Ferry Building Marketplace', '1 Ferry Building, San Francisco, CA 94111', 5.8, 'storefront', 'Popular'],
  ['sfo', 'San Francisco International Airport (SFO)', 'Terminal 2 Departures, San Francisco, CA 94128', 21.4, 'flight', 'Airports'],
  ['oak', 'Oakland International Airport (OAK)', '1 Airport Dr, Oakland, CA 94621', 29.7, 'flight', 'Airports'],
  ['sjc', 'San José Mineta International (SJC)', '1701 Airport Blvd, San Jose, CA 95110', 68.2, 'flight', 'Airports'],
  ['dolores', 'Mission Dolores Park', 'Dolores St & 19th St, San Francisco, CA 94114', 1.2, 'park', 'Popular'],
  ['sfmoma', 'SFMOMA', '151 3rd St, San Francisco, CA 94103', 4.6, 'museum', 'Popular'],
  ['salesforce', 'Salesforce Tower', '415 Mission St, San Francisco, CA 94105', 5.2, 'apartment', 'Business'],
  ['union', 'Union Square', '333 Post St, San Francisco, CA 94108', 5, 'shopping_bag', 'Shopping'],
  ['ggpark', 'Golden Gate Park', '501 Stanyan St, San Francisco, CA 94117', 5.5, 'park', 'Popular'],
  ['ggbridge', 'Golden Gate Bridge Welcome Center', 'Lincoln Blvd, San Francisco, CA 94129', 10.6, 'landscape', 'Popular'],
  ['palace', 'Palace of Fine Arts', '3601 Lyon St, San Francisco, CA 94123', 7.9, 'account_balance', 'Popular'],
  ['pier39', 'Pier 39', 'Beach St & The Embarcadero, San Francisco, CA 94133', 7.1, 'sailing', 'Popular'],
  ['tartine', 'Tartine Manufactory', '595 Alabama St, San Francisco, CA 94110', 2.1, 'restaurant', 'Food'],
  ['ucsf', 'UCSF Medical Center', '505 Parnassus Ave, San Francisco, CA 94143', 4.4, 'local_hospital', 'Health'],
  ['caltrain', 'Caltrain · 4th & King Station', '700 4th St, San Francisco, CA 94107', 4.3, 'train', 'Transit'],
  ['bart', '16th St Mission BART', '2000 Mission St, San Francisco, CA 94110', 0.5, 'subway', 'Transit'],
  ['stanford', 'Stanford University', '450 Jane Stanford Way, Stanford, CA 94305', 54, 'school', 'Education'],
  ['google', 'Googleplex', '1600 Amphitheatre Pkwy, Mountain View, CA 94043', 58.4, 'business', 'Business'],
  ['berkeley', 'UC Berkeley · Sather Gate', 'Sather Rd, Berkeley, CA 94720', 24.1, 'school', 'Education'],
  ['wholefoods', 'Whole Foods Market', '2001 Market St, San Francisco, CA 94114', 2.4, 'local_grocery_store', 'Shopping'],
  ['castro', 'Castro Theatre', '429 Castro St, San Francisco, CA 94114', 2.6, 'theaters', 'Popular'],
  ['moscone', 'Moscone Center', '747 Howard St, San Francisco, CA 94103', 4.7, 'event', 'Business'],
  ] as const
).map((a) => ({ id: a[0], name: a[1], addr: a[2], km: a[3], icon: a[4] as IconName, cat: a[5] }));

export const SAVED: Place[] = [
  { id: 'home', name: 'Home', addr: '1450 Valencia St, San Francisco, CA 94110', km: 1.4, icon: 'home' },
  { id: 'work', name: 'Work', addr: '535 Mission St, Floor 9, San Francisco, CA 94105', km: 4.2, icon: 'work' },
];

/** Additional saved places shown on the Saved places screen. */
export const MORE_PLACES: Place[] = [
  { id: 'gym', name: 'Gym', addr: 'Equinox, 2301 Mission St', km: 0.6, icon: 'fitness_center' },
  { id: 'mom', name: 'Mom’s place', addr: '88 Ellsworth St', km: 5.1, icon: 'favorite' },
  { id: 'office2', name: 'Studio', addr: '2 Henry Adams St', km: 3.3, icon: 'brush' },
];

export const RECENT = ['ferry', 'sfo', 'chase'];

/** The rider's current pickup location in the prototype. */
export const PICKUP = {
  short: '2190 Mission St',
  full: '2190 Mission St, San Francisco, CA',
  hint: 'Near the bus shelter on 18th St',
};

export const placeById = (id: string) =>
  PLACES.find((p) => p.id === id) ??
  SAVED.find((p) => p.id === id) ??
  MORE_PLACES.find((p) => p.id === id);