import { create } from 'zustand';
import { INBOX, type InboxItem } from '@/data/misc';

export type TrustedContact = {
  n: string;
  r: string;
  p: string;
};

export type FamilyMember = {
  n: string;
  r: string;
  ini: string;
};

export type Prefs = {
  trip: boolean;
  offers: boolean;
  email: boolean;
  pin: boolean;
  ridecheck: boolean;
  live: boolean;
  ally: boolean;
};

export type RidePrefs = {
  quiet: boolean;
  temp: 'No preference' | 'Cooler' | 'Warmer';
  music: "Driver's choice" | 'Low volume' | 'No music';
  bags: boolean;
  door: boolean;
};

export type Business = {
  email: string;
  on: boolean;
  exp: boolean;
  weekly: boolean;
};

type AccountState = {
  trusted: TrustedContact[];
  prefs: Prefs;
  rp: RidePrefs;
  fam: FamilyMember[];
  biz: Business;
  inbox: InboxItem[];
  passPlan: number;
  passActive: boolean;
  togglePref: (k: keyof Prefs) => void;
  setRidePrefs: (o: Partial<RidePrefs>) => void;
  setBiz: (o: Partial<Business>) => void;
  addTrusted: (c: TrustedContact) => void;
  removeTrusted: (i: number) => void;
  inviteFamily: (m: FamilyMember) => void;
  readInbox: (i: number) => void;
  readAll: () => void;
  setPassPlan: (i: number) => void;
  startPass: () => void;
};

export const useAccount = create<AccountState>()((set) => ({
  trusted: [
    { n: 'Leo Chen', r: 'Brother', p: '+1 (415) 555-0161' },
    { n: 'Sara Kim', r: 'Roommate', p: '+1 (628) 555-0117' },
  ],

  prefs: {
    trip: true,
    offers: true,
    email: true,
    pin: true,
    ridecheck: true,
    live: false,
    ally: false,
  },

  rp: {
    quiet: false,
    temp: 'No preference',
    music: "Driver's choice",
    bags: false,
    door: true,
  },

  fam: [
    { n: 'Leo Chen', r: 'Teen account', ini: 'LC' },
  ],

  biz: {
    email: '',
    on: false,
    exp: true,
    weekly: false,
  },

  inbox: INBOX,
  passPlan: 1,
  passActive: false,

  togglePref: (k) =>
    set((s) => ({
      prefs: {
        ...s.prefs,
        [k]: !s.prefs[k],
      },
    })),

  setRidePrefs: (o) =>
    set((s) => ({
      rp: {
        ...s.rp,
        ...o,
      },
    })),

  setBiz: (o) =>
    set((s) => ({
      biz: {
        ...s.biz,
        ...o,
      },
    })),

  addTrusted: (c) =>
    set((s) => ({
      trusted: [...s.trusted, c],
    })),

  removeTrusted: (i) =>
    set((s) => ({
      trusted: s.trusted.filter((_, j) => j !== i),
    })),

  inviteFamily: (m) =>
    set((s) => ({
      fam: [...s.fam, m],
    })),

  readInbox: (i) =>
    set((s) => ({
      inbox: s.inbox.map((y, j) =>
        j === i ? { ...y, unread: false } : y
      ),
    })),

  readAll: () =>
    set((s) => ({
      inbox: s.inbox.map((y) => ({
        ...y,
        unread: false,
      })),
    })),

  setPassPlan: (passPlan) =>
    set({ passPlan }),

  startPass: () =>
    set({ passActive: true }),
}));

export const unreadCount = (
  s: Pick<AccountState, 'inbox'>
) => s.inbox.filter((n) => n.unread).length;